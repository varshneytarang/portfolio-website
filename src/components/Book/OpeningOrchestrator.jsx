/**
 * OpeningOrchestrator.jsx
 *
 * Orchestrates the premium opening sequence:
 * 1. Renders the closed book (thick, realistic)
 * 2. Starts the GSAP page‑turn animation when user clicks
 * 3. Changes route only when the page‑turn fully covers the viewport
 * 4. Shows the open journal seamlessly (no flash/flicker)
 *
 * This component wraps both the cover and the opening animation,
 * ensuring the route change happens behind the visual transition.
 */

import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { ClosedBook } from './ClosedBook.jsx';
import { OpeningSequence } from './OpeningSequence.jsx';

export function OpeningOrchestrator() {
  const navigate          = useNavigate();
  const reduced           = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);
  const [shouldNavigate, setShouldNavigate] = useState(false);
  const coverRef          = useRef(null);
  const spineRef          = useRef(null);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);

    // If reduced motion, skip straight to route change
    if (reduced) {
      navigate('/about');
      return;
    }
  };

  const handlePageFlipStart = () => {
    // Animation has started — cover is rotating
  };

  const handlePageFlipCover = () => {
    // Cover now fully covers viewport — safe to change route behind it
    setShouldNavigate(true);
  };

  const handleOpeningComplete = () => {
    // Animation fully done — navigate if we haven't already
    if (shouldNavigate) {
      navigate('/about');
    }
    // Cleanup state in case user goes back
    setTimeout(() => {
      setIsOpening(false);
      setShouldNavigate(false);
    }, 100);
  };

  // If reduced motion, just render a simple button
  if (reduced) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center' }}>
        <button
          type="button"
          onClick={() => navigate('/about')}
          style={{
            padding: '1rem 2rem',
            fontSize: '1rem',
            borderRadius: '0.5rem',
            background: '#333',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Open Journal (Reduced Motion)
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Closed book (visible when not opening) */}
      <div
        style={{
          opacity: isOpening ? 0 : 1,
          transition: 'opacity 0.3s ease',
          pointerEvents: isOpening ? 'none' : 'all',
        }}
      >
        <ClosedBook
          onOpenClick={handleOpenClick}
          // Refs passed down for animation targeting
          coverRef={coverRef}
          spineRef={spineRef}
        />
      </div>

      {/* Opening animation overlay */}
      {isOpening && (
        <OpeningSequence
          coverRef={coverRef.current}
          spineRef={spineRef.current}
          onPageFlipStart={handlePageFlipStart}
          onPageFlipCover={handlePageFlipCover}
          onComplete={handleOpeningComplete}
          skipAnimation={reduced}
        />
      )}
    </>
  );
}
