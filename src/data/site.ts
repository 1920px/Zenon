
export const EsterLizebeth = {
  author: 'EsterLizebeth',
  siteName: 'Zenon-5M',
  siteUrl: 'https://zenon.my.id',
} as const;

export const DISCORD_PERMISSIONS = '117760';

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
  { name: '/player', desc: 'Lihat daftar pemain yang online di server FiveM, disajikan bertahap per halaman.', access: 'Premium' },
  { name: '/cari', desc: 'Temukan pemain berdasarkan nama.', access: 'Premium' },
  { name: '/cari-id', desc: 'Temukan pemain berdasarkan Slot ID.', access: 'Premium' },
  { name: '/pantau', desc: 'Pantau pemain dan terima notifikasi DM ketika pemain online atau offline.', access: 'Pantauan' },
  { name: '/hapus-pantau', desc: 'Berhenti memantau pemain.', access: 'Pantauan' },
  { name: '/daftar-pantau', desc: 'Lihat daftar pemain yang sedang kamu pantau.', access: 'Pantauan' },
  { name: '/bantuan', desc: 'Lihat panduan dan daftar perintah Zenon-5M.', access: 'Tanpa Premium' },
  { name: '/premium', desc: 'Lihat status layanan, aktifkan uji coba, serta beli Premium atau Pantauan.', access: 'Tanpa Premium' },
  { name: '/channel', desc: 'Tetapkan channel ini sebagai channel Zenon-5M. Khusus admin server Discord dengan Premium aktif.', access: 'Admin + Premium' },
] as const;

export const features = [
  { icon: 'users', title: 'Daftar pemain per server', body: '/player menampilkan daftar pemain yang online di server FiveM, disajikan bertahap per halaman supaya daftar panjang tetap enak dibaca.' },
  { icon: 'search', title: 'Cari berdasarkan nama', body: '/cari menemukan pemain dari namanya, jadi kamu langsung tahu dia online atau tidak tanpa menggulir seluruh daftar.' },
  { icon: 'hash', title: 'Cari berdasarkan Slot ID', body: '/cari-id menemukan pemain berdasarkan Slot ID. Fitur ini berguna bagi admin yang sedang menangani laporan.' },
  { icon: 'bell', title: 'Notifikasi Pantauan lewat DM', body: 'Kamu akan menerima notifikasi DM saat pemain yang kamu pantau online atau offline. Pantauan adalah layanan terpisah untuk setiap pengguna.' },
  { icon: 'server', title: 'Server FiveM Indonesia', body: 'Zenon-5M memantau server FiveM Indonesia yang didukung. Tanyakan server kamu di server support sebelum berlangganan.' },
  { icon: 'clock', title: 'Pengingat masa aktif', body: 'Pengingat H-3 dan H-1 sebelum Premium atau Pantauan berakhir, plus status bot Online/Offline yang jelas.' },
] as const;

export const faqs = [
  { q: 'Apa itu FiveM Player Finder?', a: 'FiveM Player Finder adalah sebutan komunitas untuk alat pencari pemain FiveM. Zenon-5M menjalankan peran itu langsung di Discord: /player menampilkan daftar pemain yang online, /cari dan /cari-id menemukan pemain dari nama atau Slot ID, dan Pantauan memberi notifikasi DM saat pemain yang kamu pantau online atau offline.' },
  { q: 'Bagaimana uji coba gratis selama 3 hari bekerja?', a: 'Admin server Discord membuka /premium, kemudian mengaktifkan uji coba. Uji coba berlaku selama 3 hari dan hanya tersedia satu kali untuk server Discord yang belum pernah menggunakan Premium. Seluruh fitur Premium dapat digunakan, kecuali Pantauan. Tidak ada penagihan otomatis setelah masa uji coba berakhir.' },
  { q: 'Apa perbedaan Premium dan Pantauan?', a: 'Premium berlaku untuk satu server Discord: semua anggota bisa cek pemain online di channel yang ditentukan admin. Pantauan berlaku untuk kamu sendiri: kamu bisa memantau pemain tertentu di berbagai server yang didukung dan menerima notifikasi DM saat dia online atau offline.' },
  { q: 'Bagaimana cara melakukan pembayaran?', a: 'Pembayaran dilakukan di Discord melalui /premium dengan QRIS melalui Fansku. Jumlah yang harus dibayar ditampilkan secara tepat pada kode QR sebelum pembayaran dilakukan, dan biaya pembayaran ditanggung pembeli.' },
  { q: 'Apabila layanan diperpanjang sebelum masa aktif berakhir, apakah sisa masa akan hilang?', a: 'Tidak. Masa aktif bertambah dari tanggal berakhir saat ini, sehingga sisa masa yang masih tersedia tidak hilang. Ketentuan ini berlaku untuk Premium dan Pantauan.' },
  { q: 'Apa yang terjadi apabila masa aktif berakhir?', a: 'Fitur akan terkunci kembali hingga layanan diperpanjang. Tidak ada penagihan otomatis; kamu dapat menentukan sendiri waktu pembelian berikutnya melalui /premium.' },
  { q: 'Apakah server FiveM saya didukung?', a: 'Tanyakan dukungan untuk server kamu melalui server support sebelum berlangganan. Sebutkan nama server FiveM yang ingin kamu pantau agar kami dapat memeriksanya.' },
  { q: 'Apakah layanan ini termasuk mixing?', a: 'Zenon-5M menampilkan data pemain yang tersedia untuk publik dari server FiveM. Gunakan informasi tersebut sesuai dengan aturan server masing-masing. Kami tidak menjanjikan hal di luar ketentuan tersebut.' },
] as const;
