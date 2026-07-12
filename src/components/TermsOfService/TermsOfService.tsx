import { LegalPage } from '@/components/LegalPage';

export function TermsOfService() {
  return (
    <LegalPage title="Terms of Service" lastUpdated="6 Juli 2026">
      <section>
        <h2 className="text-xl font-semibold text-white mb-3">1. Penerimaan Ketentuan</h2>
        <p>
          Dengan mengundang dan menggunakan Zenon 5M ("Bot") di server Discord kamu, kamu
          dianggap telah membaca, memahami, dan menyetujui seluruh ketentuan yang tercantum di
          halaman ini.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">2. Deskripsi Layanan</h2>
        <p>
          Zenon 5M adalah bot Discord{' '}
          <span className="text-white font-medium">gratis</span> yang menyediakan fitur
          pemantauan pemain (player monitoring) untuk server FiveM, meliputi daftar pemain
          real-time, pencarian pemain, notifikasi DM online/offline, session duration, dan
          dukungan multi-server. Seluruh data yang disajikan oleh Bot bersifat{' '}
          <span className="text-white font-medium">Out of Character (OOC)</span>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">3. Sumber Data &amp; Akurasi</h2>
        <p>
          Data status server FiveM (jumlah pemain, kapasitas, status online/offline) diambil dari{' '}
          <span className="text-white font-medium">CFX API resmi</span> milik Cfx.re / FiveM yang
          bersifat publik dan disediakan secara gratis. Kami tidak mengontrol infrastruktur CFX
          API dan tidak dapat menjamin data yang ditampilkan selalu 100% akurat atau real-time,
          terentu jika terjadi gangguan pada layanan CFX itu sendiri.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">4. Larangan Mixing (IC/OOC)</h2>
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 mb-4">
          <p className="text-amber-300 font-medium text-sm mb-2">
            ⚠️ Ketentuan ini sangat penting untuk pengguna di server Roleplay
          </p>
          <p className="text-sm">
            Seluruh informasi yang diberikan oleh Bot — termasuk nama pemain yang sedang
            online/offline, durasi sesi, dan daftar watchlist — adalah data{' '}
            <span className="text-white font-medium">OOC (Out of Character)</span>. Menggunakan
            data OOC ini untuk kepentingan{' '}
            <span className="text-white font-medium">IC (In-Character)</span> di dalam game
            dianggap sebagai <span className="text-white font-medium">Mixing</span> dan
            melanggar peraturan di hampir semua server Roleplay FiveM.
        </p>
      </div>
      <p className="mb-3">Contoh pelanggaran mixing yang dilarang:</p>
      <ul className="list-disc list-inside space-y-2">
        <li>
          Mengetahui seseorang sedang online dari Bot, lalu mendatangi atau berinteraksi dengan
          pemain tersebut di dalam game tanpa alasan IC yang sah.
        </li>
        <li>
          Menggunakan data watchlist atau notifikasi DM untuk memantau pergerakan pemain
          lain di dalam roleplay (misalnya: mengetahui kapan seseorang login untuk
          menyergap, menghindari, atau menguntit secara IC).
        </li>
        <li>
          Memberitahu pemain lain secara IC bahwa kamu tahu mereka sedang online/offline
          atau telah bermain selama X jam, padahal informasi tersebut berasal dari Bot.
        </li>
        <li>
          Menggunakan daftar pemain online untuk menentukan lokasi, memilih target, atau
          membuat keputusan roleplay berdasarkan data OOC.
        </li>
      </ul>
      <p className="mt-4">
        <span className="text-white font-medium">Tanggung jawab sepenuhnya ada pada pengguna</span>{' '}
        untuk memastikan penggunaan Bot tidak melanggar peraturan mixing di server Roleplay
        tempat mereka bermain. Kami tidak bertanggung jawab atas sanksi yang dikenakan oleh
        server Roleplay akibat penggunaan data dari Bot secara tidak wajar.
      </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">5. Penggunaan yang Wajar</h2>
        <p>
          Kamu setuju untuk tidak menyalahgunakan Bot, termasuk namun tidak terbatas pada:
        </p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Melakukan spam command secara berlebihan.</li>
          <li>Mencoba mengeksploitasi bug atau celah keamanan Bot.</li>
          <li>Menggunakan Bot untuk tujuan yang melanggar Discord Terms of Service.</li>
          <li>Menyalahgunakan fitur watch/watchlist untuk memata-matai pihak lain di luar tujuan pemantauan server yang wajar.</li>
          <li>Menggunakan data dari Bot untuk keperluan <span className="text-white font-medium">stalking</span>, pelecehan, atau intimidasi terhadap pemain lain.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">6. Sistem Whitelist &amp; Owner</h2>
        <p>
          Sebagian command hanya dapat digunakan oleh pengguna whitelist atau owner server.
          Pengelolaan whitelist sepenuhnya menjadi tanggung jawab admin/owner server yang
          bersangkutan, bukan tanggung jawab kami.
        </p>
        <p className="mt-3">
          Admin/owner server disarankan untuk hanya memberikan akses whitelist kepada pengguna
          yang dipercaya dan memahami batasan penggunaan data OOC di server Roleplay mereka.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">7. Notifikasi DM &amp; Privasi Pemain</h2>
        <p>
          Fitur notifikasi DM (online/offline) bersifat privat dan hanya ditujukan untuk
          pengguna yang mengaktifkan watchlist. Kamu{' '}
          <span className="text-white font-medium">tidak diperkenankan</span> untuk menyebarkan
          isi notifikasi DM (berupa screenshot atau copy-paste) ke publik, channel Discord
          lainnya, atau pihak ketiga tanpa persetujuan pemain yang bersangkutan.
        </p>
        <p className="mt-3">
          Pesan DM yang dikirim Bot akan{' '}
          <span className="text-white font-medium">otomatis terhapus setelah 1 minggu</span>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">8. Ketersediaan Layanan</h2>
        <p>
          Kami berupaya menjaga uptime Bot setinggi mungkin, namun tidak menjamin layanan akan
          selalu tersedia tanpa gangguan. Pemeliharaan, pembaruan, atau gangguan pihak ketiga
          (termasuk Discord API dan CFX API) dapat menyebabkan Bot tidak berfungsi sementara waktu.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">9. Batasan Tanggung Jawab</h2>
        <p>
          Bot disediakan "sebagaimana adanya" (as-is) tanpa jaminan apa pun. Kami tidak
          bertanggung jawab atas:
        </p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Kerugian langsung maupun tidak langsung yang timbul akibat penggunaan atau ketidakmampuan menggunakan Bot.</li>
          <li>Sanksi dari server Roleplay akibat pelanggaran mixing atau peraturan lainnya.</li>
          <li>Kesalahan data yang bersumber dari CFX API atau gangguan Discord.</li>
          <li>Kesalahan konfigurasi oleh admin server atau pengguna.</li>
          <li>Penyalahgunaan fitur Bot oleh pihak lain di server yang sama.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">10. Perubahan Layanan</h2>
        <p>
          Kami berhak menambah, mengubah, atau menghentikan fitur Bot kapan saja tanpa
          pemberitahuan sebelumnya, termasuk kemungkinan menghentikan layanan secara permanen.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">11. Perubahan Ketentuan</h2>
        <p>
          Ketentuan ini dapat diperbarui sewaktu-waktu. Penggunaan Bot secara berkelanjutan
          setelah perubahan dianggap sebagai persetujuan terhadap ketentuan yang telah diperbarui.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">12. Kontak</h2>
        <p>
          Pertanyaan seputar ketentuan layanan dapat disampaikan melalui{' '}
          <a
            href={import.meta.env.VITE_DISCORD_SUPPORT_INVITE}
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-400 hover:text-violet-300 underline underline-offset-2"
          >
            Support Server
          </a>{' '}
          kami.
        </p>
      </section>
    </LegalPage>
  );
}
