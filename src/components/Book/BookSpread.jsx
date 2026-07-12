/**
 * A single, viewport-height journal page. Chapter content scrolls within the
 * page while bookmark navigation and the page-turn animation remain outside it.
 */

import { BookmarkRail } from '../Bookmarks/BookmarkRail.jsx';
import { SECTIONS } from '../../data/sections.js';

export function BookSpread({ children, activeSection }) {
  const handleWheel = (event) => {
    // Keep two-finger trackpad scrolling inside the fixed-height journal page.
    // Ctrl/Cmd + wheel is left alone for the browser's zoom gesture.
    if (event.ctrlKey || event.metaKey || event.deltaY === 0) return;

    const page = event.currentTarget;
    if (page.scrollHeight <= page.clientHeight) return;

    const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? page.clientHeight : 1;
    page.scrollBy({ top: event.deltaY * multiplier, behavior: 'auto' });
    event.preventDefault();
  };

  return (
    <div className="book-spread" role="main">
      <BookmarkRail
        sections={SECTIONS}
        activeSectionId={activeSection?.id}
      />
      <section
        className="book-page book-page--single page-scroll"
        tabIndex={0}
        aria-label={`${activeSection?.label ?? 'Journal'} chapter`}
        onWheel={handleWheel}
      >
        <div className="page-content">
          {children}
        </div>
      </section>

      <div className="page-turn-shadow" />
    </div>
  );
}
