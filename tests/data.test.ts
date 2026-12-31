
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { EsterLizebeth, commands, faqs, features, prices } from '../src/data/site';

describe('fakta produk', () => {
  it('harga terkunci', () => {
    expect(prices.premium.map((p) => [p.amount, p.days])).toEqual([[24999, 30], [64999, 90]]);
    expect(prices.pantauan.map((p) => [p.amount, p.slots, p.days])).toEqual([[9999, 2, 15], [19999, 5, 15]]);
    expect(prices.trialDays).toBe(3);
  });
  it('sembilan perintah Indonesia', () => {
    expect(commands.map((c) => c.name)).toEqual(['/player','/cari','/cari-id','/pantau','/hapus-pantau','/daftar-pantau','/bantuan','/premium','/channel']);
    expect(commands.filter((c) => c.access === 'Tanpa Premium').map((c) => c.name)).toEqual(['/bantuan', '/premium']);
  });
  it('signature terpakai sebagai identitas situs', () => {
    expect(EsterLizebeth.author).toBe('EsterLizebeth');
    expect(EsterLizebeth.siteUrl).toBe('https://zenon.my.id');
  });
  it('teks pengunjung berbahasa baku', () => {
    const teks = [...commands.map((c) => c.desc), ...features.flatMap((f) => [f.title, f.body]), ...faqs.flatMap((f) => [f.q, f.a])].join(' ');
    expect(teks).not.toMatch(/\b(trial|member|pagination|scroll|hangus|menumpuk|mengklaim|terkonfigurasi)\b/i);
    expect(teks).toContain('kamu');
    expect(teks).not.toMatch(/daftar server|belum tercantum|data terkini/i);
  });
  it('label akses perintah jelas', () => {
    expect(commands.find((c) => c.name === '/channel')?.access).toBe('Admin + Premium');
    expect(commands.map((c) => c.access)).not.toContain('Bebas');
  });
  it('ikon fitur memakai nama ikon SVG, bukan simbol', () => {
    expect(features.map((f) => f.icon)).toEqual(['users', 'search', 'hash', 'bell', 'server', 'clock']);
  });

  it('privasi menyebut masa simpan dan penghapusan tanpa angka karangan', () => {
    const privacy = readFileSync(new URL('../src/pages/privacy.astro', import.meta.url), 'utf8');
    expect(privacy).toContain('Penyimpanan dan Keamanan');
    expect(privacy).toContain('selama layanan kamu aktif');
    expect(privacy).toContain('meminta penghapusan data');
    expect(privacy).toContain('server support');
    expect(privacy).not.toMatch(/refund/i);
  });

  it('legal memakai struktur lama dengan fakta sekarang', () => {
    const privacy = readFileSync(new URL('../src/pages/privacy.astro', import.meta.url), 'utf8');
    const terms = readFileSync(new URL('../src/pages/terms.astro', import.meta.url), 'utf8');
    for (const teks of [privacy, terms]) {
      expect(teks).toContain('updated="1 Januari 2027"');
      expect(teks).toContain('OOC (Out of Character)');
      expect(teks).toContain('mixing');
      expect(teks).toContain('otomatis terhapus setelah 1 minggu');
      expect(teks).not.toMatch(/refund|\/5m|whitelist|CFX/i);
    }
    expect(privacy).toContain('Cloudflare Web Analytics');
    expect(privacy).toContain('Cloudflare Pages');
    for (const harga of ['Rp24.999', 'Rp64.999', 'Rp9.999', 'Rp19.999']) {
      expect(terms).toContain(harga);
    }
    expect(terms).toContain('tidak meminta izin Administrator');
    expect(terms).toContain('Tidak ada penagihan otomatis');
  });
});

describe('SEO', () => {
  it('kata kunci FiveM Player Finder ada di title, hero, dan FAQ', () => {
    const index = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
    expect(index).toContain('title="Zenon-5M — FiveM Player Finder untuk Discord"');
    expect(index).toContain('Sebagai FiveM Player Finder di Discord');
    expect(faqs[0].q).toBe('Apa itu FiveM Player Finder?');
  });
  it('URL legal seragam dengan garis miring akhir', () => {
    for (const [file, path] of [['privacy', '/privacy/'], ['terms', '/terms/']] as const) {
      const page = readFileSync(new URL(`../src/pages/${file}.astro`, import.meta.url), 'utf8');
      expect(page).toContain(`path="${path}"`);
    }
    const footer = readFileSync(new URL('../src/components/Footer.astro', import.meta.url), 'utf8');
    expect(footer).toContain('href="/privacy/"');
    expect(footer).toContain('href="/terms/"');
  });
  it('judul embed demo bukan heading', () => {
    const demo = readFileSync(new URL('../src/components/CommandDemo.astro', import.meta.url), 'utf8');
    expect(demo).not.toContain('<h3>');
    expect(demo).toContain('class="result-title"');
  });
});
