import { describe, it, expect } from 'vitest';
import { commandsAll, commandsWhitelist, commandsOwner } from '../commands';
import type { Command } from '@/types';

describe('commands', () => {
  describe('commandsAll', () => {
    it('is an array with 5 items', () => {
      expect(Array.isArray(commandsAll)).toBe(true);
      expect(commandsAll).toHaveLength(5);
    });

    it('each item has tag ALL', () => {
      commandsAll.forEach((c: Command) => {
        expect(c.tag).toBe('ALL');
        expect(c.cmd.length).toBeGreaterThan(0);
        expect(c.desc.length).toBeGreaterThan(0);
      });
    });
  });

  describe('commandsWhitelist', () => {
    it('is an array with 3 items', () => {
      expect(Array.isArray(commandsWhitelist)).toBe(true);
      expect(commandsWhitelist).toHaveLength(3);
    });

    it('each item has tag WHITELIST', () => {
      commandsWhitelist.forEach((c: Command) => {
        expect(c.tag).toBe('WHITELIST');
      });
    });
  });

  describe('commandsOwner', () => {
    it('is an array with 2 items', () => {
      expect(Array.isArray(commandsOwner)).toBe(true);
      expect(commandsOwner).toHaveLength(2);
    });

    it('each item has tag OWNER', () => {
      commandsOwner.forEach((c: Command) => {
        expect(c.tag).toBe('OWNER');
      });
    });
  });
});
