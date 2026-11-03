// Helper function to resolve automatic iconic cover images for books based on title
export function getAutomaticBookCoverImage(title: string): string {
  if (!title) return 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600';
  
  const lower = title.toLowerCase();

  // Specific famous books mapping
  if (lower.includes('7 habits') || lower.includes('7-habits') || lower.includes('৭ হ্যাবিটস') || lower.includes('covey')) {
    return 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('atomic') || lower.includes('habit') || lower.includes('হ্যাবিটস')) {
    return 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('search for meaning') || lower.includes('mans-search') || lower.includes('ম্যানস সার্চ') || lower.includes('frankl')) {
    return 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('meditations') || lower.includes('মেডিটেশনস') || lower.includes('marcus')) {
    return 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('gitanjali') || lower.includes('গীতাঞ্জলি')) {
    return 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('alchemist') || lower.includes('অ্যালকেমিস্ট')) {
    return 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('sapiens') || lower.includes('স্যাপিয়েন্স')) {
    return 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('rich dad') || lower.includes('রিচ ড্যাড')) {
    return 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('think and grow') || lower.includes('ভাবুন ও ধনী')) {
    return 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('science') || lower.includes('বিজ্ঞান') || lower.includes('physics') || lower.includes('math')) {
    return 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('novel') || lower.includes('উপন্যাস') || lower.includes('story') || lower.includes('গল্প')) {
    return 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('poem') || lower.includes('কবিতা') || lower.includes('poetry')) {
    return 'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&q=80&w=600';
  }

  // Curated list of aesthetic book cover photos for general books
  const bookCovers = [
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=600',
  ];

  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = title.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % bookCovers.length;
  return bookCovers[index];
}
