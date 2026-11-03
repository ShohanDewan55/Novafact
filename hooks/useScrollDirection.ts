import { useState, useEffect, useRef } from 'react';

export type ScrollDirection = 'up' | 'down';

interface UseScrollDirectionOptions {
  threshold?: number;
  topThreshold?: number;
  resetTrigger?: any;
}

export const useScrollDirection = ({
  threshold = 8,
  topThreshold = 80,
  resetTrigger,
}: UseScrollDirectionOptions = {}): ScrollDirection => {
  const [scrollDirection, setScrollDirection] = useState<ScrollDirection>('up');
  const prevScrollY = useRef<number>(0);
  const rafId = useRef<number | null>(null);

  // Force 'up' whenever the resetTrigger (like currentView or selectedCategory) changes
  useEffect(() => {
    setScrollDirection('up');
    prevScrollY.current = window.scrollY || 0;
  }, [resetTrigger]);

  useEffect(() => {
    prevScrollY.current = window.scrollY || 0;

    const handleScroll = () => {
      if (rafId.current !== null) return;

      rafId.current = window.requestAnimationFrame(() => {
        rafId.current = null;
        const currentScrollY = window.scrollY || 0;

        // When near the top of the page, always show header and nav
        if (currentScrollY <= topThreshold) {
          setScrollDirection('up');
          prevScrollY.current = currentScrollY;
          return;
        }

        const diff = currentScrollY - prevScrollY.current;

        // Ignore small jitter less than threshold
        if (Math.abs(diff) < threshold) {
          return;
        }

        if (diff > 0) {
          // Scrolling down
          setScrollDirection('down');
        } else {
          // Scrolling up
          setScrollDirection('up');
        }

        prevScrollY.current = currentScrollY;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId.current !== null) {
        window.cancelAnimationFrame(rafId.current);
      }
    };
  }, [threshold, topThreshold]);

  return scrollDirection;
};

export default useScrollDirection;
