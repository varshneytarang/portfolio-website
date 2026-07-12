/**
 * SkillBar.jsx
 * Animated progress bar for skill proficiency levels.
 */
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { pct } from '../../utils/format.js';

export function SkillBar({ level, color }) {
  const reduced = useReducedMotion();

  return (
    <div className="skill-bar" style={{ flex: 1 }}>
      <motion.div
        className="skill-bar__fill"
        style={{ background: color ? `linear-gradient(90deg, ${color}aa, ${color})` : undefined }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: level / 100 }}
        transition={{ duration: reduced ? 0 : 0.7, ease: 'easeOut', delay: reduced ? 0 : 0.1 }}
      />
    </div>
  );
}
