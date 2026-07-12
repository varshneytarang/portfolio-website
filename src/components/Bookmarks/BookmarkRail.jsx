/**
 * BookmarkRail.jsx
 *
 * Real bookmark ribbons tucked into the right edge of the book spread.
 * Each ribbon is a tall narrow strip with a V-notch cut at the bottom,
 * exactly like a physical ribbon bookmark sticking out of a book.
 *
 * Placement: absolutely positioned on the right side of .book-spread.
 * The ribbon body sits mostly inside the page; hover/active slides it out.
 */

import { NavLink } from 'react-router-dom';
import { Icon } from '../../utils/icons.jsx';
import { cn } from '../../utils/cn.js';

export function BookmarkRail({ sections, activeSectionId, className = '' }) {
  const visible = sections.filter((s) => s.id !== 'cover');

  return (
    <nav className={cn('bookmark-rail', className)} aria-label="Journal chapters">
      {visible.map((section) => {
        const isActive = section.id === activeSectionId;
        return (
          <NavLink
            key={section.id}
            to={section.route}
            className={cn('bookmark-tab', isActive && 'bookmark-tab--active')}
            /*
             * --bm-color drives both background and the ::after V-notch colour.
             * backgroundColor sets the visible ribbon fill.
             */
            style={{
              backgroundColor: section.bookmarkColor,
              '--bm-color': section.bookmarkColor,
            }}
            aria-current={isActive ? 'page' : undefined}
            aria-label={`Go to ${section.label}`}
          >
            <Icon
              name={section.icon}
              size={12}
              className="bookmark-tab__icon"
              aria-hidden="true"
            />
            <span className="bookmark-tab__label">{section.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
