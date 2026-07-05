import type { Command } from '@/types';

export const commandsAll: Command[] = [
  { cmd: '/5m help', desc: 'Lihat info bot, daftar server tersedia, dan daftar semua command', tag: 'ALL' },
  { cmd: '/5m status [server]', desc: 'Cek info server: jumlah pemain, kapasitas, host, dan status', tag: 'ALL' },
  { cmd: '/5m players [server]', desc: 'Daftar pemain online dengan pagination (20/halaman) & button', tag: 'ALL' },
  { cmd: '/5m search <nama> [server]', desc: 'Cari pemain berdasarkan nama via modal interaktif', tag: 'ALL' },
  { cmd: '/5m searchid <id> [server]', desc: 'Cari pemain berdasarkan nomor ID / slot server', tag: 'ALL' },
];

export const commandsWhitelist: Command[] = [
  { cmd: '/5m watch <nama> [server]', desc: 'Pantau pemain & kirim DM test + notifikasi online/offline', tag: 'WHITELIST' },
  { cmd: '/5m unwatch <nama>', desc: 'Hapus pantauan pemain dari semua server', tag: 'WHITELIST' },
  { cmd: '/5m watchlist', desc: 'Lihat daftar pemain yang sedang dipantau di semua server', tag: 'WHITELIST' },
];

export const commandsOwner: Command[] = [
  { cmd: '/5m stats', desc: 'Statistik sistem bot, penggunaan memori, cache, dan latency', tag: 'OWNER' },
  { cmd: '/5m whitelist [add/remove]', desc: 'Tambah atau hapus user dari sistem whitelist bot', tag: 'OWNER' },
];

export const commandsTabLabels = [
  { key: 'all' as const, label: 'Public', className: 'bg-violet-600 text-white' },
  { key: 'whitelist' as const, label: 'Whitelist', className: 'bg-amber-500 text-black' },
  { key: 'owner' as const, label: 'Owner', className: 'bg-red-500 text-white' },
];
