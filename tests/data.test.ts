
import { describe, expect, it } from 'vitest';
import { EsterLizebeth, commands, prices } from '../src/data/site';
import { servers } from '../src/data/servers';

describe('fakta produk', () => {
  it('harga terkunci', () => {
    expect(prices.premium.map((p) => [p.amount, p.days])).toEqual([[24999, 30], [64999, 90]]);
    expect(prices.pantauan.map((p) => [p.amount, p.slots, p.days])).toEqual([[9999, 2, 15], [19999, 5, 15]]);
    expect(prices.trialDays).toBe(3);
  });
  it('sembilan perintah Indonesia', () => {
    expect(commands.map((c) => c.name)).toEqual(['/player','/cari','/cari-id','/pantau','/hapus-pantau','/daftar-pantau','/bantuan','/premium','/channel']);
    expect(commands.filter((c) => c.access === 'Bebas').map((c) => c.name)).toEqual(['/bantuan', '/premium']);
  });
  it('signature terpakai sebagai identitas situs', () => {
    expect(EsterLizebeth.author).toBe('EsterLizebeth');
    expect(EsterLizebeth.siteUrl).toBe('https://zenon.my.id');
  });
  it('daftar server belum diisi data basi', () => {
    expect(servers).toEqual([]);
  });
});
