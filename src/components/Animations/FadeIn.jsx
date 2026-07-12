/**
 * FadeIn.jsx
 * Simple fade-in wrapper using Framer Motion.
 * Respects prefers-reduced-motion via useReducedMotion.
 */

import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

export function FadeIn({
  children,
  delay = 0,
  duration = 0.4,
  y = 12,
  as: Tag = 'div',
  className,
  style,
  ...props
}) {
  const reduced = useReducedMotion();

  const variants = reduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y },
        show:   { opacity: 1, y: 0 },
      };

  return (
    <motion.div
      className={className}
      style={style}
      variants={variants}
      initial="hidden"
      animate="show"
      transition={{ duration: reduced ? 0.15 : duration, delay, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
