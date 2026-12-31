import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const demo = readFileSync(new URL('../src/components/CommandDemo.astro', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');

describe('demo command', () => {
  it('memakai nama generik, bukan nama orang', () => {
    expect(demo).toContain('User 1');
    expect(demo).toContain('User 2');
    expect(demo).toContain('Pemain 1');
    expect(demo).toContain('Pemain 4');
    expect(demo).not.toMatch(/Raka|Nadia|Bimo|Sari/);
  });

  it('tidak memakai skeleton atau placeholder bertumpuk', () => {
    expect(demo).not.toContain('skeleton');
    expect(demo).not.toContain('ghost');
    expect(css).not.toContain('.skeleton');
    expect(css).not.toContain('.dm-ghost');
    expect(demo).toContain('slot-empty');
  });
});
