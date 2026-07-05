import { describe, it, expect } from 'vitest';
import { serversData } from '../servers';
import type { ServerCard } from '@/types';

describe('serversData', () => {
  it('is an array with items', () => {
    expect(Array.isArray(serversData)).toBe(true);
    expect(serversData.length).toBeGreaterThan(0);
  });

  it('each server has required numeric fields', () => {
    serversData.forEach((s: ServerCard) => {
      expect(typeof s.players).toBe('number');
      expect(typeof s.maxPlayers).toBe('number');
      expect(typeof s.watching).toBe('number');
      expect(typeof s.capacityPercent).toBe('number');
      expect(s.players).toBeLessThanOrEqual(s.maxPlayers);
    });
  });
});
