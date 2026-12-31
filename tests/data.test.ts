
import { describe, expect, it } from 'vitest';
import { EsterLizebeth, commands, faqs, features, prices } from '../src/data/site';
import { servers } from '../src/data/servers';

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
  });
  it('label akses perintah jelas', () => {
    expect(commands.find((c) => c.name === '/channel')?.access).toBe('Admin + Premium');
    expect(commands.map((c) => c.access)).not.toContain('Bebas');
  });
  it('ikon fitur memakai nama ikon SVG, bukan simbol', () => {
    expect(features.map((f) => f.icon)).toEqual(['users', 'search', 'hash', 'bell', 'server', 'clock']);
  });
  it('daftar server berbentuk array', () => {
    expect(servers).toEqual([]);
  });
});
