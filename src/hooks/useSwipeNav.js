/**
 * useSwipeNav.js
 * Touch-swipe gesture support for mobile journal navigation.
 * Swipe left = next page, swipe right = prev page.
 */

import { useEffect, useRef } from 'react';

const THRESHOLD = 50; // px minimum swipe distance

/**
 * @param {() => void} onNext
 * @param {() => void} onPrev
 * @param {boolean}    enabled
 */
export function useSwipeNav(onNext, onPrev, enabled = true) {
  const startX = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const onTouchStart = (e) => {
      startX.current = e.touches[0].clientX;
    };

    const onTouchEnd = (e) => {
      if (startX.current === null) return;
      const delta = e.changedTouches[0].clientX - startX.current;
      startX.current = null;

      if (Math.abs(delta) < THRESHOLD) return;
      if (delta < 0) onNext?.();
      else           onPrev?.();
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend',   onTouchEnd,   { passive: true });

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend',   onTouchEnd);
    };
  }, [onNext, onPrev, enabled]);
}
