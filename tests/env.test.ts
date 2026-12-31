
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
    expect(inviteUrl('123')).toContain('client_id=123');
    expect(inviteUrl('123')).toContain('permissions=68608');
  });
});
