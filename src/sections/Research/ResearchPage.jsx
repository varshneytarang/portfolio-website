/**
 * ResearchPage.jsx  — Route: /research
 */

import { PageShell } from '../../components/Layout/PageShell.jsx';
import { StaggerList } from '../../components/Animations/StaggerList.jsx';
import { TagPill } from '../../components/UI/TagPill.jsx';
import { FadeIn } from '../../components/Animations/FadeIn.jsx';
import { SECTIONS } from '../../data/sections.js';
import { RESEARCH_INTERESTS, PAPERS, ONGOING } from '../../data/research.js';
import { ExternalLink } from '../../utils/icons.jsx';

const section = SECTIONS.find((s) => s.id === 'research');

export default function ResearchPage() {
  return (
    <PageShell section={section}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

        {/* Research interests */}
        <FadeIn delay={0.05}>
          <div>
            <p className="text-label" style={{ color: 'var(--gold-deep)', marginBottom: '0.625rem' }}>
              Research Interests
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {RESEARCH_INTERESTS.map((interest, i) => (
                <div
                  key={interest}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.625rem 1rem',
                    borderRadius: '1.1rem',
                    border: '1px solid var(--paper-border)',
                    background: 'var(--paper-cream)',
                    fontSize: '0.875rem',
                    color: 'var(--ink-mid)',
                  }}
                >
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--leather-base), var(--leather-light))',
                      color: 'var(--gold-pale)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.6rem',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </span>
                  {interest}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Papers read */}
        <div>
          <p className="text-label" style={{ color: 'var(--gold-deep)', marginBottom: '0.625rem' }}>
            Papers & Reading Notes
          </p>
          <StaggerList style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {PAPERS.map((paper) => (
              <article key={paper.id} className="paper-card">
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '2px' }}>
                  <h4 className="paper-card__title">{paper.title}</h4>
                  {paper.link && <a
                    href={paper.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read ${paper.title}`}
                    style={{ color: 'var(--gold-deep)', flexShrink: 0, marginTop: '2px' }}
                  >
                    <ExternalLink size={14} />
                  </a>}
                </div>
                <p className="paper-card__meta">
                  {paper.authors} · {paper.venue} {paper.year}
                </p>
                <p className="paper-card__notes">{paper.notes}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '0.625rem' }}>
                  {paper.tags.map((t) => <TagPill key={t}>{t}</TagPill>)}
                </div>
              </article>
            ))}
          </StaggerList>
        </div>

        {/* Ongoing research */}
        {/* <FadeIn delay={0.15}>
          <div>
            <p className="text-label" style={{ color: 'var(--gold-deep)', marginBottom: '0.625rem' }}>
              Ongoing Work
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {ONGOING.map((item) => (
                <div
                  key={item.id}
                  style={{
                    borderRadius: '1.25rem',
                    border: '1px solid var(--paper-border)',
                    background: 'var(--paper-cream)',
                    padding: '0.875rem 1rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <h4 className="font-display" style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--ink-base)' }}>
                      {item.title}
                    </h4>
                    <span
                      style={{
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: item.status === 'In Progress' ? '#4a7a50' : 'var(--gold-deep)',
                        background: item.status === 'In Progress' ? 'rgba(122,158,126,0.12)' : 'rgba(180,140,93,0.12)',
                        border: `1px solid ${item.status === 'In Progress' ? 'rgba(122,158,126,0.3)' : 'rgba(180,140,93,0.3)'}`,
                        borderRadius: 999,
                        padding: '2px 10px',
                      }}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--ink-mid)', lineHeight: 1.7 }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn> */}
      </div>
    </PageShell>
  );
}
