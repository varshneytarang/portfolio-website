/**
 * AboutPage.jsx  — Route: /about
 */

import { PageShell } from '../../components/Layout/PageShell.jsx';
import { StaggerList } from '../../components/Animations/StaggerList.jsx';
import { SECTIONS } from '../../data/sections.js';
import { PERSONAL } from '../../data/personal.js';
import { MapPin, AtSign, Github, Linkedin } from '../../utils/icons.jsx';
import photo from "../../assets/photo.jpeg"

const section = SECTIONS.find((s) => s.id === 'about');

const LINKS = [
  { icon: 'AtSign',   label: 'Email',    href: `mailto:${PERSONAL.email}`,   color: '#5a7aa6' },
  { icon: 'Github',   label: 'GitHub',   href: PERSONAL.github,              color: '#24292e' },
  { icon: 'Linkedin', label: 'LinkedIn', href: PERSONAL.linkedin,            color: '#0a66c2' },
];

export default function AboutPage() {
  return (
    <PageShell section={section}>
      <StaggerList style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* Avatar + name block */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
          <div className="about-avatar" aria-hidden="true">
            <img style={{borderRadius:"3em"}} src={photo} alt={PERSONAL.avatarInitials}></img>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3
              className="font-display"
              style={{ fontSize: '1.375rem', fontWeight: 600, color: 'var(--ink-dark)', lineHeight: 1.15 }}
            >
              {PERSONAL.name}
            </h3>
            <p
              className="text-sm"
              style={{ color: 'var(--gold-deep)', fontWeight: 600, marginTop: '2px', letterSpacing: '0.02em' }}
            >
              {PERSONAL.title}
            </p>
            <div className="about-info-row" style={{ marginTop: '6px' }}>
              <MapPin size={13} aria-hidden="true" />
              <span>{PERSONAL.location}</span>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <blockquote
          style={{
            borderLeft: '3px solid var(--gold-base)',
            paddingLeft: '1rem',
            margin: 0,
          }}
        >
          <p
            className="font-script script-note"
            style={{ color: 'var(--gold-deep)', lineHeight: 1.5 }}
          >
            "{PERSONAL.tagline}"
          </p>
        </blockquote>

        {/* Bio */}
        <div
          style={{
            borderRadius: '1.25rem',
            border: '1px solid var(--paper-border)',
            background: 'var(--paper-cream)',
            padding: '1rem 1.125rem',
          }}
        >
          <p className="text-sm" style={{ color: 'var(--ink-mid)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
            {PERSONAL.bio}
          </p>
        </div>

        {/* Links */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          {LINKS.map(({ icon, label, href, color }) => (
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
                {icon === 'AtSign'   && <AtSign   size={16} />}
                {icon === 'Github'   && <Github   size={16} />}
                {icon === 'Linkedin' && <Linkedin size={16} />}
              </span>
              <div>
                <p className="contact-link__label">{label}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Resume */}
        {PERSONAL.resumeUrl && <a
          href={PERSONAL.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            borderRadius: '999px',
            background: 'var(--leather-base)',
            color: 'var(--text-on-leather)',
            padding: '0.75rem 1.5rem',
            fontSize: '0.8125rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            border: '1px solid var(--leather-light)',
            transition: 'background 0.2s ease, transform 0.2s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--leather-light)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--leather-base)'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          Download Résumé
        </a>}
      </StaggerList>
    </PageShell>
  );
}
