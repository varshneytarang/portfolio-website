/**
 * PremiumPageTurn.jsx
 *
 * Replaces Framer Motion's simple rotation with the same premium multi‑page
 * flip animation used for opening the journal.
 *
 * For every route change (/about → /projects, etc.):
 * 1. Creates virtual "page" elements that flip rapidly (multiple pages)
 * 2. Flips them from the appropriate spine edge (left/right based on direction)
 * 3. Changes route only when flip fully covers viewport (no flash)
 * 4. Removes virtual pages after animation
 *
 * All animations GPU‑accelerated (transform, opacity) at 60 FPS.
 */

import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

const FLIP_PAGE_COUNT = 5; // number of simulated page flips during regular navigation

/**
 * @param {object} props
 * @param {React.ReactNode} props.children — the content to animate
 * @param {number} props.direction — +1 = forward (right-to-left), -1 = backward (left-to-right)
 * @param {string} props.locationKey — unique key for the route
 */
export function PremiumPageTurn({ children, direction, locationKey }) {
  const location         = useLocation();
  const containerRef     = useRef(null);
  const contentRef       = useRef(null);
  const pageFlipsRef     = useRef([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [displayContent, setDisplayContent] = useState(true);
  const reduced          = useReducedMotion();

  // Track previous location to know when to animate
  const prevLocationRef = useRef(location.pathname);

  useEffect(() => {
    // Skip animation on first render or if reduced motion
    if (prevLocationRef.current === location.pathname || reduced) {
      prevLocationRef.current = location.pathname;
      return;
    }

    const animatePageTurn = () => {
      setIsAnimating(true);
      setDisplayContent(false); // hide current content immediately

      // Create virtual page flip elements
      const flips = [];
      for (let i = 0; i < FLIP_PAGE_COUNT; i++) {
        const page = document.createElement('div');
        page.className = 'page-flip-navigation';
        page.style.cssText = `
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border-radius: 2rem;
          background: #fef8ed;
          border: 1px solid #d8cab1;
          transform-origin: ${direction > 0 ? 'left' : 'right'} center;
          transform-style: preserve-3d;
          backface-visibility: hidden;
          will-change: transform, opacity;
          pointer-events: none;
          z-index: 9999;
          opacity: 0;
          box-shadow:
            inset 0 0 12px rgba(0,0,0,0.1),
            inset ${direction > 0 ? '1px 0 0' : '-1px 0 0'} rgba(255,255,255,0.6),
            ${direction > 0 ? '-6px' : '6px'} 0 18px rgba(0,0,0,0.25);
        `;
        containerRef.current?.appendChild(page);
        flips.push(page);
      }
      pageFlipsRef.current = flips;

      // GSAP Timeline
      const tl = gsap.timeline({
        defaults: { ease: 'power3.inOut' },
        onComplete: () => {
          // Clean up virtual pages
          flips.forEach((page) => page.remove());
          pageFlipsRef.current = [];
          setDisplayContent(true); // show new content
          setIsAnimating(false);
        },
      });

      // Flip multiple pages with slight variations
      flips.forEach((page, i) => {
        const delay = i * 0.08; // measured succession between paper layers
        const duration = 0.36 + Math.random() * 0.07;
        const flipAngle = direction > 0 ? -140 + Math.random() * 12 : 140 - Math.random() * 12;

        // Page appears, flips, disappears
        tl
          .set(page, { opacity: 0.85 }, delay)
          .fromTo(page,
            {
              rotateY: 0,
              scaleX: 1,
              x: 0,
            },
            {
              rotateY: flipAngle,
              scaleX: 0.94,
              x: direction > 0 ? -6 : 6,
              duration,
              ease: 'power2.out',
            },
            delay
          )
          .to(page,
            {
              opacity: 0,
              duration: 0.08,
              ease: 'power1.in',
            },
            delay + duration * 0.7
          );
      });

      // Show new content halfway through (when flip covers viewport)
      tl.add(() => setDisplayContent(true), FLIP_PAGE_COUNT * 0.08 * 0.6);
    };

    animatePageTurn();
    prevLocationRef.current = location.pathname;
  }, [location.pathname, direction, reduced]);

  // If reduced motion, fall back to simple opacity
  if (reduced) {
    return (
      <div ref={contentRef} style={{ opacity: displayContent ? 1 : 0, transition: 'opacity 0.2s ease' }}>
        {children}
      </div>
    );
  }

  return (
    <>
      {/* Container for virtual pages */}
      <div
        ref={containerRef}
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          zIndex: 9998,
        }}
      />

      {/* Actual content */}
      <div
        ref={contentRef}
        style={{
          opacity: displayContent ? 1 : 0,
          transition: 'opacity 0.1s ease',
          pointerEvents: isAnimating ? 'none' : 'all',
          position: 'relative',
          zIndex: 1,
          height:'100%'
        }}
      >
        {children}
      </div>
    </>
  );
}
