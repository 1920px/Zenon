# Panduan kode Zenon

Versi terkunci di `package-lock.json`: Astro 7.5.5, Tailwind CSS 4.3.5,
TypeScript 6.0.3 (dipilih karena `@astrojs/check` 0.9.12 mensyaratkan
TypeScript `^5.0.0 || ^6.0.0`), Vitest 5.1.2, ESLint 10.17.0. Node >= 22.23.4
sesuai `engines` Astro.

## Pilihan non-obvious dan sumbernya

- **Output statis + JavaScript seminimal mungkin.** Astro dirancang untuk
  situs web konten dan secara bawaan tidak mengirim JavaScript kecuali bagian
  yang interaktif. Sumber: https://docs.astro.build/en/concepts/why-astro/
- **Tailwind lewat plugin Vite resmi** (`@tailwindcss/vite`) dan
  `@import "tailwindcss"` di CSS global, sesuai cara Tailwind v4.
  Sumber: https://tailwindcss.com/docs/installation/using-vite dan
  https://docs.astro.build/en/recipes/tailwind-rendered-markdown/
- **Env publik berawalan `PUBLIC_`.** Hanya env berawalan `PUBLIC_` yang
  tersedia di kode client; nilai env diganti saat build. Nama lama
  `VITE_DISCORD_*` tetap dibaca di sisi build sebagai fallback produksi.
  Sumber: https://docs.astro.build/en/guides/environment-variables/
- **Sitemap integrasi resmi Astro** `@astrojs/sitemap` dengan `site` terisi.
  Sumber: https://docs.astro.build/en/guides/integrations-guide/sitemap/
- **Bagian pertanyaan yang sering diajukan menggunakan `<details>` native**, demikian pula menu seluler, agar tidak perlu
  JavaScript untuk interaksi dasar. Sumber:
  https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details

- **Header keamanan lewat `public/_headers`.** Cloudflare Pages membaca file
  `_headers` di root output untuk memasang header respons per pola path.
  CSP di file itu hanya mengizinkan aset sendiri, hash script inline kecil
  penanda JavaScript aktif, dan Cloudflare Web Analytics bila token diisi.
  Sumber: https://developers.cloudflare.com/pages/configuration/headers/
- **Script hasil bundel tidak di-inline.** `assetsInlineLimit: 0` membuat
  Vite mengeluarkan script demo dan animasi scroll sebagai file `/_astro/*.js`
  sendiri, sehingga CSP cukup `script-src 'self'` plus hash di atas tanpa
  `unsafe-inline`. Sumber: https://vite.dev/config/build-options.html#build-assetsinlinelimit
- **Halaman 404 statis.** `src/pages/404.astro` menghasilkan `404.html` di
  root output; Cloudflare Pages menyajikannya dengan status 404 untuk URL
  yang tidak dikenal. Sumber:
  https://developers.cloudflare.com/pages/configuration/serving-pages/
