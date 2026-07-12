/**
 * AchievementsPage.jsx  — Route: /achievements
 */

import { PageShell } from '../../components/Layout/PageShell.jsx';
import { StaggerList } from '../../components/Animations/StaggerList.jsx';
import { Icon } from '../../utils/icons.jsx';
import { SECTIONS } from '../../data/sections.js';
import { ACHIEVEMENTS } from '../../data/achievements.js';

const section = SECTIONS.find((s) => s.id === 'achievements');

export default function AchievementsPage() {
  return (
    <PageShell section={section}>
      <StaggerList style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
        {ACHIEVEMENTS.map((item) => (
          <article key={item.id} className="achievement-card">
            {/* Icon badge */}
            <div
              className="achievement-card__icon"
              style={{
                background: `${item.color}22`,
                border: `1px solid ${item.color}44`,
                color: item.color,
              }}
            >
              <Icon name={item.icon} size={18} aria-hidden="true" />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '2px' }}>
                <h4 className="achievement-card__title">{item.title}</h4>
                <span
                  className="text-label"
                  style={{ color: 'var(--ink-faint)', flexShrink: 0, fontSize: '0.625rem' }}
                >
                  {item.year}
                </span>
              </div>

              <p className="achievement-card__org">{item.org}</p>
              <p className="achievement-card__desc">{item.description}</p>
            </div>
          </article>
        ))}
      </StaggerList>

      {/* Closing script note */}
      <div
        style={{
          marginTop: '1.5rem',
          padding: '1rem 1.25rem',
          borderRadius: '1.5rem',
          border: '1.5px dashed var(--paper-border)',
          background: 'rgba(255,248,233,0.6)',
        }}
      >
        <p
          className="font-script script-note"
          style={{ color: 'var(--gold-deep)', textAlign: 'center' }}
        >
          More chapters being written every day.
        </p>
      </div>
    </PageShell>
  );
}
