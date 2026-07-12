/**
 * JournalLayout.jsx
 *
 * The persistent shell rendered for every chapter route (/about, /projects …).
 * Structure:
 *
 *  journal-wrapper
 *  └── journal-bg            (leather background)
 *  └── journal-main
 *       └── journal-book-area
 *            ├── journal-glow
 *            ├── journal-desk
 *            ├── book-shell
 *            │    └── book-paper-wrap
 *            │         ├── SpiralBinding
 *            │         └── book-inner
 *            │              ├── sheen overlay
 *            │              ├── spines (center / left / right)
 *            │              ├── PremiumPageTurn
 *            │              │    └── BookSpread
 *            │              │         ├── left page  → <Outlet />
 *            │              │         └── right page → margin panel
 *            │              └── journal-nav (prev/next + hint)
 *            └── BookmarkRail  (absolutely positioned, lg only)
 */

import { Outlet, useLocation } from 'react-router-dom';
import { useJournalNav } from '../../hooks/useJournalNav.js';
import { useKeyboardNav } from '../../hooks/useKeyboardNav.js';
import { useSwipeNav } from '../../hooks/useSwipeNav.js';
import { BookSpread } from '../Book/BookSpread.jsx';
import { SpiralBinding } from '../Book/SpiralBinding.jsx';
import { PremiumPageTurn } from '../Animations/PremiumPageTurn.jsx';
import { ArrowLeft, ArrowRight } from '../../utils/icons.jsx';
import { BookmarkRail } from '../Bookmarks/BookmarkRail.jsx';
import { SECTIONS } from '../../data/sections.js';

export function JournalLayout() {
  const location = useLocation();
  const {
    currentSection,
    pageDirection,
    sections,
    goNext,
    goPrev,
    isFirst,
    isLast,
  } = useJournalNav();

  useKeyboardNav(goNext, goPrev);
  useSwipeNav(goNext, goPrev);

  return (
    <div className="journal-wrapper">
      {/* ── Background ── */}
      <div className="journal-bg" aria-hidden="true" />

      <div className="journal-main ">
        <div className="journal-book-area journal-book-area--open">

          {/* Ambient glow + desk */}
          <div className="journal-glow" aria-hidden="true" />
          <div className="journal-desk"  aria-hidden="true" />

          {/* ── Outer leather shell ── */}
          <div className="book-shell">
            {/* ── Paper grain inner wrap ── */}
            <div className="book-paper-wrap">
              <BookmarkRail
                  sections={SECTIONS}
                  activeSectionId={currentSection?.id}
            />
                <SpiralBinding count={18} />
                {/* Spine accents */}
                {/* ── Animated page area ── */}
                <div
                  className="journal-page-frame"
                  style={{
                    position: 'relative',
                    borderRadius: '2.35rem',
                    border: '1px solid var(--leather-light)',
                    background: 'radial-gradient(circle at top, rgba(255,255,255,0.05), transparent 18%), linear-gradient(180deg, rgba(255,255,255,0.04), transparent)',
                    overflow: 'visible', // allow top bookmarks to extend past the book edge
                  }}
                >
                  <PremiumPageTurn
                    locationKey={location.pathname}
                    direction={pageDirection}
                  >
                    <BookSpread activeSection={currentSection}>
                      <Outlet />
                    </BookSpread>
                  </PremiumPageTurn>
                </div>

                {/* ── Navigation bar ── */}
                {/* <nav className="journal-nav" aria-label="Page navigation">
                  <div className="journal-nav__controls">
                    <button
                      type="button"
                      className="nav-btn"
                      onClick={goPrev}
                      disabled={isFirst}
                      aria-label="Previous page"
                    >
                      <ArrowLeft size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="nav-btn"
                      onClick={goNext}
                      disabled={isLast}
                      aria-label="Next page"
                    >
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                    <p className="text-sm" style={{ color: 'var(--gold-pale)' }}>
                      Use bookmarks or ← → arrow keys to turn pages.
                    </p>
                  </div>
                  <p
                    className="text-label"
                    style={{ color: 'var(--gold-base)', opacity: 0.8 }}
                  >
                    Accessible · Responsive · Motion-aware
                  </p>
              </nav> */}
            </div>{/* /book-paper-wrap */}
          </div>{/* /book-shell */}

          {/* ── Bookmark rail is now inside BookSpread ── */}
        </div>{/* /journal-book-area */}
      </div>{/* /journal-main */}
    </div>
  );
}
