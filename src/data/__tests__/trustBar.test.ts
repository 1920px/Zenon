import { describe, it, expect } from 'vitest';
import { trustBarServers } from '../trustBar';
import type { TrustBarServer } from '@/types';

describe('trustBarServers', () => {
  it('is an array with 5 items', () => {
    expect(Array.isArray(trustBarServers)).toBe(true);
    expect(trustBarServers).toHaveLength(5);
  });

  it('each item has a name', () => {
    trustBarServers.forEach((s: TrustBarServer) => {
      expect(s.name.length).toBeGreaterThan(0);
    });
  });
});
