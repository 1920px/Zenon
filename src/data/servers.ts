
export interface MonitoredServer {
  /** Nama tampil server FiveM. */
  name: string;
  /** Endpoint CFX (kode join server), misalnya "abc123". */
  endpoint: string;
}

/**
 * Daftar server yang bisa dipantau.
 * Kartu live dan allowlist proxy mengikuti daftar ini.
 */
export const servers: readonly MonitoredServer[] = [];
