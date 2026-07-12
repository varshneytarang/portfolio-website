/**
 * useJournalNav.js
 * Central navigation hook — derives prev/next from SECTIONS list,
 * exposes navigate helpers, and tracks page-turn direction.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SECTIONS } from '../data/sections.js';

export function useJournalNav() {
  const location = useLocation();
  const navigate  = useNavigate();

  // direction: +1 = forward (right), -1 = backward (left)
  const [pageDirection, setPageDirection] = useState(1);

  const currentIndex = SECTIONS.findIndex((s) => s.route === location.pathname);
  const currentSection = SECTIONS[currentIndex] ?? SECTIONS[0];
  const prevSection    = currentIndex > 0 ? SECTIONS[currentIndex - 1] : null;
  const nextSection    = currentIndex < SECTIONS.length - 1 ? SECTIONS[currentIndex + 1] : null;

  const go = useCallback(
    (section, dir) => {
      if (!section) return;
      setPageDirection(dir);
      navigate(section.route);
    },
    [navigate],
  );

  const goNext = useCallback(() => go(nextSection, 1),  [go, nextSection]);
  const goPrev = useCallback(() => go(prevSection, -1), [go, prevSection]);
  const goTo   = useCallback(
    (sectionId) => {
      const target = SECTIONS.find((s) => s.id === sectionId);
      if (!target) return;
      const targetIdx = SECTIONS.findIndex((s) => s.id === sectionId);
      const dir = targetIdx >= currentIndex ? 1 : -1;
      go(target, dir);
    },
    [go, currentIndex],
  );

  return {
    currentSection,
    currentIndex,
    prevSection,
    nextSection,
    pageDirection,
    sections: SECTIONS,
    goNext,
    goPrev,
    goTo,
    isFirst: currentIndex === 0,
    isLast:  currentIndex === SECTIONS.length - 1,
  };
}
