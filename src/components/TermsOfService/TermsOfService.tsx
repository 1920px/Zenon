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
          dukungan multi-server.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">3. Sumber Data &amp; Akurasi</h2>
        <p>
          Data status server FiveM (jumlah pemain, kapasitas, status online/offline) diambil dari{' '}
          <span className="text-white font-medium">CFX API resmi</span> milik Cfx.re / FiveM yang
          bersifat publik dan disediakan secara gratis. Kami tidak mengontrol infrastruktur CFX
          API dan tidak dapat menjamin data yang ditampilkan selalu 100% akurat atau real-time,
          terutama jika terjadi gangguan pada layanan CFX itu sendiri.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">4. Penggunaan yang Wajar</h2>
        <p>
          Kamu setuju untuk tidak menyalahgunakan Bot, termasuk namun tidak terbatas pada:
        </p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>Melakukan spam command secara berlebihan.</li>
          <li>Mencoba mengeksploitasi bug atau celah keamanan Bot.</li>
          <li>Menggunakan Bot untuk tujuan yang melanggar Discord Terms of Service.</li>
          <li>Menyalahgunakan fitur watch/watchlist untuk memata-matai pihak lain di luar tujuan pemantauan server yang wajar.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">5. Sistem Whitelist &amp; Owner</h2>
        <p>
          Sebagian command hanya dapat digunakan oleh pengguna whitelist atau owner server.
          Pengelolaan whitelist sepenuhnya menjadi tanggung jawab admin/owner server yang
          bersangkutan, bukan tanggung jawab kami.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">6. Ketersediaan Layanan</h2>
        <p>
          Kami berupaya menjaga uptime Bot setinggi mungkin, namun tidak menjamin layanan akan
          selalu tersedia tanpa gangguan. Pemeliharaan, pembaruan, atau gangguan pihak ketiga
          (termasuk Discord API dan CFX API) dapat menyebabkan Bot tidak berfungsi sementara waktu.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">7. Batasan Tanggung Jawab</h2>
        <p>
          Bot disediakan "sebagaimana adanya" (as-is) tanpa jaminan apa pun. Kami tidak
          bertanggung jawab atas kerugian langsung maupun tidak langsung yang timbul akibat
          penggunaan atau ketidakmampuan menggunakan Bot, termasuk namun tidak terbatas pada
          kesalahan data yang bersumber dari CFX API, gangguan Discord, atau kesalahan konfigurasi
          oleh admin server.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">8. Perubahan Layanan</h2>
        <p>
          Kami berhak menambah, mengubah, atau menghentikan fitur Bot kapan saja tanpa
          pemberitahuan sebelumnya, termasuk kemungkinan menghentikan layanan secara permanen.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">9. Perubahan Ketentuan</h2>
        <p>
          Ketentuan ini dapat diperbarui sewaktu-waktu. Penggunaan Bot secara berkelanjutan
          setelah perubahan dianggap sebagai persetujuan terhadap ketentuan yang telah diperbarui.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">10. Kontak</h2>
        <p>
          Pertanyaan seputar ketentuan layanan dapat disampaikan melalui{' '}
          <a
            href="https://discord.gg/hbrQYsmutZ"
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
