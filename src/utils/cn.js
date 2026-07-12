/**
 * cn.js — lightweight className joiner (no dependency on clsx/tailwind-merge).
 * Filters out falsy values and joins with a space.
 *
 * Usage:
 *   cn('base', isActive && 'active', variant === 'dark' && 'dark')
 *   // => 'base active dark'
 */

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
