/**
 * format.js — tiny formatting helpers
 */

/** Clamp a number between min and max */
export const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

/** Format a mastery/level value (0-100) as a percentage string */
export const pct = (val) => `${clamp(Math.round(val), 0, 100)}%`;

/** Truncate a string with ellipsis */
export const truncate = (str, maxLen = 120) =>
  str.length > maxLen ? `${str.slice(0, maxLen).trimEnd()}…` : str;

/** Pad a number with leading zeros */
export const pad = (n, width = 2) => String(n).padStart(width, '0');

/** Roman numerals for chapter headings (I–XII) */
const ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
export const toRoman = (n) => ROMAN[n - 1] ?? String(n);
