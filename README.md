# Zenon 5M — Landing Page

Landing page untuk **Zenon 5M**, sebuah Discord bot monitor pemain FiveM yang canggih. Bot ini memantau server FiveM secara real-time via CFX API, mengirim notifikasi DM otomatis saat pemain online/offline, dan mendukung multi-server monitoring.

> ⚠️ Ini adalah **landing page** untuk promosi bot. Kode sumber bot Discord-nya sendiri bersifat private.

## Tech Stack

| Teknologi | Versi |
|-----------|-------|
| React | 19.2.6 |
| TypeScript | 5.9.3 |
| Vite | 7.3.2 |
| Tailwind CSS | 4.1.17 |
| Framer Motion | 12.42.2 |
| Vitest | 4.1.9 |

## Fitur Landing Page

- ⚡ **Dark Theme** — aksen gradient violet/fuchsia/cyan dengan glassmorphism
- 🎬 **Animasi scroll-reveal** — Framer Motion `whileInView`
- 📱 **Responsive** — mobile-first, hamburger menu, layout adaptif
- ♿ **Aksesibilitas** — semantic HTML, ARIA labels, keyboard navigable
- 🔍 **SEO** — Open Graph, Twitter Card, meta tags dengan react-helmet-async
- 🧪 **TDD** — 96 test dengan Vitest + Testing Library
- 📄 **Legal pages** — Privacy Policy & Terms of Service (`#/privacy`, `#/terms`)
- 🔄 **Live data** — status server FiveM real-time dari CFX API
- 🌐 **CORS Proxy** — Cloudflare Pages Function untuk CFX API
- 🏗️ **Single-file build** — output satu file HTML via vite-plugin-singlefile

## Memulai

```bash
# Install dependencies
npm install

# Development server (HMR)
npm run dev

# Production build (single HTML file)
npm run build

# Preview production build
npm run preview
```

## Testing

```bash
# Run tests sekali
npm run test:run

# Run tests dalam watch mode
npm test

# Lihat coverage
npx vitest run --coverage
```

## Environment Variables

Buat file `.env` di root project:

```env
VITE_DISCORD_CLIENT_ID=your_discord_client_id_here
```

| Variable | Wajib | Deskripsi |
|----------|-------|-----------|
| `VITE_DISCORD_CLIENT_ID` | ✅ | Client ID bot Discord untuk URL invite OAuth2 |

## Scripts

| Script | Deskripsi |
|--------|-----------|
| `dev` | Development server (HMR) |
| `build` | Build produksi (single file) |
| `preview` | Preview hasil build |
| `test` | Vitest watch mode |
| `test:run` | Vitest sekali jalan |
| `lint` | ESLint semua file src |
| `format` | Prettier format semua file src |
| `typecheck` | TypeScript type checking |

## Sumber Data

Data status server FiveM (jumlah pemain, kapasitas, dan daftar pemain) diambil secara real-time dari **CFX API resmi** (`frontend.cfx-services.net`) — API publik dan gratis yang disediakan oleh Cfx.re / FiveM.

Karena keterbatasan CORS pada custom domain, landing page ini menggunakan **Cloudflare Pages Function** sebagai proxy (`/api/cfx/[endpoint]`) agar data tetap bisa di-fetch dari browser.

## Deployment (Cloudflare Pages)

1. Buat repo di GitHub dan push project ini
2. Di Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages**
3. Hubungkan ke repo GitHub kamu
4. **Build command:** `npm run build`
5. **Output directory:** `dist`
6. **Environment variable:** tambah `VITE_DISCORD_CLIENT_ID`
7. Deploy! 🚀

> Folder `functions/` terdeteksi otomatis oleh Cloudflare Pages sebagai Pages Functions — tidak perlu konfigurasi tambahan.

## Struktur Proyek

```
zenon-lp/
├── .env.example              # Template env vars
├── eslint.config.js          # ESLint flat config
├── .prettierrc               # Prettier config
├── index.html                # Entry HTML (SEO meta tags)
├── vite.config.ts            # Vite config (+ dev proxy)
├── vitest.config.ts          # Vitest config
├── tsconfig.json             # TypeScript config
├── functions/                # Cloudflare Pages Functions
│   └── api/cfx/[endpoint].js # Proxy untuk CFX API (CORS fix)
├── README.md                 # File ini
├── src/
│   ├── main.tsx              # Entry point (HelmetProvider + ErrorBoundary)
│   ├── App.tsx               # Root component (hash-based routing)
│   ├── index.css             # Tailwind CSS v4 import
│   ├── vite-env.d.ts         # Env (VITE_DISCORD_CLIENT_ID) type declarations
│   ├── test/
│   │   └── setup.tsx         # Test setup (jsdom mocks + framer-motion mock)
│   ├── types/
│   │   └── index.ts          # TypeScript interfaces & types
│   ├── hooks/
│   │   ├── useServerLiveData.ts  # Fetch CFX API (sequential, retry, 60s interval)
│   │   ├── useHashRoute.ts       # Hash-based routing listener
│   ├── data/
│   │   ├── features.ts       # Feature cards (6 items)
│   │   ├── commands.ts       # Slash commands (Public + Whitelist)
│   │   ├── workflow.ts       # Workflow steps (4 steps) + anti-spam (3 items)
│   │   ├── servers.ts        # Server cards config (5 server + CFX endpoint)
│   │   ├── stats.ts          # Stats row items (4 items)
│   │   ├── trustBar.ts       # Trust bar server names (5 names)
│   │   └── navLinks.ts       # Navigation links (Fitur, Commands, Cara Kerja, Server)
│   └── components/
│       ├── Navbar/           # Navigasi utama (responsive, hamburger mobile)
│       ├── Hero/             # Hero section + preview card (Discord embed mock)
│       ├── TrustBar/         # Trust bar (server names + animation)
│       ├── Features/         # Features grid (6 cards, staggered animation)
│       ├── Commands/         # Commands with tab filter (Public / Whitelist)
│       ├── Workflow/         # Workflow steps (4 steps) + anti-spam highlights
│       ├── Servers/          # Server cards (live data from CFX API, 60s refresh)
│       ├── FooterCta/        # CTA footer (invite bot)
│       ├── Footer/           # Site footer (legal links + support)
│       ├── AnimatedSection/  # Reusable scroll-reveal wrapper (Framer Motion)
│       ├── Seo/              # Meta tags (react-helmet-async, OG, Twitter)
│       ├── ErrorBoundary/    # Error boundary (fallback UI + retry)
│       ├── LegalPage/        # Shared layout for legal pages
│       ├── PrivacyPolicy/    # Privacy Policy page (#/privacy)
│       └── TermsOfService/   # Terms of Service page (#/terms)
```

## Lisensi

MIT License — dibuat untuk komunitas FiveM Indonesia.
