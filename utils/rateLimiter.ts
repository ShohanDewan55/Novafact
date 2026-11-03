import type { Request, Response, NextFunction } from 'express';

export interface RateLimitOptions {
  windowMs?: number;       // Sustained time window in milliseconds (default: 60,000ms = 1 minute)
  maxRequests?: number;    // Sustained max requests allowed per window (default: 25)
  burstWindowMs?: number;  // Rapid burst window in milliseconds (default: 10,000ms = 10 seconds)
  burstMax?: number;       // Max requests permitted during rapid burst window (default: 6)
  endpointTag?: string;    // Unique tag for endpoint bucket isolation
}

interface ClientBucket {
  timestamps: number[];
}

/**
 * High-performance, in-memory Sliding Window Rate Limiter
 * Ensures accurate sliding window accounting, burst prevention, and auto garbage collection.
 */
export class SlidingWindowRateLimiter {
  private buckets = new Map<string, ClientBucket>();
  private cleanupInterval: NodeJS.Timeout;

  constructor() {
    // Automatically prune inactive client buckets every 2 minutes
    this.cleanupInterval = setInterval(() => this.cleanup(), 2 * 60 * 1000);
    if (this.cleanupInterval.unref) this.cleanupInterval.unref();
  }

  private cleanup() {
    const now = Date.now();
    const maxRetention = 5 * 60 * 1000; // 5 minutes max retention
    for (const [key, bucket] of this.buckets.entries()) {
      bucket.timestamps = bucket.timestamps.filter((t) => now - t < maxRetention);
      if (bucket.timestamps.length === 0) {
        this.buckets.delete(key);
      }
    }
  }

  public check(
    clientId: string,
    options: Required<RateLimitOptions>
  ): {
    allowed: boolean;
    remaining: number;
    resetSec: number;
    reason?: 'burst' | 'sustained';
  } {
    const now = Date.now();
    const bucketKey = `${options.endpointTag}:${clientId}`;

    let bucket = this.buckets.get(bucketKey);
    if (!bucket) {
      bucket = { timestamps: [] };
      this.buckets.set(bucketKey, bucket);
    }

    // Keep only timestamps within the sustained window
    bucket.timestamps = bucket.timestamps.filter((t) => now - t < options.windowMs);

    // 1. Check Rapid Burst Window (prevents double-clicks, loops, and automated floods)
    const recentBurst = bucket.timestamps.filter((t) => now - t < options.burstWindowMs);
    if (recentBurst.length >= options.burstMax) {
      const oldestBurst = recentBurst[0] || now;
      const retryAfterSec = Math.max(1, Math.ceil((oldestBurst + options.burstWindowMs - now) / 1000));
      return {
        allowed: false,
        remaining: 0,
        resetSec: retryAfterSec,
        reason: 'burst',
      };
    }

    // 2. Check Sustained Window (prevents sustained resource and quota exhaustion)
    if (bucket.timestamps.length >= options.maxRequests) {
      const oldestSustained = bucket.timestamps[0] || now;
      const retryAfterSec = Math.max(1, Math.ceil((oldestSustained + options.windowMs - now) / 1000));
      return {
        allowed: false,
        remaining: 0,
        resetSec: retryAfterSec,
        reason: 'sustained',
      };
    }

    // Request is allowed - record the current timestamp
    bucket.timestamps.push(now);
    const remaining = Math.max(0, options.maxRequests - bucket.timestamps.length);
    const oldest = bucket.timestamps[0] || now;
    const resetSec = Math.max(1, Math.ceil((oldest + options.windowMs - now) / 1000));

    return {
      allowed: true,
      remaining,
      resetSec,
    };
  }
}

/**
 * Extracts a reliable client identifier:
 * 1. Authenticated user ID (extracted from Firebase JWT Bearer token)
 * 2. Explicit Client ID header (X-Client-Id)
 * 3. Client IP address (with X-Forwarded-For proxy support)
 */
export function extractClientIdentifier(req: Request): string {
  // If authorization bearer is present, extract user UID safely from JWT payload
  const authHeader = req.headers['authorization'];
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    try {
      const parts = token.split('.');
      if (parts.length === 3) {
        const payloadStr = Buffer.from(parts[1], 'base64').toString('utf8');
        const payload = JSON.parse(payloadStr);
        const uid = payload.user_id || payload.sub || payload.uid;
        if (uid && typeof uid === 'string') {
          return `user_${uid}`;
        }
      }
    } catch {
      // Fallback to IP if token parsing fails
    }
  }

  // If client sends explicit client ID
  const customClientId = req.headers['x-client-id'];
  if (typeof customClientId === 'string' && customClientId.trim().length > 0) {
    return `client_${customClientId.trim()}`;
  }

  // Client IP address (supporting X-Forwarded-For proxy header)
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') {
    const ip = forwarded.split(',')[0].trim();
    if (ip) return `ip_${ip}`;
  }

  return `ip_${req.ip || req.socket.remoteAddress || '127.0.0.1'}`;
}

/**
 * Resolves configuration from environment variables with sensible defaults
 */
export function getRateLimitConfig(overrides?: RateLimitOptions): Required<RateLimitOptions> {
  const envRateMax = parseInt(process.env.AI_RATE_LIMIT_MAX || '', 10);
  const envRateWindowMs = parseInt(process.env.AI_RATE_LIMIT_WINDOW_MS || '', 10);
  const envBurstMax = parseInt(process.env.AI_BURST_LIMIT_MAX || '', 10);
  const envBurstWindowMs = parseInt(process.env.AI_BURST_LIMIT_WINDOW_MS || '', 10);

  return {
    windowMs: overrides?.windowMs || (!isNaN(envRateWindowMs) && envRateWindowMs > 0 ? envRateWindowMs : 60000), // 1 minute
    maxRequests: overrides?.maxRequests || (!isNaN(envRateMax) && envRateMax > 0 ? envRateMax : 25), // 25 req/min
    burstWindowMs: overrides?.burstWindowMs || (!isNaN(envBurstWindowMs) && envBurstWindowMs > 0 ? envBurstWindowMs : 10000), // 10 seconds
    burstMax: overrides?.burstMax || (!isNaN(envBurstMax) && envBurstMax > 0 ? envBurstMax : 6), // 6 req/10s
    endpointTag: overrides?.endpointTag || 'ai_general',
  };
}

export const globalRateLimiter = new SlidingWindowRateLimiter();

/**
 * Express middleware factory for AI rate limiting
 */
export function createAiRateLimiter(options?: RateLimitOptions) {
  return (req: Request, res: Response, next: NextFunction) => {
    // Skip OPTIONS preflight requests immediately
    if (req.method === 'OPTIONS') {
      return next();
    }

    const config = getRateLimitConfig(options);
    const clientId = extractClientIdentifier(req);

    const check = globalRateLimiter.check(clientId, config);

    // Standard rate-limiting headers (IETF RFC 6585)
    res.setHeader('X-RateLimit-Limit', config.maxRequests);
    res.setHeader('X-RateLimit-Remaining', check.remaining);
    res.setHeader('X-RateLimit-Reset', check.resetSec);

    if (!check.allowed) {
      res.setHeader('Retry-After', check.resetSec);
      const isBurst = check.reason === 'burst';
      return res.status(429).json({
        error: isBurst
          ? 'Too many rapid requests. Please wait a moment before sending another request.'
          : 'Rate limit exceeded. Please wait a moment before requesting more AI facts.',
        type: check.reason,
        retryAfter: check.resetSec,
      });
    }

    next();
  };
}

// General AI rate limiter (for facts, explanations, translations)
export const aiGeneralRateLimiter = createAiRateLimiter({
  endpointTag: 'ai_general',
});

// Specialized rate limiter for Deep Research (uses search grounding and higher compute)
export const aiDeepResearchRateLimiter = createAiRateLimiter({
  endpointTag: 'ai_deep_research',
  windowMs: parseInt(process.env.AI_DEEP_RESEARCH_WINDOW_MS || '120000', 10), // 2 minutes
  maxRequests: parseInt(process.env.AI_DEEP_RESEARCH_LIMIT_MAX || '10', 10),  // 10 requests per 2 mins
  burstWindowMs: 15000,
  burstMax: 3,
});
