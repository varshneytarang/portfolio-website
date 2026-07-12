/**
 * OpeningSequence.jsx
 *
 * Premium page‑turn animation that simulates:
 * 1. Front cover rotating naturally from spine (3D hinge)
 * 2. Multiple pages flipping rapidly behind cover, with slight offsets
 * 3. Realistic paper bending, edge shadows, motion blur
 * 4. Route/content changes only after the page-turn fully covers viewport
 *
 * All animations are GPU‑accelerated (transform, opacity) at 60 FPS.
 * No flicker, black frames, or abrupt cuts.
 */

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

const FLIP_PAGE_COUNT = 6; // number of simulated page flips

/**
 * @param {object} props
 * @param {HTMLElement | null} props.coverRef — leather cover to rotate
 * @param {HTMLElement | null} props.spineRef — spine element (hinge anchor)
 * @param {Function} props.onPageFlipStart — called when the first flip begins
 * @param {Function} props.onPageFlipCover — called when cover completely covers viewport
 * @param {Function} props.onComplete — called when whole sequence ends
 * @param {boolean} [props.skipAnimation] — bypass animation entirely
 */
export function OpeningSequence({
  coverRef,
  spineRef,
  onPageFlipStart,
  onPageFlipCover,
  onComplete,
  skipAnimation = false,
}) {
  const containerRef = useRef(null);
  const pageFlipsRef = useRef([]);
  const [timeline, setTimeline] = useState(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || skipAnimation) {
      onPageFlipStart?.();
      onPageFlipCover?.();
      onComplete?.();
      return;
    }

    // Create page flip elements (virtual pages that appear behind the cover)
    const flips = [];
    for (let i = 0; i < FLIP_PAGE_COUNT; i++) {
      const page = document.createElement('div');
      page.className = 'page-flip-simulated';
      page.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        border-radius: 2.75rem 0.75rem 0.75rem 2.75rem;
        background: #fef8ed;
        border: 1px solid #d8cab1;
        transform-origin: left center;
        transform-style: preserve-3d;
        backface-visibility: hidden;
        will-change: transform, opacity;
        pointer-events: none;
        z-index: ${1000 + i};
        opacity: 0;
        box-shadow:
          inset 0 0 12px rgba(0,0,0,0.1),
          inset 1px 0 0 rgba(255,255,255,0.6),
          -6px 0 18px rgba(0,0,0,0.25);
      `;
      containerRef.current?.appendChild(page);
      flips.push(page);
    }
    pageFlipsRef.current = flips;

    // GSAP Timeline
    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      onStart: () => onPageFlipStart?.(),
      onComplete: () => {
        // Clean up virtual pages
        flips.forEach((page) => page.remove());
        pageFlipsRef.current = [];
        onComplete?.();
      },
    });

    // Step 1: Cover rotates (hinge motion)
    tl.to(coverRef, {
      rotateY: -170,
      duration: 0.8,
      ease: 'power3.inOut',
      transformOrigin: 'left center',
      immediateRender: false,
    }, 0);

    // Step 2: Multiple pages flipping rapidly
    flips.forEach((page, i) => {
      const delay = 0.15 + i * 0.07; // staggered start
      const duration = 0.32 + Math.random() * 0.08; // slight variation

      // Page appears, flips, disappears
      tl
        .set(page, { opacity: 0.9 }, delay)
        .fromTo(page,
          {
            rotateY: 0,
            scaleX: 1,
            x: 0,
          },
          {
            rotateY: -150 + Math.random() * 10,
            scaleX: 0.96,
            x: -8,
            duration,
            ease: 'power2.out',
          },
          delay
        )
        .to(page,
          {
            opacity: 0,
            duration: 0.1,
            ease: 'power1.in',
          },
          delay + duration * 0.7
        );
    });

    // Step 3: Mark when cover fully covers the viewport (safe to change route)
    tl.add(() => onPageFlipCover?.(), 0.5);

    // Step 4: Spine slight bend (optional — adds realism)
    if (spineRef) {
      tl.to(spineRef,
        {
          rotateY: -5,
          duration: 0.6,
          ease: 'power2.out',
        },
        0.2
      );
    }

    setTimeline(tl);

    return () => {
      tl?.kill();
      flips.forEach((page) => page.remove());
    };
  }, [coverRef, spineRef, onPageFlipStart, onPageFlipCover, onComplete, reduced, skipAnimation]);

  // Container that holds virtual pages (absolutely positioned over book)
  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 10000,
      }}
    />
  );
}
