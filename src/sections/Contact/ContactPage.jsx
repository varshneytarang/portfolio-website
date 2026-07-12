/**
 * ContactPage.jsx  — Route: /contact
 */

import { PageShell } from '../../components/Layout/PageShell.jsx';
import { FadeIn } from '../../components/Animations/FadeIn.jsx';
import { StaggerList } from '../../components/Animations/StaggerList.jsx';
import { SECTIONS } from '../../data/sections.js';
import { PERSONAL } from '../../data/personal.js';
import { AtSign, Github, Linkedin, ExternalLink } from '../../utils/icons.jsx';

const section = SECTIONS.find((s) => s.id === 'contact');

const CONTACT_LINKS = [
  {
    icon: AtSign,
    label: 'Email',
    value: PERSONAL.email,
    href: `mailto:${PERSONAL.email}`,
    color: '#5a7aa6',
    description: 'Best for detailed enquiries',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/varshneytarang',
    href: PERSONAL.github,
    color: '#24292e',
    description: 'Projects and open source work',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/tarang-varshney-dev54',
    href: PERSONAL.linkedin,
    color: '#0a66c2',
    description: 'Professional network',
  },
];

export default function ContactPage() {
  return (
    <PageShell section={section}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

        {/* Intro */}
        <FadeIn>
          <div
            style={{
              borderRadius: '1.5rem',
              border: '1.5px dashed var(--paper-border)',
              background: 'rgba(255,248,233,0.6)',
              padding: '1.25rem',
            }}
          >
            <p
              className="font-script script-heading"
              style={{ color: 'var(--gold-deep)', marginBottom: '0.625rem' }}
            >
              Let's build something together.
            </p>
            <p className="text-sm" style={{ color: 'var(--ink-mid)', lineHeight: 1.8 }}>
              I'm open to internships, full-time roles, research collaborations, and interesting side-projects.
              The best way to reach me is email — I try to reply within 48 hours.
            </p>
          </div>
        </FadeIn>

        {/* Contact links */}
        <StaggerList style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
          {CONTACT_LINKS.map(({ icon: IconComp, label, value, href, color, description }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="contact-link"
            >
              <span
                className="contact-link__icon"
                style={{ background: color }}
                aria-hidden="true"
              >
                <IconComp size={16} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p className="contact-link__label">{label}</p>
                <p className="contact-link__sub">{value}</p>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--ink-faint)', flexShrink: 0 }}>
                {description}
              </span>
              <ExternalLink size={13} style={{ color: 'var(--ink-faint)', flexShrink: 0 }} aria-hidden="true" />
            </a>
          ))}
        </StaggerList>

        {/* Resume CTA */}
        {PERSONAL.resumeUrl && <FadeIn delay={0.2}>
          <a
            href={PERSONAL.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              width: '100%',
              borderRadius: '999px',
              background: 'var(--leather-base)',
              color: 'var(--text-on-leather)',
              padding: '0.875rem 1.5rem',
              fontSize: '0.8125rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              border: '1px solid var(--leather-light)',
              transition: 'background 0.2s ease, transform 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--leather-light)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--leather-base)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Download Résumé
          </a>
        </FadeIn>}

        {/* Closing note */}
        <FadeIn delay={0.3}>
          <p
            className="font-script script-note"
            style={{ textAlign: 'center', color: 'var(--ink-faint)' }}
          >
            — Thank you for reading the journal.
          </p>
        </FadeIn>
      </div>
    </PageShell>
  );
}
