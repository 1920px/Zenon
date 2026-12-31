import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const exists = (path: string) => existsSync(new URL(path, import.meta.url));

describe('favicon dan logo', () => {
  it('favicon radar+pemain dengan emblem FiveM, bukan huruf Z', () => {
    const favicon = read('../public/favicon.svg');
    expect(favicon).toContain('#f97316');
    expect(favicon).not.toContain('>Z</text>');
    for (const file of ['favicon.ico', 'favicon-16.png', 'favicon-32.png', 'apple-touch-icon.png']) {
      expect(exists(`../public/${file}`)).toBe(true);
    }
  });

  it('tautan icon lengkap di layout bersama', () => {
    const base = read('../src/layouts/Base.astro');
    expect(base).toContain('href="/favicon.ico"');
    expect(base).toContain('href="/favicon.svg"');
    expect(base).toContain('href="/favicon-32.png" sizes="32x32"');
    expect(base).toContain('href="/favicon-16.png" sizes="16x16"');
    expect(base).toContain('rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180"');
  });

  it('nav, footer, dan avatar bot memakai mark yang sama', () => {
    expect(read('../src/components/Nav.astro')).toContain('<Logo />');
    expect(read('../src/components/Footer.astro')).toContain('<Logo />');
    expect(read('../src/components/Logo.astro')).toContain('src="/favicon.svg"');
    const demo = read('../src/components/CommandDemo.astro');
    expect(demo.match(/src="\/favicon\.svg"/g)).toHaveLength(2);
    for (const file of ['Nav.astro', 'Footer.astro', 'CommandDemo.astro']) {
      expect(read(`../src/components/${file}`)).not.toContain('>Z<');
    }
  });
});
