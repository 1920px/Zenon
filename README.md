# Zenon

Landing page [Zenon-5M](https://zenon.my.id), bot Discord untuk memantau
pemain server FiveM Indonesia. Premium untuk server Discord, Pantauan untuk
pengguna sendiri. Halaman ini murni jualan: tanpa login dan tanpa dashboard.

Stack: Astro (output statis) + TypeScript strict + Tailwind CSS, di-deploy ke
Cloudflare Pages. JavaScript di browser hanya untuk kartu data terkini server apabila
daftar server sudah diisi. Proxy data CFX memakai Cloudflare Pages Function
di `functions/api/cfx/[endpoint].ts`.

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

Izin penambahan bot Discord saat ini `68608`, satu konstanta di `src/data/site.ts`.

## Deploy Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`
- Isi env di atas di pengaturan Pages (Production dan Preview).
- Function proxy otomatis ter-deploy dari folder `functions/`;
  `public/_routes.json` membatasi invocation Function hanya ke `/api/*`.

## Struktur

- `src/data/site.ts` — satu sumber harga, perintah, fitur, pertanyaan yang sering diajukan, dan identitas situs.
- `src/data/servers.ts` — satu sumber daftar server yang bisa dipantau;
  kartu data terkini dan daftar izin proxy mengikuti file ini.
- `src/components/` — komponen reusable satu bersama per jenis elemen:
  Button, InviteButton, Chip, SectionHeader, Card, EmbedExample, Nav,
  Footer, PriceCard, ServerCard, CommandRow, FaqItem, LegalHeading.
- `src/layouts/` — layout dasar (meta/SEO/analytics) dan layout legal.
- `src/pages/` — `/`, `/privacy`, `/terms`.
- `functions/api/cfx/[endpoint].ts` — proxy CFX terkunci allowlist, GET saja.
- `tests/` — 11 test fakta harga/perintah, env, dan proxy CFX.
- `docs/panduan-kode.md` — pilihan teknis dan sumber dokumentasi resminya.
- `scripts/check-osv.mjs` — audit CVE segar atas `package-lock.json` via OSV.

## Signature

Kode proyek ini memuat signature `EsterLizebeth` sebagai konstanta identitas
di `src/data/site.ts`. Konstanta itu benar-benar terpakai: layout memakainya
untuk meta author, nama situs, URL kanonis, dan tanggal legal. Signature ini
sengaja tidak ditampilkan jelas ke pengunjung halaman.

