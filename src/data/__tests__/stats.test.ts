import { describe, it, expect } from 'vitest';
import { statsData } from '../stats';
import type { StatItem } from '@/types';

describe('statsData', () => {
  it('is an array with 4 items', () => {
    expect(Array.isArray(statsData)).toBe(true);
    expect(statsData).toHaveLength(4);
  });

  it('each stat has value, label, and color', () => {
    statsData.forEach((s: StatItem) => {
      expect(s.value.length).toBeGreaterThan(0);
      expect(s.label.length).toBeGreaterThan(0);
      expect(s.color.length).toBeGreaterThan(0);
    });
  });
});
