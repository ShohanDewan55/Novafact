import { useEffect, useRef } from 'react';

// Reference counter so overlapping/nested modals don't unlock body scroll prematurely
let openModalLockCount = 0;
let previousBodyOverflow: string | null = null;
let modalIdCounter = 0;

export const useModalBehavior = (isOpen: boolean, onClose: () => void) => {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const modalKeyRef = useRef<string | null>(null);

  // 1. Body scroll lock
  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;

    if (openModalLockCount === 0) {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    openModalLockCount += 1;

    return () => {
      openModalLockCount = Math.max(0, openModalLockCount - 1);
      if (openModalLockCount === 0) {
        document.body.style.overflow = previousBodyOverflow ?? '';
        previousBodyOverflow = null;
      }
    };
  }, [isOpen]);

  // 2. Escape key to close
  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // 3. Hardware / Browser Back button integration without disturbing App navStack
  useEffect(() => {
    if (!isOpen || typeof window === 'undefined' || !window.history) return;

    const myModalKey = `modal_${Date.now()}_${++modalIdCounter}`;
    modalKeyRef.current = myModalKey;

    const baseState =
      window.history.state && typeof window.history.state === 'object'
        ? window.history.state
        : {};

    window.history.pushState({ ...baseState, modalKey: myModalKey }, '');

    let closedByPopState = false;

    const handlePopState = () => {
      const activeModalKey = window.history.state?.modalKey;
      if (activeModalKey !== myModalKey) {
        closedByPopState = true;
        onCloseRef.current();
      }
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (!closedByPopState && window.history.state?.modalKey === myModalKey) {
        window.history.back();
      }
      modalKeyRef.current = null;
    };
  }, [isOpen]);
};

export default useModalBehavior;
