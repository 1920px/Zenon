
export interface LiveServerData {
  online: boolean;
  players: number;
  maxPlayers: number;
  hostname: string | null;
}

const ENDPOINT_PATTERN = /^[a-z0-9]{5,8}$/;

export function isValidEndpoint(endpoint: unknown): endpoint is string {
  return typeof endpoint === 'string' && ENDPOINT_PATTERN.test(endpoint);
}

export function isAllowedEndpoint(endpoint: unknown, allowlist: readonly string[]): endpoint is string {
  return isValidEndpoint(endpoint) && allowlist.includes(endpoint);
}

function toCount(value: unknown): number | null {
  const n = typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : NaN;
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : null;
}

/** Ambil hanya field yang dipakai UI dari payload CFX; payload aneh menghasilkan null, bukan NaN. */
export function parseCfxPayload(payload: unknown): LiveServerData | null {
  if (!payload || typeof payload !== 'object') return null;
  const data = (payload as { Data?: unknown }).Data;
  if (!data || typeof data !== 'object') return null;
  const record = data as Record<string, unknown>;
  const players = toCount(record.clients);
  const maxPlayers = toCount(record.sv_maxclients);
  if (players === null || maxPlayers === null || maxPlayers === 0) return null;
  const hostname = typeof record.hostname === 'string' ? record.hostname : null;
  return { online: true, players: Math.min(players, maxPlayers), maxPlayers, hostname };
}

export function capacityPercent(data: LiveServerData): number {
  if (!Number.isFinite(data.players) || !Number.isFinite(data.maxPlayers) || data.maxPlayers <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((data.players / data.maxPlayers) * 100)));
}
