import { describe, it, expect } from 'vitest';
import { serversData } from '../servers';
import type { ServerCard } from '@/types';

describe('serversData', () => {
  it('is an array with 5 items', () => {
    expect(Array.isArray(serversData)).toBe(true);
    expect(serversData).toHaveLength(5);
  });

  it('each server has required string fields', () => {
    serversData.forEach((s: ServerCard) => {
      expect(typeof s.id).toBe('string');
      expect(s.id.length).toBeGreaterThan(0);
      expect(typeof s.name).toBe('string');
      expect(s.name.length).toBeGreaterThan(0);
      expect(typeof s.initials).toBe('string');
      expect(s.initials.length).toBeGreaterThan(0);
      expect(typeof s.cfxEndpoint).toBe('string');
      expect(s.cfxEndpoint.length).toBeGreaterThan(0);
    });
  });

  it('includes all expected servers', () => {
    const names = serversData.map((s) => s.name);
    expect(names).toContain('iMe RP');
    expect(names).toContain('Garuda Prime');
    expect(names).toContain('Indopride');
    expect(names).toContain('Satu Mimpi');
    expect(names).toContain('Cerita Roleplay');
  });
});
