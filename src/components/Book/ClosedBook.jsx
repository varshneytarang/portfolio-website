/**
 * ClosedBook.jsx
 *
 * A realistic thick hardcover journal with:
 * - Multiple visible page edges on three sides
 * - Rounded leather spine with depth
 * - Realistic leather grain, embossed title, subtle reflections
 * - Natural shadow cast onto the desk
 * - Hinge-ready cover for the opening animation
 */

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { PERSONAL } from '../../data/personal.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

const PAGE_COUNT = 12; // visible pages stacked around edges

export function ClosedBook({ onOpenClick }) {
  const coverRef      = useRef(null);
  const spineRef      = useRef(null);
  const pagesStackRef = useRef(null);
  const shadowRef     = useRef(null);
  const reduced       = useReducedMotion();

  // Pre-set GSAP transforms for animation later
  useEffect(() => {
    if (reduced) return;
    gsap.set([coverRef.current, spineRef.current], {
      transformOrigin: 'left center',
      transformStyle: 'preserve-3d',
      backfaceVisibility: 'hidden',
    });
    gsap.set(pagesStackRef.current?.children, {
      transformStyle: 'preserve-3d',
    });
  }, [reduced]);

  const handleOpen = () => {
    if (reduced) {
      onOpenClick?.();
      return;
    }
    onOpenClick?.();
  };

  return (
    <div className="closed-book-container" style={{ perspective: 2400 }}>
      {/* Desk shadow — elongated, soft, emphasizes weight */}
      <div
        ref={shadowRef}
        className="closed-book-shadow"
        style={{
          position: 'absolute',
          bottom: '-3rem',
          left: '6%',
          right: '6%',
          height: '2rem',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse 70% 40%, rgba(0,0,0,0.48) 0%, transparent 65%)',
          filter: 'blur(20px)',
          opacity: 0.75,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Main book volume — 3D bounding box */}
      <div
        className="closed-book-volume"
        style={{
          position: 'relative',
          transformStyle: 'preserve-3d',
          transform: 'rotateY(-5deg) rotateX(2deg)',
        }}
      >
        {/* ── STACKED PAGE EDGES (multiple visible pages) ── */}
        <div ref={pagesStackRef} className="closed-book-page-stack">
          {Array.from({ length: PAGE_COUNT }).map((_, i) => {
            // Each page slightly offset for natural stacking
            const offset = i * 0.9;
            const yShift = i * 0.2;
            const opacity = 0.65 - (i * 0.04);

            return (
              <div
                key={i}
                className="closed-book-page-edge"
                style={{
                  position: 'absolute',
                  top: '0.5rem',
                  bottom: '0.5rem',
                  right: `${offset}px`,
                  left: 0,
                  backgroundColor: '#fef8ed',
                  border: '1px solid #d8cab1',
                  borderRadius: '0 0.5rem 0.5rem 0',
                  boxShadow: 'inset 1px 0 0 rgba(255,255,255,0.6), inset 0 0 3px rgba(0,0,0,0.05)',
                  opacity,
                  pointerEvents: 'none',
                  zIndex: 1 + i,
                  // Slight natural paper tilt
                  transform: `translate3d(0, ${yShift}px, ${i}px)`,
                }}
              />
            );
          })}

          {/* Top page stack edge */}
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={`top-${i}`}
              style={{
                position: 'absolute',
                top: `${i * 1.5}px`,
                left: '0.5rem',
                right: '0.5rem',
                height: 1,
                backgroundColor: '#d8cab1',
                opacity: 0.3 - (i * 0.035),
                pointerEvents: 'none',
                zIndex: PAGE_COUNT + i,
              }}
            />
          ))}

          {/* Bottom page stack edge */}
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={`bot-${i}`}
              style={{
                position: 'absolute',
                bottom: `${i * 1.5}px`,
                left: '0.5rem',
                right: '0.5rem',
                height: 1,
                backgroundColor: '#d8cab1',
                opacity: 0.3 - (i * 0.035),
                pointerEvents: 'none',
                zIndex: PAGE_COUNT + i,
              }}
            />
          ))}
        </div>

        {/* ── LEATHER SPINE ── */}
        <div
          ref={spineRef}
          className="closed-book-spine"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '28px',
            borderRadius: '1.5rem 0 0 1.5rem',
            background: `
              linear-gradient(90deg,
                #1c110a 0%,
                #3c2418 25%,
                #4a2d20 50%,
                #3c2418 75%,
                #1c110a 100%
              )
            `,
            boxShadow: `
              inset -2px 0 6px rgba(0,0,0,0.45),
              inset 2px 0 4px rgba(255,255,255,0.08),
              2px 0 10px rgba(0,0,0,0.3)
            `,
            zIndex: PAGE_COUNT + 20,
            transformStyle: 'preserve-3d',
          }}
        />

        {/* ── LEATHER COVER (rotates on hinge) ── */}
        <div
          ref={coverRef}
          className="closed-book-cover"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: '2.75rem 0.75rem 0.75rem 2.75rem',
            border: '2px solid #2a1a13',
            background: `
              radial-gradient(circle at 20% 25%, rgba(255,255,255,0.12) 0%, transparent 25%),
              radial-gradient(circle at 85% 70%, rgba(180,140,93,0.08) 0%, transparent 30%),
              linear-gradient(145deg,
                #3c2418 0%,
                #5a3422 20%,
                #7a4a35 45%,
                #5a3422 70%,
                #3c2418 100%
              )
            `,
            boxShadow: `
              inset 0 0 20px rgba(0,0,0,0.35),
              inset 1px 1px 0 rgba(255,255,255,0.1),
              0 4px 30px rgba(0,0,0,0.5),
              0 12px 60px rgba(0,0,0,0.4)
            `,
            zIndex: PAGE_COUNT + 30,
            overflow: 'hidden',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Leather grain texture overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `
                linear-gradient(90deg, transparent 49%, rgba(0,0,0,0.03) 50%, transparent 51%),
                linear-gradient(0deg, transparent 49%, rgba(0,0,0,0.03) 50%, transparent 51%)
              `,
              backgroundSize: '18px 18px',
              opacity: 0.4,
              pointerEvents: 'none',
            }}
          />

          {/* Spine-side hinge line (the fold) */}
          <div
            style={{
              position: 'absolute',
              left: '24px',
              top: 0,
              bottom: 0,
              width: '6px',
              background: 'linear-gradient(90deg, rgba(0,0,0,0.45), transparent)',
              borderRadius: '1rem 0 0 1rem',
              pointerEvents: 'none',
            }}
          />

          {/* Embossed title (The Engineer's Journal) */}
          <div
            style={{
              position: 'absolute',
              left: 'calc(50% + 12px)',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              color: 'rgba(255,255,255,0.05)',
              textShadow: `
                0 1px 0 rgba(255,255,255,0.08),
                0 -1px 0 rgba(0,0,0,0.4)
              `,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          >
            <h1
              className="font-display"
              style={{
                fontSize: '2.25rem',
                fontWeight: 700,
                letterSpacing: '0.02em',
                lineHeight: 1,
                marginBottom: '0.5rem',
              }}
            >
              Engineer's
            </h1>
            <p
              className="font-script"
              style={{
                fontSize: '1.75rem',
                fontWeight: 500,
                opacity: 0.8,
              }}
            >
              Journal
            </p>
          </div>

          {/* Subtle highlight along right edge */}
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: '25%',
              bottom: '25%',
              width: '4px',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.12) 30%, rgba(255,255,255,0.08))',
              borderRadius: '0 0.25rem 0.25rem 0',
              pointerEvents: 'none',
            }}
          />

          {/* Open Journal button */}
          <button
            type="button"
            onClick={handleOpen}
            style={{
              position: 'absolute',
              right: '2.5rem',
              bottom: '2.5rem',
              padding: '0.875rem 1.75rem',
              borderRadius: '999px',
              background: 'linear-gradient(145deg, #1f150f, #2b1b13)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'var(--text-on-leather)',
              fontSize: '0.8125rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'all 0.22s ease',
              boxShadow: '0 6px 18px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08)',
              zIndex: 10,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'linear-gradient(145deg, #2b1b13, #3a271c)';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 10px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(145deg, #1f150f, #2b1b13)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 6px 18px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08)';
            }}
          >
            Open Journal
          </button>
        </div>
      </div>
    </div>
  );
}
