/**
 * CoverLayout.jsx
 * Minimal wrapper for the "/" route — just the background + the BookCover.
 * No BookSpread, no nav bar — the cover is its own self-contained view.
 */

import { BookCover } from '../Book/BookCover.jsx';

export function CoverLayout() {
  return (
    <div className="journal-wrapper">
      <div className="journal-bg" aria-hidden="true" />
      <div className="journal-main">
        <div className="journal-book-area">
          <div className="journal-glow" aria-hidden="true" />
          <div className="journal-desk"  aria-hidden="true" />
          <BookCover />
        </div>
      </div>
    </div>
  );
}
