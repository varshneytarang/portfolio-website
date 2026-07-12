/**
 * TimelinePage.jsx  — Route: /timeline
 */

import { PageShell } from '../../components/Layout/PageShell.jsx';
import { StaggerList } from '../../components/Animations/StaggerList.jsx';
import { TagPill } from '../../components/UI/TagPill.jsx';
import { SECTIONS } from '../../data/sections.js';
import { TIMELINE } from '../../data/timeline.js';

const section = SECTIONS.find((s) => s.id === 'timeline');

const TYPE_COLORS = {
  work:      '#7b8fa6',
  education: '#7a9e7e',
  project:   '#8e7aab',
};

const TYPE_LABELS = {
  work:      'Work',
  education: 'Education',
  project:   'Open Source',
};

export default function TimelinePage() {
  return (
    <PageShell section={section}>
      <div style={{ position: 'relative', paddingLeft: '2.5rem' }}>
        {/* Vertical rule */}
        <div className="timeline-line" />

        <StaggerList style={{ display: 'flex', flexDirection: 'column' }}>
          {TIMELINE.map((entry) => (
            <article key={entry.id} className="timeline-entry">
              {/* Dot */}
              <div className="timeline-entry__meta">
                <span
                  className="timeline-dot"
                  style={{ color: entry.color, position: 'absolute', left: '14px' }}
                />
                <span className="timeline-year" style={{ position: 'absolute', left: '-2.5rem', fontSize: '0.6rem', writingMode: 'vertical-rl', transform: 'rotate(180deg)', color: 'var(--ink-faint)', letterSpacing: '0.08em' }}>
                  {entry.year}
                </span>
              </div>

              {/* Body card */}
              <div
                style={{
                  flex: 1,
                  borderRadius: '1.25rem',
                  border: '1px solid var(--paper-border)',
                  background: 'var(--paper-cream)',
                  padding: '0.875rem 1rem',
                }}
              >
                <p
                  className="timeline-entry__type"
                  style={{ color: entry.color }}
                >
                  {TYPE_LABELS[entry.type] ?? entry.type}
                </p>

                <h4
                  className="font-display"
                  style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--ink-dark)', marginBottom: '1px' }}
                >
                  {entry.title}
                </h4>

                <p className="text-sm" style={{ color: 'var(--ink-muted)', marginBottom: '0.5rem' }}>
                  {entry.org} · {entry.location}
                </p>

                <p className="text-sm" style={{ color: 'var(--ink-mid)', lineHeight: 1.7 }}>
                  {entry.description}
                </p>

                {entry.tags?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '0.625rem' }}>
                    {entry.tags.map((t) => <TagPill key={t}>{t}</TagPill>)}
                  </div>
                )}
              </div>
            </article>
          ))}
        </StaggerList>
      </div>
    </PageShell>
  );
}
