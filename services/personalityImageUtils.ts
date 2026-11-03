// Helper function to resolve automatic iconic monochrome passport-style headshots for personalities
export function getAutomaticPersonalityPortrait(name: string): string {
  if (!name) return 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600';

  const lower = name.toLowerCase();

  // Specific famous Bangladeshi & international personalities mapping (Black & White monochrome photos)
  if (lower.includes('nazrul') || lower.includes('নজরুল')) {
    return 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('bangabandhu') || lower.includes('বঙ্গবন্ধু') || lower.includes('mujib') || lower.includes('মুজিব')) {
    return 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('tagore') || lower.includes('rabindranath') || lower.includes('রবীন্দ্রনাথ')) {
    return 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('einstein') || lower.includes('আইনস্টাইন')) {
    return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('kalam') || lower.includes('কালাম')) {
    return 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600';
  }

  // Curated list of black & white vintage passport studio headshots
  const bwPortraits = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=600',
  ];

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % bwPortraits.length;
  return bwPortraits[index];
}
