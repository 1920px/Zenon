
import { describe, expect, it } from 'vitest';
import { inviteUrl, readSiteEnv, requireSiteEnv } from '../src/lib/env';

describe('env', () => {
  it('nama baru diutamakan, nama lama jadi fallback', () => {
    expect(readSiteEnv({ VITE_DISCORD_CLIENT_ID: 'lama', VITE_DISCORD_SUPPORT_INVITE: 'https://discord.gg/lama' }).discordClientId).toBe('lama');
    expect(readSiteEnv({ PUBLIC_DISCORD_CLIENT_ID: 'baru', VITE_DISCORD_CLIENT_ID: 'lama' }).discordClientId).toBe('baru');
  });
  it('build produksi gagal jelas bila env wajib kosong', () => {
    expect(() => requireSiteEnv({}, true)).toThrow(/PUBLIC_DISCORD_CLIENT_ID/);
  });
  it('invite URL satu sumber dengan permissions terkunci', () => {
    const url = new URL(inviteUrl('123'));
    expect(url.searchParams.get('client_id')).toBe('123');
    expect(url.searchParams.get('permissions')).toBe('117760');
    const permissions = Number(url.searchParams.get('permissions'));
    expect(permissions & 0x8).toBe(0); // tanpa Administrator
    expect(permissions & 0x20).toBe(0); // tanpa Manage Guild
  });
});
