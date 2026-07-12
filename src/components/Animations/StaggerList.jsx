/**
 * StaggerList.jsx
 * Wraps a list of children in a staggered fade-in animation.
 * Each child fades in slightly after the previous one.
 */

import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.32, ease: 'easeOut' } },
};

const itemReduced = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.15 } },
};

export function StaggerList({ children, className, style }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      style={style}
      variants={container}
      initial="hidden"
      animate="show"
    >
      {Array.isArray(children)
        ? children.map((child, i) => (
            <motion.div key={i} variants={reduced ? itemReduced : item}>
              {child}
            </motion.div>
          ))
        : <motion.div variants={reduced ? itemReduced : item}>{children}</motion.div>}
    </motion.div>
  );
}
