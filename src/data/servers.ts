
export interface MonitoredServer {
  /** Nama tampil server FiveM. */
  name: string;
  /** Endpoint CFX (kode join server), misalnya "abc123". */
  endpoint: string;
}

/**
 * Daftar server final menunggu diberikan pemilik.
 * Sengaja kosong: daftar lama sudah basi dan tidak boleh dipakai.
 * Isi array ini saja; kartu live dan allowlist proxy mengikuti daftar ini.
 */
export const servers: readonly MonitoredServer[] = [];
