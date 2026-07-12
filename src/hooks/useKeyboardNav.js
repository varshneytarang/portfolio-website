/**
 * useKeyboardNav.js
 * Binds arrow-key + keyboard shortcuts to journal navigation.
 * Only active when no input/textarea/select is focused.
 */

import { useEffect } from 'react';

/**
 * @param {() => void} onNext  - called on ArrowRight / ArrowDown / PageDown
 * @param {() => void} onPrev  - called on ArrowLeft / ArrowUp / PageUp
 * @param {boolean}    enabled - set false to disable (e.g. during animations)
 */
export function useKeyboardNav(onNext, onPrev, enabled = true) {
  useEffect(() => {
    if (!enabled) return;

    const handler = (e) => {
      // Don't intercept when typing in form fields
      const activeElement = document.activeElement;
      const tag = activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (activeElement?.isContentEditable) return;

      // Let the focused journal page retain native keyboard scrolling.
      if (activeElement?.closest?.('.page-scroll')) return;

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
          e.preventDefault();
          onNext?.();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          onPrev?.();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onNext, onPrev, enabled]);
}
