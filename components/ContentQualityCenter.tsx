import React, { useState, useEffect } from 'react';
import type { BatchAuditSummary, AuditReport, ContentKind, AuditStatus } from '../services/qualityControl';
import { qualityPipeline, qualityRegistry } from '../services/qualityControl';
import type { Fact } from '../types';
import { useModalBehavior } from '../hooks/useModalBehavior';

interface ContentQualityCenterProps {
  customFacts: Fact[];
  isBn: boolean;
  onEditItem?: (fact: Fact) => void;
}

export const ContentQualityCenter: React.FC<ContentQualityCenterProps> = ({
  customFacts,
  isBn,
  onEditItem
}) => {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<BatchAuditSummary | null>(null);
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReportForDiff, setSelectedReportForDiff] = useState<AuditReport | null>(null);
  const [selectedReportForIssues, setSelectedReportForIssues] = useState<AuditReport | null>(null);
  useModalBehavior(Boolean(selectedReportForIssues), () => setSelectedReportForIssues(null));
  useModalBehavior(Boolean(selectedReportForDiff), () => setSelectedReportForDiff(null));
  const [manualApprovedIds, setManualApprovedIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('novafact_manual_approved_audit_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  // Run audit on mount or when customFacts changes
  useEffect(() => {
    runAudit();
  }, [customFacts]);

  const runAudit = async () => {
    setLoading(true);
    try {
      const result = await qualityPipeline.batchAuditAllContent(customFacts);
      setSummary(result);
    } catch (err) {
      console.error('Error during batch content audit:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = (report: AuditReport) => {
    const nextApproved = new Set(manualApprovedIds);
    nextApproved.add(report.contentId);
    setManualApprovedIds(nextApproved);
    try {
      localStorage.setItem('novafact_manual_approved_audit_ids', JSON.stringify(Array.from(nextApproved)));
    } catch {}
  };

  const registeredTypes = qualityRegistry.getAllRegisteredTypes();

  // Filter reports
  const filteredReports = (summary?.reports || []).filter((rep) => {
    if (selectedTypeFilter !== 'all' && rep.contentType !== selectedTypeFilter) {
      return false;
    }
    const isManuallyApproved = manualApprovedIds.has(rep.contentId);
    const effectiveStatus = isManuallyApproved ? 'passed' : rep.status;

    if (selectedStatusFilter !== 'all' && effectiveStatus !== selectedStatusFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = rep.contentTitle.toLowerCase().includes(q);
      const matchIssue = rep.issues.some((i) => i.message.toLowerCase().includes(q));
      if (!matchTitle && !matchIssue) return false;
    }
    return true;
  });

  const getStatusBadge = (status: AuditStatus, isApproved: boolean) => {
    if (isApproved) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
          {isBn ? 'অনুমোদিত (Verified)' : 'Approved'}
        </span>
      );
    }
    switch (status) {
      case 'passed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            {isBn ? 'উত্তীর্ণ (Passed)' : 'Passed'}
          </span>
        );
      case 'auto_fixed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {isBn ? 'স্বয়ং-সংশোধিত (Auto-Fixed)' : 'Auto-Fixed'}
          </span>
        );
      case 'needs_review':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            {isBn ? 'পর্যালোচনা প্রয়োজন (Review)' : 'Needs Review'}
          </span>
        );
      case 'failed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
            {isBn ? 'ব্যর্থ (Failed)' : 'Failed'}
          </span>
        );
    }
  };

  const getTypeIcon = (type: string) => {
    const def = qualityRegistry.getTypeDefinition(type);
    return def?.icon || '📄';
  };

  const getTypeName = (type: string) => {
    const def = qualityRegistry.getTypeDefinition(type);
    return isBn ? def?.displayName.bn || type : def?.displayName.en || type;
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Audit All Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white shadow-md">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-amber-500/20 rounded-xl text-amber-400 text-xl">🛡️</span>
            <div>
              <h3 className="text-lg font-bold">
                {isBn ? 'সার্বজনীন কনটেন্ট কোয়ালিটি ও অডিট সেন্টার' : 'Universal Content Quality & Audit Center'}
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                {isBn
                  ? 'বই, ব্যক্তিত্ব, জীবজন্তু, বিজ্ঞান, ইতিহাস ও প্রতিটি কনটেন্ট টাইপের স্বয়ংক্রিয় অডিট ও অটো-ফিক্স'
                  : 'Automated modular audit & auto-fix pipeline across books, personalities, creatures, and domain topics'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={runAudit}
            disabled={loading}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-900 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                </svg>
                {isBn ? 'অডিট চলছে...' : 'Auditing All Content...'}
              </>
            ) : (
              <>
                <svg className="w-4 h-4 text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                {isBn ? 'সব কনটেন্ট অডিট করুন (Audit All)' : 'Audit All Content'}
              </>
            )}
          </button>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {/* Total Audited */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isBn ? 'মোট অডিটকৃত' : 'Total Audited'}
          </div>
          <div className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 mt-1">
            {summary?.totalAudited || 0}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">
            {isBn ? 'সকল কনটেন্ট টাইপ মিলিয়ে' : 'Across all registered types'}
          </div>
        </div>

        {/* Passed */}
        <div className="p-4 rounded-xl bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800/50">
          <div className="text-xs font-medium text-green-700 dark:text-green-300">
            {isBn ? 'উত্তীর্ণ (Passed)' : 'Passed'}
          </div>
          <div className="text-2xl font-extrabold text-green-700 dark:text-green-300 mt-1">
            {summary?.passed || 0}
          </div>
          <div className="text-[10px] text-green-600 dark:text-green-400 mt-1">
            {isBn ? '১০০% নিখুঁত ও নিয়মমাফিক' : 'Zero quality violations'}
          </div>
        </div>

        {/* Auto-Fixed */}
        <div className="p-4 rounded-xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800/50">
          <div className="text-xs font-medium text-teal-700 dark:text-teal-300">
            {isBn ? 'স্বয়ং-সংশোধিত (Auto-Fixed)' : 'Auto-Fixed'}
          </div>
          <div className="text-2xl font-extrabold text-teal-700 dark:text-teal-300 mt-1">
            {summary?.autoFixed || 0}
          </div>
          <div className="text-[10px] text-teal-600 dark:text-teal-400 mt-1">
            {isBn ? 'অটোমেটিক ঠিক করা হয়েছে' : 'Safely auto-repaired'}
          </div>
        </div>

        {/* Needs Review */}
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50">
          <div className="text-xs font-medium text-amber-700 dark:text-amber-300">
            {isBn ? 'পর্যালোচনা আবশ্যক' : 'Needs Review'}
          </div>
          <div className="text-2xl font-extrabold text-amber-700 dark:text-amber-300 mt-1">
            {summary?.needsReview || 0}
          </div>
          <div className="text-[10px] text-amber-600 dark:text-amber-400 mt-1">
            {isBn ? 'মানবীয় যাচাইয়ের অপেক্ষা' : 'Factual claim checks'}
          </div>
        </div>

        {/* Failed */}
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/50">
          <div className="text-xs font-medium text-rose-700 dark:text-rose-300">
            {isBn ? 'ব্যর্থ (Failed)' : 'Failed'}
          </div>
          <div className="text-2xl font-extrabold text-rose-700 dark:text-rose-300 mt-1">
            {summary?.failed || 0}
          </div>
          <div className="text-[10px] text-rose-600 dark:text-rose-400 mt-1">
            {isBn ? 'জরুরি সংশোধনীয় সমস্যা' : 'Critical missing schema'}
          </div>
        </div>
      </div>

      {/* Breakdown by Content Type & Detected Issue Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Content Type Breakdown */}
        <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 lg:col-span-2 space-y-3">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
            {isBn ? 'কনটেন্ট টাইপ অনুযায়ী স্বাস্থ্য ও অডিট বিশ্লেষণ' : 'Health & Audit Analysis by Content Type'}
          </h4>
          <div className="space-y-2">
            {(Object.entries(summary?.byType || {}) as [string, { total: number; passed: number; issues: number; needsReview: number }][]).map(([type, stats]) => {
              const passPct = stats.total > 0 ? Math.round(((stats.passed) / stats.total) * 100) : 0;
              return (
                <div key={type} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-700/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-[140px]">
                    <span className="text-base">{getTypeIcon(type)}</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{getTypeName(type)}</span>
                    <span className="text-[10px] text-slate-400">({stats.total} items)</span>
                  </div>

                  <div className="flex-1 max-w-xs mx-2">
                    <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2 overflow-hidden flex">
                      <div className="bg-emerald-500 h-full transition-all" style={{ width: `${passPct}%` }}></div>
                      {stats.needsReview > 0 && (
                        <div className="bg-amber-500 h-full transition-all" style={{ width: `${(stats.needsReview / stats.total) * 100}%` }}></div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-[11px] shrink-0 font-medium">
                    <span className="text-emerald-600 dark:text-emerald-400">{passPct}% Healthy</span>
                    {stats.issues > 0 && (
                      <span className="text-amber-600 dark:text-amber-400">
                        {stats.issues} {isBn ? 'সমস্যা' : 'issues'}
                      </span>
                    )}
                    {stats.needsReview > 0 && (
                      <span className="text-amber-700 dark:text-amber-300 font-bold">
                        {stats.needsReview} {isBn ? 'রিভিউ দরকার' : 'needs review'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Issue Categories Found */}
        <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
            {isBn ? 'শনাক্তকৃত সমস্যার ধরণ' : 'Detected Problem Categories'}
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(summary?.byCategory || {}).map(([cat, count]) => (
              <div
                key={cat}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs flex items-center justify-between gap-2"
              >
                <span className="capitalize">{cat.replace(/_/g, ' ')}</span>
                <span className="px-1.5 py-0.2 bg-amber-500/20 text-amber-600 dark:text-amber-400 rounded-full text-[10px] font-bold">
                  {count}
                </span>
              </div>
            ))}
            {Object.keys(summary?.byCategory || {}).length === 0 && (
              <p className="text-xs text-slate-400 italic">
                {isBn ? 'কোনো গুরুতর সমস্যা শনাক্ত হয়নি।' : 'No quality issues detected.'}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          {/* Content Type Filter */}
          <select
            value={selectedTypeFilter}
            onChange={(e) => setSelectedTypeFilter(e.target.value)}
            className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-medium border-0 focus:ring-2 focus:ring-amber-500"
          >
            <option value="all">{isBn ? 'সকল টাইপ (All Types)' : 'All Content Types'}</option>
            {registeredTypes.map((t) => (
              <option key={t.type} value={t.type}>
                {t.icon} {isBn ? t.displayName.bn : t.displayName.en}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatusFilter}
            onChange={(e) => setSelectedStatusFilter(e.target.value)}
            className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-medium border-0 focus:ring-2 focus:ring-amber-500"
          >
            <option value="all">{isBn ? 'সকল স্ট্যাটাস (All Status)' : 'All Statuses'}</option>
            <option value="passed">{isBn ? 'Passed' : 'Passed'}</option>
            <option value="auto_fixed">{isBn ? 'Auto-Fixed' : 'Auto-Fixed'}</option>
            <option value="needs_review">{isBn ? 'Needs Review' : 'Needs Review'}</option>
            <option value="failed">{isBn ? 'Failed' : 'Failed'}</option>
          </select>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isBn ? 'কনটেন্ট বা সমস্যা খুঁজুন...' : 'Search item or issue...'}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs border-0 focus:ring-2 focus:ring-amber-500"
          />
          <svg className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Audited Items Table / List */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
            <thead className="bg-slate-50 dark:bg-slate-700/60 uppercase font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="px-4 py-3">{isBn ? 'কনটেন্ট শিরোনাম' : 'Content Title'}</th>
                <th className="px-4 py-3">{isBn ? 'টাইপ' : 'Type'}</th>
                <th className="px-4 py-3">{isBn ? 'অডিট পূর্ব' : 'Pre-Audit'}</th>
                <th className="px-4 py-3">{isBn ? 'বর্তমান স্ট্যাটাস' : 'Current Status'}</th>
                <th className="px-4 py-3">{isBn ? 'সমস্যা ও ফিক্স' : 'Issues & Fixes'}</th>
                <th className="px-4 py-3 text-right">{isBn ? 'অ্যাকশন' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {filteredReports.map((report) => {
                const isApproved = manualApprovedIds.has(report.contentId);
                const customFactItem = customFacts.find((f) => f.id === report.contentId);

                return (
                  <tr key={report.contentId} className="hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors">
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100 max-w-[220px] truncate">
                      {report.contentTitle}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium text-[11px]">
                        <span>{getTypeIcon(report.contentType)}</span>
                        <span>{getTypeName(report.contentType)}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400 capitalize">
                      {report.initialStatus.replace('_', ' ')}
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(report.status, isApproved)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {report.issues.length > 0 ? (
                          <button
                            onClick={() => setSelectedReportForIssues(report)}
                            className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 hover:bg-amber-100 font-semibold text-[11px] cursor-pointer"
                          >
                            {report.issues.length} {isBn ? 'সমস্যা' : 'issue(s)'}
                          </button>
                        ) : (
                          <span className="text-green-600 dark:text-green-400 font-medium text-[11px]">
                            {isBn ? 'কোনো সমস্যা নেই' : 'Clean'}
                          </span>
                        )}

                        {report.autoFixApplied && (
                          <button
                            onClick={() => setSelectedReportForDiff(report)}
                            className="px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 hover:bg-teal-100 font-semibold text-[11px] flex items-center gap-1 cursor-pointer"
                            title={isBn ? 'অটো-ফিক্স ডিটেইলস দেখুন' : 'View auto-fix diff'}
                          >
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            {report.autoFixChanges.length} {isBn ? 'ফিক্স' : 'diff'}
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {!isApproved && report.status === 'needs_review' && (
                          <button
                            onClick={() => handleApprove(report)}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-[11px] font-semibold cursor-pointer shadow-xs transition-colors"
                            title={isBn ? 'পর্যালোচনা শেষে অনুমোদন করুন' : 'Manually approve after review'}
                          >
                            {isBn ? 'অনুমোদন' : 'Approve'}
                          </button>
                        )}

                        {customFactItem && onEditItem && (
                          <button
                            onClick={() => onEditItem(customFactItem)}
                            className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-md text-[11px] font-semibold cursor-pointer transition-colors"
                          >
                            {isBn ? 'এডিট' : 'Edit'}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-400 italic">
                    {isBn ? 'কোনো কনটেন্ট পাওয়া যায়নি।' : 'No matching audited content found.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Issues Modal */}
      {selectedReportForIssues && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs" role="dialog" aria-modal="true">
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
              <div>
                <h4 className="font-bold text-base text-slate-800 dark:text-slate-100">
                  {isBn ? 'অডিট রিপোর্ট ও সমস্যা তালিকা' : 'Quality Audit Issues'}
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">{selectedReportForIssues.contentTitle}</p>
              </div>
              <button
                onClick={() => setSelectedReportForIssues(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              {selectedReportForIssues.issues.map((issue) => (
                <div
                  key={issue.id}
                  className={`p-3 rounded-xl border text-xs space-y-1 ${
                    issue.severity === 'critical'
                      ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/50 text-rose-800 dark:text-rose-200'
                      : issue.severity === 'warning'
                      ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/50 text-amber-800 dark:text-amber-200'
                      : 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800/50 text-blue-800 dark:text-blue-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold uppercase tracking-wider text-[10px]">
                      {issue.category.replace(/_/g, ' ')} • {issue.severity}
                    </span>
                    {issue.language && (
                      <span className="px-1.5 py-0.2 bg-white/40 dark:bg-black/30 rounded font-bold uppercase text-[10px]">
                        {issue.language}
                      </span>
                    )}
                  </div>
                  <div className="font-medium">{issue.message}</div>
                  {issue.suggestedFix && (
                    <div className="text-[11px] opacity-80 pt-1 border-t border-black/10 dark:border-white/10">
                      💡 <strong>{isBn ? 'পরামর্শ:' : 'Recommendation:'}</strong> {issue.suggestedFix}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-3 flex justify-end">
              <button
                onClick={() => setSelectedReportForIssues(null)}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-semibold cursor-pointer"
              >
                {isBn ? 'বন্ধ করুন' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Auto-Fix Diff Modal */}
      {selectedReportForDiff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs" role="dialog" aria-modal="true">
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
              <div>
                <h4 className="font-bold text-base text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <span>✨</span>
                  <span>{isBn ? 'অটো-ফিক্স ডিটেইলস ও পরিবর্তন (Diff View)' : 'Auto-Fix Diff & Audit Changes'}</span>
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">{selectedReportForDiff.contentTitle}</p>
              </div>
              <button
                onClick={() => setSelectedReportForDiff(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {selectedReportForDiff.autoFixChanges.length === 0 ? (
                <p className="text-xs text-slate-400 italic">
                  {isBn ? 'কোনো পরিবর্তন প্রযোজ্য হয়নি।' : 'No auto-fix modifications were made.'}
                </p>
              ) : (
                selectedReportForDiff.autoFixChanges.map((chg, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-750 border border-slate-200 dark:border-slate-700 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-amber-600 dark:text-amber-400 font-semibold">{chg.field}</span>
                      {chg.language && (
                        <span className="px-1.5 py-0.2 bg-slate-200 dark:bg-slate-600 rounded text-[10px] uppercase font-bold">
                          {chg.language}
                        </span>
                      )}
                    </div>
                    <div className="text-slate-600 dark:text-slate-300 font-medium">{chg.description}</div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2">
                      <div className="p-2.5 rounded bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 text-rose-800 dark:text-rose-200">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-rose-500 mb-1">
                          {isBn ? 'পূর্বে (Before)' : 'Before'}
                        </div>
                        <div className="font-mono text-[11px] whitespace-pre-wrap break-words max-h-32 overflow-y-auto">
                          {typeof chg.before === 'object' ? JSON.stringify(chg.before, null, 2) : String(chg.before || '')}
                        </div>
                      </div>

                      <div className="p-2.5 rounded bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 text-emerald-800 dark:text-emerald-200">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-500 mb-1">
                          {isBn ? 'পরে (After Auto-Fix)' : 'After Auto-Fix'}
                        </div>
                        <div className="font-mono text-[11px] whitespace-pre-wrap break-words max-h-32 overflow-y-auto">
                          {typeof chg.after === 'object' ? JSON.stringify(chg.after, null, 2) : String(chg.after || '')}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-3 flex justify-end">
              <button
                onClick={() => setSelectedReportForDiff(null)}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-semibold cursor-pointer"
              >
                {isBn ? 'বন্ধ করুন' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
