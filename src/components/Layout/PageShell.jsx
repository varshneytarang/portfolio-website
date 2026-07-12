/**
 * PageShell.jsx
 *
 * Standard wrapper for every section page.
 * On each route change the chapter label, heading, rule, and content
 * fade + drift upward in sequence — like ink appearing on the page.
 */

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { toRoman } from '../../utils/format.js';
import { cn } from '../../utils/cn.js';

/* ── Shared animation variants ───────────────────────────── */
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

const lineVariants = {
  hidden: { opacity: 0, y: 14 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const reducedLineVariants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.2 } },
};

/* ── PageShell ───────────────────────────────────────────── */
export function PageShell({ section, children, className }) {
  const reduced  = useReducedMotion();
  const pageNum  = section?.pageNumber;
  const lv       = reduced ? reducedLineVariants : lineVariants;
  const title    = section?.label ?? '';
  const [revealedSectionId, setRevealedSectionId] = useState(null);
  const [typedTitle, setTypedTitle] = useState('');
  const [typedSectionId, setTypedSectionId] = useState(null);
  const [bodySectionId, setBodySectionId] = useState(null);
  const isRevealReady = revealedSectionId === section?.id;
  const displayedTitle = reduced
    ? title
    : typedSectionId === section?.id ? typedTitle : '';
  const isBodyReady = reduced ? isRevealReady : bodySectionId === section?.id;

  useEffect(() => {
    // Give the page-turn animation room to settle before the ink appears.
    const timer = window.setTimeout(() => setRevealedSectionId(section?.id), 500);
    return () => window.clearTimeout(timer);
  }, [section?.id]);

  useEffect(() => {
    if (!isRevealReady || reduced) return undefined;

    let index = 0;
    let bodyTimer;
    const typingTimer = window.setInterval(() => {
      index += 1;
      setTypedTitle(title.slice(0, index));
      setTypedSectionId(section?.id);

      if (index === title.length) {
        window.clearInterval(typingTimer);
        bodyTimer = window.setTimeout(() => setBodySectionId(section?.id), 180);
      }
    }, 65);

    return () => {
      window.clearInterval(typingTimer);
      window.clearTimeout(bodyTimer);
    };
  }, [isRevealReady, reduced, section?.id, title]);

  /* Wrap each top-level child in its own animated line */
  const childArray = Array.isArray(children) ? children : [children];

  return (
    <motion.div
      className={cn('page-scroll', 'chapter-sheet', className)}
      style={{
        '--chapter-accent': section?.bookmarkColor ?? 'var(--gold-base)',
        height: '100vh',
      }}
      variants={containerVariants}
      initial="hidden"
      animate={isRevealReady ? 'show' : 'hidden'}
      /* re-trigger when section changes */
      key={section?.id}
    >
      {/* ── Chapter label row ── */}
      <header className="chapter-masthead">
        <motion.div variants={lv} className="chapter-kicker">
          <p
            className="text-label"
            style={{ color: 'var(--chapter-accent)' }}
          >
            {pageNum != null ? `Chapter ${toRoman(pageNum)}` : 'Cover'}
          </p>
          <span className="chapter-stamp">Field notes</span>
        </motion.div>

        {/* ── Section title — its own stagger line ── */}
        <h2
          className={cn(
            'font-display',
            'chapter-title--typewriter',
            isRevealReady && displayedTitle.length < title.length && 'chapter-title--typing',
          )}
          style={{
            fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)',
            fontWeight: 600,
            color: 'var(--ink-dark)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
          }}
        >
          {displayedTitle}
        </h2>
        {pageNum != null && (
          <span className="chapter-folio" aria-hidden="true">
            {String(pageNum).padStart(2, '0')}
          </span>
        )}

        {/* ── Ruled separator — grows in from left ── */}
        <motion.div
          variants={{
            hidden: { scaleX: 0, opacity: 0 },
            show: {
              scaleX: 1,
              opacity: 1,
              transition: { duration: reduced ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="chapter-rule"
        />
      </header>

      {/* ── Page body — each child fades in as its own line ── */}
      <div className="chapter-body">
        {childArray.map((child, i) => (
          <motion.div key={i} variants={lv} animate={isBodyReady ? 'show' : 'hidden'}>
            {child}
          </motion.div>
        ))}
        <div className="chapter-closing" aria-hidden="true">
          <span />
          End of entry
          <span />
        </div>
      </div>
    </motion.div>
  );
}
