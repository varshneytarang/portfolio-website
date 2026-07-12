/**
 * usePageTransition.js
 * Provides Framer Motion variant configs for the page-turn animation,
 * direction-aware, with reduced-motion fallback.
 */

import { useReducedMotion } from './useReducedMotion.js';

const EASE = [0.16, 1, 0.3, 1];

export function usePageTransition(direction = 1) {
  const reduced = useReducedMotion();

  if (reduced) {
    return {
      initial:    { opacity: 0 },
      animate:    { opacity: 1 },
      exit:       { opacity: 0 },
      transition: { duration: 0.18 },
    };
  }

  const xIn  = direction > 0 ?  60 : -60;
  const xOut = direction > 0 ? -68 :  68;
  const ryIn  = direction > 0 ?  22 : -22;
  const ryOut = direction > 0 ? -26 :  26;

  return {
    initial: {
      opacity: 0,
      rotateY: ryIn,
      x: xIn,
      scale: 0.985,
    },
    animate: {
      opacity: 1,
      rotateY: 0,
      x: 0,
      scale: 1,
    },
    exit: {
      opacity: 0,
      rotateY: ryOut,
      x: xOut,
      scale: 0.985,
    },
    transition: {
      duration: 0.65,
      ease: EASE,
    },
    style: {
      transformOrigin: direction > 0 ? 'left center' : 'right center',
      transformStyle: 'preserve-3d',
    },
  };
}
