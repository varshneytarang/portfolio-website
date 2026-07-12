/**
 * PageTurnTransition.jsx
 * AnimatePresence wrapper that applies the direction-aware page-turn
 * animation to whichever child (keyed by route) is currently active.
 */

import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

const EASE = [0.16, 1, 0.3, 1];

export function PageTurnTransition({ children, locationKey, direction }) {
  const reduced = useReducedMotion();

  const variants = reduced
    ? {
        initial:  { opacity: 0 },
        animate:  { opacity: 1 },
        exit:     { opacity: 0 },
      }
    : {
        initial: {
          opacity: 0,
          rotateY: direction > 0 ? 22 : -22,
          x:       direction > 0 ? 60 : -60,
          scale:   0.985,
        },
        animate: {
          opacity: 1,
          rotateY: 0,
          x: 0,
          scale: 1,
        },
        exit: {
          opacity: 0,
          rotateY: direction > 0 ? -26 :  26,
          x:       direction > 0 ? -68 :  68,
          scale:   0.985,
        },
      };

  const transition = {
    duration: reduced ? 0.18 : 0.65,
    ease: reduced ? 'easeOut' : EASE,
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={locationKey}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={transition}
        style={{
          width: '100%',
          transformOrigin: direction > 0 ? 'left center' : 'right center',
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
