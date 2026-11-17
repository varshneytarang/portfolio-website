/**
 * BookCover.jsx
 * The closed-journal landing page — leather cover with hero content.
 * Clicking "Open Journal" navigates to /about (first chapter).
 */

import { useNavigate } from 'react-router-dom';
import { useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { PERSONAL, STATS } from '../../data/personal.js';
import { SECTIONS } from '../../data/sections.js';
import { SpiralBinding } from './SpiralBinding.jsx';
import { BookmarkRail } from '../Bookmarks/BookmarkRail.jsx';

export function BookCover() {
  const navigate       = useNavigate();
  const coverRef       = useRef(null);
  const reduced        = useReducedMotion();

  const handleOpen = () => {
    if (reduced) {
      navigate('/about');
      return;
    }

    gsap.to(coverRef.current, {
      rotateY: -176,
      x: -48,
      duration: 0.9,
      ease: 'power3.inOut',
      transformOrigin: 'left center',
      onComplete: () => navigate('/about'),
    });
  };

  return (
    <div className="cover-shell">
      <BookmarkRail
        sections={SECTIONS}
        activeSectionId="cover"
        className="bookmark-rail--cover"
      />

      <div className="book-shell cover-book-volume">
        <div className="cover-book-back" aria-hidden="true" />
        <div className="cover-book-pages" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, index) => (
            <span
              key={index}
              className="cover-book-page-edge"
              style={{ '--page-offset': `${index * 1.5}px` }}
            />
          ))}
        </div>

        <div className="book-paper-wrap cover-book-wrap">
          <SpiralBinding count={11} />

          <div
            ref={coverRef}
            className="book-inner cover-book-front"
          >
            <div className="cover-grid" style={{ position: 'relative', zIndex: 1 }}>
              {/* Left — hero copy */}
              <div
                style={{
                  borderRadius: '2rem',
                  border: '1px solid var(--leather-light)',
                  padding: '1.5rem 2rem',
                  color: 'var(--text-on-leather)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '2rem',
                    background: 'linear-gradient(145deg, rgba(255,255,255,0.07), transparent 28%, transparent 72%, rgba(0,0,0,0.12))',
                    pointerEvents: 'none',
                  }}
                />
                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <p className="text-label" style={{ color: 'var(--gold-light)' }}>Tarang Varshney · Field Notes</p>
                  <h1 className="font-display cover-title" style={{ fontWeight: 600, color: 'var(--text-on-leather)' }}>
                    <span>Systems,</span>
                    <span>AI &amp;</span>
                    <span>Fieldwork</span>
                  </h1>
                  <p style={{ maxWidth: '26rem', fontSize: '1.0625rem', lineHeight: 1.75, color: 'rgba(245,232,214,0.88)' }}>
                    {PERSONAL.tagline}
                  </p>
                  {/* Stats */}
                  <div className="cover-stats">
                    {STATS.map((s) => (
                      <div key={s.label} className="stat-box">
                        <div className="font-display" style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--text-on-leather)', lineHeight: 1 }}>
                          {s.value}
                        </div>
                        <div className="text-label" style={{ color: 'var(--gold-light)', marginTop: '2px' }}>
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right — intro card + open button */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                  borderRadius: '2rem',
                  border: '1px solid #6d4737',
                  background: 'var(--paper-warm)',
                  padding: '1.5rem',
                  color: 'var(--ink-base)',
                  boxShadow: '0 16px 50px rgba(0,0,0,0.22)',
                }}
              >
                <div>
                  <p className="font-script script-heading" style={{ color: '#8e6e4f' }}>A working record of things built and tested.</p>
                  <p style={{ marginTop: '0.75rem', lineHeight: 1.75, color: '#56483a', fontSize: '0.9375rem' }}>
                    From full-stack products and grounded AI systems to applied computer-vision research—each chapter captures the engineering behind the result.
                  </p>
                </div>

                {/* Feature pills */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  {['Full-stack products', 'Agentic AI', 'ML research', 'Production web'].map((f) => (
                    <div
                      key={f}
                      style={{
                        borderRadius: '1.25rem',
                        border: '1px solid var(--paper-border)',
                        background: 'var(--paper-cream)',
                        padding: '0.625rem 1rem',
                        fontSize: '0.8125rem',
                        fontWeight: 600,
                        color: '#5d4c3d',
                      }}
                    >
                      {f}
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button
                  type="button"
                  onClick={handleOpen}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    width: '100%',
                    borderRadius: '999px',
                    background: '#1f150f',
                    color: 'var(--text-on-leather)',
                    padding: '0.875rem 1.25rem',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    border: '1px solid rgba(255,255,255,0.08)',
                    transition: 'background 0.2s ease, transform 0.2s ease',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = '#2b1b13'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = '#1f150f'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  Read the Field Notes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
