
export const EsterLizebeth = {
  author: 'EsterLizebeth',
  siteName: 'Zenon-5M',
  siteUrl: 'https://zenon.my.id',
  legalUpdated: '31 Desember 2026',
} as const;

export const DISCORD_PERMISSIONS = '68608';

export const prices = {
  premium: [
    { amount: 24999, label: 'Rp24.999', days: 30 },
    { amount: 64999, label: 'Rp64.999', days: 90, saveLabel: 'Hemat ±13%' },
  ],
  pantauan: [
    { amount: 9999, label: 'Rp9.999', slots: 2, days: 15 },
    { amount: 19999, label: 'Rp19.999', slots: 5, days: 15 },
  ],
  trialDays: 3,
} as const;

export const commands = [
  { name: '/player', desc: 'Lihat pemain yang sedang online di server FiveM, dengan pagination.', access: 'Premium' },
  { name: '/cari', desc: 'Cari pemain berdasarkan nama.', access: 'Premium' },
  { name: '/cari-id', desc: 'Cari pemain berdasarkan Slot ID.', access: 'Premium' },
  { name: '/pantau', desc: 'Mulai memantau pemain, dapat notifikasi DM online/offline.', access: 'Pantauan' },
  { name: '/hapus-pantau', desc: 'Berhenti memantau pemain.', access: 'Pantauan' },
  { name: '/daftar-pantau', desc: 'Lihat daftar pemain yang sedang kamu pantau.', access: 'Pantauan' },
  { name: '/bantuan', desc: 'Lihat panduan dan daftar perintah Zenon-5M.', access: 'Bebas' },
  { name: '/premium', desc: 'Lihat status, klaim trial, dan beli Premium atau Pantauan.', access: 'Bebas' },
  { name: '/channel', desc: 'Tetapkan channel ini sebagai channel Zenon-5M. Khusus admin server Discord ber-Premium.', access: 'Admin' },
] as const;

export const features = [
  { icon: '◉', title: 'Pemain online per server', body: '/player menampilkan daftar pemain yang sedang online di server FiveM, lengkap dengan pagination buat daftar yang panjang.' },
  { icon: '⌕', title: 'Cari nama pemain', body: '/cari mencari pemain dari namanya, jadi kamu tahu dia sedang online atau tidak tanpa scroll daftar penuh.' },
  { icon: '#', title: 'Cari Slot ID', body: '/cari-id mencari pemain dari Slot ID-nya. Cocok buat admin yang lagi menangani laporan.' },
  { icon: '✉', title: 'Pantauan lewat DM', body: 'Pemain yang kamu /pantau memicu notifikasi DM saat dia online dan offline. Produk terpisah per pengguna.' },
  { icon: '▦', title: 'Banyak server Indonesia', body: 'Zenon-5M memantau banyak server FiveM Indonesia. Daftar server yang bisa dipantau ada di bawah.' },
  { icon: '◷', title: 'Pengingat masa aktif', body: 'Pengingat H-3 dan H-1 sebelum Premium atau Pantauan berakhir, plus status bot Online/Offline yang jelas.' },
] as const;

export const faqs = [
  { q: 'Trial 3 hari itu bagaimana?', a: 'Admin server Discord membuka /premium lalu mengklaim trial. Trial berlaku 3 hari, sekali selamanya untuk server Discord yang belum pernah Premium, dengan fitur full Premium kecuali Pantauan. Tidak ada tagihan otomatis setelahnya.' },
  { q: 'Apa beda Premium dan Pantauan?', a: 'Premium melekat pada satu server Discord: semua member bisa cek pemain online di channel yang ditentukan admin. Pantauan melekat pada kamu sendiri: kamu memantau pemain tertentu dan menerima notifikasi DM saat dia online atau offline, lintas server yang didukung.' },
  { q: 'Bayarnya bagaimana?', a: 'Di dalam Discord lewat /premium, membayar QRIS via Fansku. Total persis yang dibayar tampil di QR sebelum kamu membayar, dan biaya pembayaran ditanggung pembeli.' },
  { q: 'Kalau perpanjang sebelum masa habis, sisa masanya hangus?', a: 'Tidak. Perpanjangan menumpuk: masa aktif baru ditambahkan dari tanggal berakhir yang sekarang, jadi sisa masa tidak hangus. Ini berlaku untuk Premium dan Pantauan.' },
  { q: 'Kalau masa aktif habis, apa yang terjadi?', a: 'Fitur kembali terkunci sampai diperpanjang. Tidak ada tagihan otomatis; kamu yang memutuskan kapan membeli lagi lewat /premium.' },
  { q: 'Server FiveM saya belum ada di daftar, bagaimana?', a: 'Minta ditambahkan lewat support server kami dengan tombol “Minta Servermu Ditambahkan” di bagian Server. Setelah masuk daftar pantauan, servermu bisa dicek dengan /player dan dipantau dengan /pantau.' },
  { q: 'Ini mixing atau bukan?', a: 'Zenon-5M menampilkan data pemain yang memang publik dari server FiveM. Gunakan informasinya sesuai aturan server masing-masing; kami tidak menjanjikan hal di luar itu.' },
] as const;
