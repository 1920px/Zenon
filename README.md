# Zenon

Landing page [Zenon-5M](https://zenon.my.id), bot Discord untuk memantau
pemain server FiveM Indonesia. Premium untuk server Discord, Pantauan untuk
pengguna sendiri. Halaman ini murni jualan: tanpa login dan tanpa dashboard.

Stack: Astro (output statis) + TypeScript strict + Tailwind CSS, di-deploy ke
Cloudflare Pages sebagai situs statis murni tanpa fungsi server. JavaScript
di browser hanya untuk demo animasi perintah di hero dan animasi muncul saat
scroll. Teks penting tetap ada di HTML awal.

## Jalan lokal

Butuh Node.js >= 22.23.4.

```bash
npm ci
cp .env.example .env
# isi PUBLIC_DISCORD_CLIENT_ID dan PUBLIC_DISCORD_SUPPORT_INVITE di .env
npm run dev
```

Verifikasi lengkap:

```bash
npm run typecheck
npm run lint
npm run test
PUBLIC_DISCORD_CLIENT_ID=000000000000000000 \
PUBLIC_DISCORD_SUPPORT_INVITE=https://discord.gg/contoh \
npm run build
node scripts/check-osv.mjs
```

Build produksi sengaja gagal dengan pesan jelas apabila env penambahan bot yang wajib diisi kosong,
agar tombol penambahan bot tidak berhenti berfungsi tanpa keterangan.

## Environment

| Nama | Wajib | Keterangan |
|---|---|---|
| `PUBLIC_DISCORD_CLIENT_ID` | Ya | Client ID aplikasi Discord untuk tombol Invite. |
| `PUBLIC_DISCORD_SUPPORT_INVITE` | Ya | Tautan undangan server dukungan. |
| `PUBLIC_CF_WEB_ANALYTICS_TOKEN` | Tidak | Token Cloudflare Web Analytics; kosong berarti analytics tidak dimuat. |
| `VITE_DISCORD_CLIENT_ID` | Fallback | Nama lama produksi; dipakai bila nama baru kosong. |
| `VITE_DISCORD_SUPPORT_INVITE` | Fallback | Nama lama produksi; dipakai bila nama baru kosong. |

Nama baru diutamakan. Jangan commit `.env` asli; repo ini publik dan
`.gitignore` menutup `.env*` kecuali `.env.example`.

Izin penambahan bot Discord saat ini `117760`, satu konstanta di `src/data/site.ts`.

## Deploy Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`
- Isi env di atas di pengaturan Pages (Production dan Preview).
- Header keamanan diatur di `public/_headers` dan ikut ter-deploy bersama output statis.

## Struktur

- `src/data/site.ts` — satu sumber harga, perintah, fitur, pertanyaan yang sering diajukan, dan identitas situs.
- `src/components/` — komponen reusable satu bersama per jenis elemen:
  Button, InviteButton, Icon, Logo, SectionHeader, Card, CommandDemo, Nav,
  Footer, PriceCard, CommandRow, FaqItem, LegalHeading.
- `src/layouts/` — layout dasar (meta/SEO/analytics) dan layout legal.
- `src/pages/` — `/`, `/privacy/`, `/terms/`, dan halaman `404`.
- `tests/` — test fakta harga/perintah, env, demo, ikon, favicon, dan header keamanan.
- `docs/panduan-kode.md` — pilihan teknis dan sumber dokumentasi resminya.
- `scripts/check-osv.mjs` — audit CVE segar atas `package-lock.json` via OSV.

## Aset

Favicon (SVG, PNG, `favicon.ico`, dan apple-touch) dan logo memakai mark radar+pemain yang sama. Emblem FiveM kecil di
sudutnya memakai path ikon `fivem` dari Simple Icons (CC0-1.0); emblem itu
sendiri merek dagang pemilik FiveM dan dipakai sebatas merujuk FiveM.

## Signature

Signature `EsterLizebeth` ada di `src/data/site.ts` sebagai konstanta
identitas situs, dipakai di layout, footer, dan structured data.

## Lisensi

Kode proyek ini berlisensi [MIT](LICENSE). Emblem FiveM pada aset di atas
tidak termasuk dalam lisensi itu; emblem tersebut tetap merek dagang
pemiliknya.

