/**
 * CPPage.jsx  — Route: /cp  (Competitive Programming)
 */

import { PageShell } from '../../components/Layout/PageShell.jsx';
import { StaggerList } from '../../components/Animations/StaggerList.jsx';
import { FadeIn } from '../../components/Animations/FadeIn.jsx';
import { SkillBar } from '../../components/UI/SkillBar.jsx';
import { SECTIONS } from '../../data/sections.js';
import { CP_PROFILES, FAVOURITE_PROBLEMS, CP_TOPICS } from '../../data/cp.js';
import { ExternalLink } from '../../utils/icons.jsx';
import { pct } from '../../utils/format.js';

const section = SECTIONS.find((s) => s.id === 'cp');

export default function CPPage() {
  return (
    <PageShell section={section}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

        {/* Platform ratings */}
        <div>
          <p className="text-label" style={{ color: 'var(--gold-deep)', marginBottom: '0.625rem' }}>
            Platform Ratings
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.625rem' }}>
            {CP_PROFILES.map((p) => (
              <a
                key={p.platform}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="cp-platform-card"
                style={{ textDecoration: 'none' }}
              >
                <p className="cp-platform-card__name">{p.platform}</p>
                <p
                  className="cp-platform-card__rating"
                  style={{ color: p.color }}
                >
                  {p.rating}
                </p>
                <p
                  className="cp-platform-card__rank"
                  style={{ color: p.color }}
                >
                  {p.rank}
                </p>
                <p className="text-xs" style={{ color: 'var(--ink-faint)', marginTop: '2px' }}>
                  {p.solved ? `${p.solved} solved` : p.handle}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Topic mastery */}
        <FadeIn delay={0.1}>
          <div>
            <p className="text-label" style={{ color: 'var(--gold-deep)', marginBottom: '0.625rem' }}>
              Topic Mastery
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {CP_TOPICS.map((t) => (
                <div key={t.name} className="skill-row">
                  <span className="skill-name">{t.name}</span>
                  <SkillBar level={t.mastery} color="var(--gold-base)" />
                  <span className="skill-pct">{pct(t.mastery)}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Favourite problems */}
        <div>
          <p className="text-label" style={{ color: 'var(--gold-deep)', marginBottom: '0.625rem' }}>
            Favourite Problems
          </p>
          <StaggerList style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
            {FAVOURITE_PROBLEMS.map((p) => (
              <article key={p.id} className="problem-card">
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '4px' }}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="problem-card__title"
                    style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
                  >
                    {p.title}
                    <ExternalLink size={11} style={{ opacity: 0.55 }} aria-hidden="true" />
                  </a>
                  <span
                    style={{
                      fontSize: '0.6875rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: 'var(--gold-deep)',
                      background: 'rgba(180,140,93,0.12)',
                      border: '1px solid rgba(180,140,93,0.3)',
                      borderRadius: 999,
                      padding: '2px 8px',
                      flexShrink: 0,
                    }}
                  >
                    {p.topic}
                  </span>
                </div>
                <p className="problem-card__note">{p.note}</p>
              </article>
            ))}
          </StaggerList>
        </div>
      </div>
    </PageShell>
  );
}
