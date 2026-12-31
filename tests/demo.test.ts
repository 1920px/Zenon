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
    expect(css).toContain('header{position:sticky;top:0;z-index:50;background:var(--bg);');
    expect(index).toContain('Invite, lalu Coba Gratis 3 Hari');
    expect(index).toContain('server Discord mana pun yang sudah ada Zenon-5M');
    expect(index).toContain('server Discord ber-Premium aktif');
    expect(footer).toContain('Seluruh hak cipta dilindungi');
    expect(footer).toContain('data-current-year');
  });

  it('indikator langkah bisa diklik lompat fase dan aksesibel', () => {
    for (const n of [1, 2, 3]) {
      expect(demo).toContain(`<button class="demo-step" type="button" data-step="${n}" aria-pressed=`);
    }
    expect(demo).toContain("el.addEventListener('click', () => jump(Number(el.dataset.step)))");
    expect(demo).toContain("el.setAttribute('aria-pressed', String(active))");
    expect(demo).not.toContain('role="img"');
  });
});
