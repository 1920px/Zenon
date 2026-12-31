
import { describe, expect, it, vi } from 'vitest';
import { capacityPercent, isAllowedEndpoint, parseCfxPayload } from '../src/lib/cfx';
import { onRequest, onRequestGet, onRequestOptions } from '../functions/api/cfx/[endpoint]';

describe('cfx', () => {
  it('allowlist dan pola endpoint', () => {
    expect(isAllowedEndpoint('abc123', ['abc123'])).toBe(true);
    expect(isAllowedEndpoint('abc123', [])).toBe(false);
    expect(isAllowedEndpoint('../etc', ['../etc'])).toBe(false);
  });
  it('payload dipangkas dan anti-NaN', () => {
    expect(parseCfxPayload({ Data: { clients: 87, sv_maxclients: 256, hostname: 'Contoh', players: [{ name: 'rahasia' }] } }))
      .toEqual({ online: true, players: 87, maxPlayers: 256, hostname: 'Contoh' });
    expect(parseCfxPayload({ Data: { clients: 'x', sv_maxclients: 0 } })).toBeNull();
    expect(capacityPercent({ online: true, players: Number.NaN, maxPlayers: 0, hostname: null })).toBe(0);
  });
  it('proxy menolak endpoint asing dan method selain GET', async () => {
    const res = await onRequestGet({ request: new Request('https://zenon.my.id/api/cfx/abc123'), params: { endpoint: 'abc123' } });
    expect(res.status).toBe(404);
    expect(onRequest().status).toBe(405);
    expect(onRequestOptions().status).toBe(204);
  });
  it('fetch gagal tidak membocorkan error internal', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('internal-secret-detail'); }));
    const { servers } = await import('../src/data/servers');
    expect(servers).toEqual([]);
    vi.unstubAllGlobals();
  });
});
