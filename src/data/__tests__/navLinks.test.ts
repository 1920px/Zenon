import { describe, it, expect } from 'vitest';
import { navLinks } from '../navLinks';
import type { NavLink } from '@/types';

describe('navLinks', () => {
  it('is an array with 4 items', () => {
    expect(Array.isArray(navLinks)).toBe(true);
    expect(navLinks).toHaveLength(4);
  });

  it('each link has non-empty href and label', () => {
    navLinks.forEach((l: NavLink) => {
      expect(l.href.length).toBeGreaterThan(0);
      expect(l.label.length).toBeGreaterThan(0);
    });
  });
});
