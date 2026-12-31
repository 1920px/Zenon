
export interface MonitoredServer {
  /** Nama tampil server FiveM. */
  name: string;
  /** Endpoint CFX (kode join server), misalnya "abc123". */
  endpoint: string;
}

/**
 * Daftar server yang dapat dipantau.
 * Kartu data terkini dan daftar izin proxy mengikuti daftar ini.
 */
export const servers: readonly MonitoredServer[] = [];
