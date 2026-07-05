import { describe, it, expect } from 'vitest';
import { featuresData } from '../features';
import type { Feature } from '@/types';

describe('featuresData', () => {
  it('exports an array with items', () => {
    expect(Array.isArray(featuresData)).toBe(true);
    expect(featuresData.length).toBeGreaterThan(0);
  });

  it('each item has required Feature fields', () => {
    featuresData.forEach((f: Feature) => {
      expect(f).toHaveProperty('title');
      expect(f).toHaveProperty('desc');
      expect(f).toHaveProperty('color');
      expect(typeof f.title).toBe('string');
      expect(f.title.length).toBeGreaterThan(0);
      expect(typeof f.desc).toBe('string');
      expect(f.desc.length).toBeGreaterThan(0);
    });
  });

  it('has exactly 6 features', () => {
    expect(featuresData).toHaveLength(6);
  });

  it('includes expected features', () => {
    const titles = featuresData.map((f: Feature) => f.title);
    expect(titles).toContain('Real-time Player List');
    expect(titles).toContain('Pencarian Canggih');
    expect(titles).toContain('Notifikasi DM Otomatis');
    expect(titles).toContain('Whitelist & Anti-Spam');
    expect(titles).toContain('Session Duration');
    expect(titles).toContain('Stale Cache & Multi-Server');
  });
});
