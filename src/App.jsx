/**
 * App.jsx
 * React Router v6 route tree.
 *
 * Route structure:
 *   /                → CoverLayout          (closed book cover)
 *   /about           → JournalLayout > AboutPage
 *   /timeline        → JournalLayout > TimelinePage
 *   /projects        → JournalLayout > ProjectsPage
 *   /research        → JournalLayout > ResearchPage
 *   /cp              → JournalLayout > CPPage
 *   /skills          → JournalLayout > SkillsPage
 *   /achievements    → JournalLayout > AchievementsPage
 *   /contact         → JournalLayout > ContactPage
 *   *                → redirect to /
 */

import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import { CoverLayout }   from './components/Layout/CoverLayout.jsx';
import { JournalLayout } from './components/Layout/JournalLayout.jsx';

// Section pages (each maps 1-to-1 with a route)
import AboutPage        from './sections/About/AboutPage.jsx';
import TimelinePage     from './sections/Timeline/TimelinePage.jsx';
import ProjectsPage     from './sections/Projects/ProjectsPage.jsx';
import ResearchPage     from './sections/Research/ResearchPage.jsx';
import CPPage           from './sections/CP/CPPage.jsx';
import SkillsPage       from './sections/Skills/SkillsPage.jsx';
import AchievementsPage from './sections/Achievements/AchievementsPage.jsx';
import ContactPage      from './sections/Contact/ContactPage.jsx';

export default function App() {
  return (
    <Routes>
      {/* ── Cover (standalone, no book spread shell) ── */}
      <Route path="/" element={<CoverLayout />} />

      {/* ── Journal chapters (all share JournalLayout shell) ── */}
      <Route element={<JournalLayout />}>
        <Route path="/about"        element={<AboutPage />} />
        <Route path="/timeline"     element={<TimelinePage />} />
        <Route path="/projects"     element={<ProjectsPage />} />
        <Route path="/research"     element={<ResearchPage />} />
        <Route path="/cp"           element={<CPPage />} />
        <Route path="/skills"       element={<SkillsPage />} />
        <Route path="/achievements" element={<AchievementsPage />} />
        <Route path="/contact"      element={<ContactPage />} />
      </Route>

      {/* ── Catch-all → cover ── */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
