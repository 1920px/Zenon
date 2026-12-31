# Panduan kode Zenon

Versi terkunci di `package-lock.json`: Astro 7.5.5, Tailwind CSS 4.3.5,
TypeScript 6.0.3 (dipilih karena `@astrojs/check` 0.9.12 mensyaratkan
TypeScript `^5.0.0 || ^6.0.0`), Vitest 5.1.2, ESLint 10.17.0. Node >= 22.23.4
sesuai `engines` Astro.

## Pilihan non-obvious dan sumbernya

- **Output statis + JavaScript seminimal mungkin.** Astro dirancang untuk
  website konten dan secara bawaan tidak mengirim JavaScript kecuali bagian
  yang interaktif. Sumber: https://docs.astro.build/en/concepts/why-astro/
- **Tailwind lewat plugin Vite resmi** (`@tailwindcss/vite`) dan
  `@import "tailwindcss"` di CSS global, sesuai cara Tailwind v4.
  Sumber: https://tailwindcss.com/docs/installation/using-vite dan
  https://docs.astro.build/en/recipes/tailwind-rendered-markdown/
- **Env publik berawalan `PUBLIC_`.** Hanya env berawalan `PUBLIC_` yang
  tersedia di kode client; nilai env diganti saat build. Nama lama
  `VITE_DISCORD_*` tetap dibaca di sisi build sebagai fallback produksi.
  Sumber: https://docs.astro.build/en/guides/environment-variables/
- **Pages Function file-based routing** di `functions/api/cfx/[endpoint].ts`;
  handler per method `onRequestGet`/`onRequestOptions`, handler umum
  `onRequest` untuk method lain (405). `_routes.json` membatasi invocation
  Function hanya ke `/api/*` agar request statis tidak ikut memanggil Function.
  Sumber: https://developers.cloudflare.com/pages/functions/routing/ dan
  https://developers.cloudflare.com/pages/functions/api-reference/
- **Sitemap integrasi resmi Astro** `@astrojs/sitemap` dengan `site` terisi.
  Sumber: https://docs.astro.build/en/guides/integrations-guide/sitemap/
- **FAQ memakai `<details>` native**, menu HP juga, agar tidak perlu
  JavaScript untuk interaksi dasar. Sumber:
  https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details
- **AbortSignal.timeout** untuk batas waktu fetch proxy dan client.
  Sumber: https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static

## Aturan proyek

- Komponen reusable satu bersama per jenis elemen di `src/components/`.
- Harga, perintah, fitur, FAQ satu sumber di `src/data/site.ts`;
  daftar server satu sumber di `src/data/servers.ts`.
- Signature `EsterLizebeth` adalah konstanta identitas di `src/data/site.ts`,
  dipakai layout untuk meta author dan nama situs, dikunci test.
- Tidak ada secret di repo publik; `.env*` diabaikan kecuali `.env.example`.
