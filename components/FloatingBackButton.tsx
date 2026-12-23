import React, { useContext, useRef, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { useScrollDirection } from '../hooks/useScrollDirection';

interface FloatingBackButtonProps {
  visible: boolean;
  onBack: () => void;
  containerWidthClass?: string;
  resetScrollTrigger?: any;
  ariaLabel?: string;
}

export const FloatingBackButton: React.FC<FloatingBackButtonProps> = ({
  visible,
  onBack,
  containerWidthClass = '',
  resetScrollTrigger,
  ariaLabel = 'Go back',
}) => {
  const { isSearching } = useContext(AppContext);
  const isPointerDownRef = useRef(false);
  const lastBackClickRef = useRef(0);

  const scrollDirection = useScrollDirection({
    threshold: 8,
    topThreshold: 80,
    resetTrigger: resetScrollTrigger,
  });

  useEffect(() => {
    isPointerDownRef.current = false;
  }, [resetScrollTrigger, visible]);

  if (!visible) return null;

  const isBottomNavVisible = !isSearching && scrollDirection === 'up';
  const shouldShow = !isSearching;

  const triggerBack = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    isPointerDownRef.current = false;
    const now = Date.now();
    if (now - lastBackClickRef.current < 150) return;
    lastBackClickRef.current = now;
    onBack();
  };

  return (
    <div
      className={`fixed inset-x-0 z-[45] pointer-events-none transition-all duration-300 ease-in-out ${
        isBottomNavVisible
          ? 'bottom-[calc(4rem+env(safe-area-inset-bottom)+12px)]'
          : 'bottom-[calc(env(safe-area-inset-bottom)+16px)]'
      } ${
        shouldShow
          ? 'translate-y-0 opacity-100'
          : 'translate-y-5 opacity-0'
      }`}
      style={isSearching ? { display: 'none', pointerEvents: 'none' } : undefined}
      aria-hidden={!shouldShow}
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className={containerWidthClass}>
          <div className="flex justify-start">
            <button
              type="button"
              onPointerDown={() => {
                isPointerDownRef.current = true;
              }}
              onPointerUp={() => {
                window.setTimeout(() => {
                  isPointerDownRef.current = false;
                }, 150);
              }}
              onPointerCancel={() => {
                isPointerDownRef.current = false;
              }}
              onClick={triggerBack}
              tabIndex={shouldShow ? 0 : -1}
              className={`w-9 h-9 flex items-center justify-center rounded-lg bg-white/70 dark:bg-slate-800/65 backdrop-blur-md border border-slate-200/70 dark:border-slate-700/65 shadow-[0_2px_10px_rgba(15,23,42,0.12)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.4)] hover:bg-white/90 dark:hover:bg-slate-800/85 text-slate-700 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/70 rtl:rotate-180 cursor-pointer select-none touch-manipulation ${
                shouldShow ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
              aria-label={ariaLabel}
              title={ariaLabel}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingBackButton;
