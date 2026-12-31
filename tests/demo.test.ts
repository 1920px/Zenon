import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const demo = readFileSync(new URL('../src/components/CommandDemo.astro', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const index = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
const footer = readFileSync(new URL('../src/components/Footer.astro', import.meta.url), 'utf8');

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
    expect(demo).toContain('>Kamu</span>');
    expect(demo).not.toContain('>kamu</span>');
  });

  it('nav pekat, CTA uji coba jelas, dan Pantauan faktual', () => {
    expect(css).toContain('background:rgba(5,13,24,.97)');
    expect(index).toContain('Invite, lalu Coba Gratis 3 Hari');
    expect(index).toContain('server Discord mana pun yang sudah ada Zenon-5M');
    expect(index).toContain('server Discord ber-Premium aktif');
    expect(footer).toContain('Seluruh hak cipta dilindungi');
  });
});
