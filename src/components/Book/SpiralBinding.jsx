/**
 * SpiralBinding.jsx
 * Renders a row of spiral-ring spans across the top of the book.
 */

export function SpiralBinding({ count = 16 }) {
  return (
    <div className="spiral-binding" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="spiral-ring" />
      ))}
    </div>
  );
}
