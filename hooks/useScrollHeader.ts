import { useState, useEffect } from 'react';
import { useScrollDirection } from './useScrollDirection';

interface UseScrollHeaderOptions {
  resetTrigger?: any;
  topThreshold?: number;
  threshold?: number;
}

export const useScrollHeader = ({
  resetTrigger,
  topThreshold = 60,
  threshold = 8,
}: UseScrollHeaderOptions = {}) => {
  const scrollDirection = useScrollDirection({
    threshold,
    topThreshold,
    resetTrigger,
  });

  const [isAtTop, setIsAtTop] = useState(() => (typeof window !== 'undefined' ? (window.scrollY || 0) <= topThreshold : true));

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || 0;
      setIsAtTop(scrollY <= topThreshold);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('novafact:programmatic-scroll', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('novafact:programmatic-scroll', handleScroll);
    };
  }, [topThreshold, resetTrigger]);

  // Header is active if we are near the top of the page OR the user is scrolling up
  const isVisible = isAtTop || scrollDirection === 'up';

  return {
    isAtTop,
    scrollDirection,
    isVisible,
    // Outer sticky bar:
    // When at top: full solid bar.
    // When scrolled down: hidden (-translate-y-full opacity-0 pointer-events-none).
    // When scrolled and scrolling up: transparent background with pointer-events-none so ONLY the floating back button (which has pointer-events-auto) is visible!
    headerClasses: `sticky top-0 z-30 transition-all duration-300 ease-in-out ${
      isAtTop
        ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xs border-b border-slate-200/80 dark:border-slate-800 translate-y-0 opacity-100'
        : 'bg-transparent border-transparent shadow-none -translate-y-full opacity-0 pointer-events-none'
    }`,
    // Title/other functions container: ONLY visible when at the very top!
    headerContentClasses: `transition-opacity duration-200 ${
      isAtTop ? 'opacity-100' : 'opacity-0 pointer-events-none'
    }`,
    // Kept for backwards compatibility if referenced
    floatingBackButtonClasses: `p-2 sm:p-2.5 rounded-xl bg-white dark:bg-slate-850 border border-slate-200/80 dark:border-slate-700/80 shadow-md hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 shrink-0 rtl:rotate-180 cursor-pointer pointer-events-auto`,
  };
};

export default useScrollHeader;
