import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const css = read('../src/styles/global.css');
const icon = read('../src/components/Icon.astro');
const faq = read('../src/components/FaqItem.astro');
const demo = read('../src/components/CommandDemo.astro');
const index = read('../src/pages/index.astro');
const legal = read('../src/layouts/Legal.astro');

describe('ikon center', () => {
  it('ikon murni memakai SVG bersama, bukan glyph teks', () => {
    for (const name of ['plus', 'arrow-right', 'arrow-left', 'check']) {
      expect(icon).toContain(name.includes('-') ? `'${name}':` : `${name}:`);
    }
    expect(faq).toContain('<Icon name="plus" />');
    expect(css).not.toContain('content:"+"');
    expect(demo).toContain('<Icon name="hash" />');
    expect(demo).toContain('<Icon name="plus" />');
    expect(index).toContain('<Icon name="arrow-right" />');
    expect(index).toContain('<Icon name="check" />');
    expect(legal).toContain('<Icon name="arrow-left" />');
  });

  it('SVG block dan wadah ikon center dua sumbu', () => {
    expect(css).toContain('svg{display:block;flex:none}');
    expect(css).toContain('.faq-icon{');
    expect(css).toContain('display:grid;place-items:center');
    expect(css).toContain('.glyph{display:block;line-height:1;transform:translateY(.045em)}');
  });
});
