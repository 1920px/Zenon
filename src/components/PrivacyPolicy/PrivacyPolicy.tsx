import { LegalPage } from '@/components/LegalPage';

export function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="6 Juli 2026">
      <section>
        <h2 className="text-xl font-semibold text-white mb-3">1. Pendahuluan</h2>
        <p>
          Zenon 5M ("Bot", "kami") adalah bot Discord yang menyediakan layanan pemantauan pemain
          (player monitoring) untuk server FiveM. Kebijakan Privasi ini menjelaskan data apa saja
          yang kami kumpulkan, bagaimana data tersebut digunakan, dan bagaimana kami melindunginya
          saat kamu menggunakan Bot di server Discord kamu.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">2. Data yang Kami Kumpulkan</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <span className="text-white font-medium">Discord User ID</span> — digunakan untuk
            mengirim notifikasi DM dan mengelola whitelist pemantauan.
          </li>
          <li>
            <span className="text-white font-medium">Server (Guild) ID</span> — digunakan untuk
            mengaitkan konfigurasi command dengan server Discord kamu.
          </li>
          <li>
            <span className="text-white font-medium">Nama pemain FiveM yang dipantau</span> —
            disimpan hanya untuk keperluan fitur watch/watchlist yang kamu aktifkan sendiri via
            command <code className="text-violet-400">/5m watch</code>.
          </li>
        </ul>
        <p className="mt-3">
          Kami <span className="text-white font-medium">tidak</span> mengumpulkan kata sandi,
          data pembayaran, alamat email, atau informasi pribadi lain di luar yang disebutkan di
          atas.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">3. Sumber Data Server FiveM</h2>
        <p>
          Data status server (jumlah pemain online, kapasitas, dan daftar pemain) diambil secara
          real-time dari{' '}
          <span className="text-white font-medium">CFX API resmi</span> (
          <code className="text-violet-400">frontend.cfx-services.net</code>), yaitu API publik
          dan gratis yang disediakan oleh Cfx.re / FiveM untuk menampilkan status server. Kami
          tidak memodifikasi, menjual, atau membagikan data ini kepada pihak ketiga lain.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">4. Sistem Whitelist</h2>
        <p>
          Beberapa command bersifat <span className="text-white font-medium">whitelist only</span>
          , artinya hanya pengguna yang telah didaftarkan oleh admin/owner server yang dapat
          menggunakannya. Data whitelist (Discord User ID) disimpan hanya selama fitur tersebut
          aktif dan dapat dihapus kapan saja melalui command yang tersedia.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">5. Notifikasi DM</h2>
        <p>
          Pesan DM (online/offline notification) yang dikirim Bot akan{' '}
          <span className="text-white font-medium">otomatis terhapus setelah 1 minggu</span> untuk
          menjaga privasi dan mengurangi jejak data yang tidak perlu.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">6. Penyimpanan &amp; Keamanan</h2>
        <p>
          Data yang kami simpan dibatasi seminimal mungkin dan hanya digunakan untuk menjalankan
          fitur Bot. Kami menerapkan langkah keamanan wajar untuk melindungi data dari akses tidak
          sah, namun tidak ada sistem yang 100% aman.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">7. Hak Pengguna</h2>
        <p>
          Kamu dapat meminta penghapusan data watchlist/whitelist milikmu kapan saja melalui
          command <code className="text-violet-400">/5m unwatch</code> atau dengan menghubungi
          admin server melalui Support Server kami.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">8. Perubahan Kebijakan</h2>
        <p>
          Kebijakan Privasi ini dapat diperbarui sewaktu-waktu. Perubahan signifikan akan
          diinformasikan melalui Support Server Discord kami.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-3">9. Kontak</h2>
        <p>
          Pertanyaan seputar privasi dapat disampaikan melalui{' '}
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
