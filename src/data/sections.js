/**
 * sections.js
 * Single source of truth for every chapter in the journal.
 * Route, bookmark colour, page number, and icon name are all co-located here.
 */

export const SECTIONS = [
  {
    id: 'cover',
    label: 'Cover',
    route: '/',
    pageNumber: null,
    bookmarkColor: '#b48c5d',
    icon: 'BookOpen',
  },
  {
    id: 'about',
    label: 'About',
    route: '/about',
    pageNumber: 1,
    bookmarkColor: '#7a9e7e',
    icon: 'User',
  },
  {
    id: 'timeline',
    label: 'Timeline',
    route: '/timeline',
    pageNumber: 2,
    bookmarkColor: '#7b8fa6',
    icon: 'Clock',
  },
  {
    id: 'projects',
    label: 'Projects',
    route: '/projects',
    pageNumber: 3,
    bookmarkColor: '#a6765a',
    icon: 'Layers',
  },
  {
    id: 'research',
    label: 'Research',
    route: '/research',
    pageNumber: 4,
    bookmarkColor: '#8e7aab',
    icon: 'FlaskConical',
  },
  {
    id: 'cp',
    label: 'CP',
    route: '/cp',
    pageNumber: 5,
    bookmarkColor: '#b05252',
    icon: 'Trophy',
  },
  {
    id: 'skills',
    label: 'Skills',
    route: '/skills',
    pageNumber: 6,
    bookmarkColor: '#5a8a7a',
    icon: 'Wrench',
  },
  {
    id: 'achievements',
    label: 'Achievements',
    route: '/achievements',
    pageNumber: 7,
    bookmarkColor: '#c49a3c',
    icon: 'Star',
  },
  {
    id: 'contact',
    label: 'Contact',
    route: '/contact',
    pageNumber: 8,
    bookmarkColor: '#5a7aa6',
    icon: 'Mail',
  },
];

/** Returns section index (excluding cover) as a 1-based page number */
export function getPageNumber(sectionId) {
  const s = SECTIONS.find((s) => s.id === sectionId);
  return s?.pageNumber ?? null;
}

/** Given current route, return prev/next section objects */
export function getAdjacentSections(currentId) {
  const idx = SECTIONS.findIndex((s) => s.id === currentId);
  return {
    prev: idx > 0 ? SECTIONS[idx - 1] : null,
    next: idx < SECTIONS.length - 1 ? SECTIONS[idx + 1] : null,
  };
}
