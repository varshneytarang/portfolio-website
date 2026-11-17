# The Engineer's Journal

An interactive portfolio for Tarang Varshney, designed as a handcrafted
engineering journal. It presents full-stack products, AI systems, computer
vision research, competitive programming, and professional experience through
an animated book interface.

## Highlights

- Responsive closed-cover and open-journal layouts
- Route-based chapters with bookmark navigation
- Keyboard, touch-swipe, and reduced-motion support
- GSAP cover opening and layered page-turn transitions
- Data-driven project, research, skills, timeline, and achievement sections
- Resume-backed project metrics and technical details

## Chapters

- `/` - Journal cover
- `/about` - Profile and contact links
- `/timeline` - Education and work experience
- `/projects` - Full-stack, AI, and web application projects
- `/research` - Publications and research interests
- `/cp` - LeetCode and AtCoder profiles
- `/skills` - Technical skills
- `/achievements` - Publications and milestones
- `/contact` - Contact information

## Tech stack

- React 19
- React Router
- Vite
- Framer Motion
- GSAP
- Lucide React
- CSS custom properties and responsive CSS

## Getting started

```bash
npm install
npm run dev
```

The development server starts with Vite. Open the local URL shown in the
terminal.

## Available scripts

```bash
npm run dev       # Start the development server
npm run build     # Create a production build
npm run preview   # Preview the production build
npm run lint      # Run ESLint
```

## Content organization

Portfolio content is stored in `src/data/`:

- `personal.js` - profile, contact details, and headline statistics
- `projects.js` - project descriptions, stacks, and outcomes
- `research.js` - publications and research interests
- `timeline.js` - education and work experience
- `skills.js` - technical skill groups
- `achievements.js` - publications and milestones
- `cp.js` - competitive programming profiles and topics

Visual styles are organized under `src/styles/`, while reusable UI and book
components live under `src/components/`.
