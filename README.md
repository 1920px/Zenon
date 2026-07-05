# Zenon 5M — Landing Page

Landing page untuk **Zenon 5M**, sebuah Discord bot monitor pemain FiveM yang canggih. Bot ini memantau server FiveM secara real-time, mengirim notifikasi DM otomatis saat pemain online/offline, dan mendukung multi-server monitoring.

> ⚠️ Ini adalah **landing page** untuk promosi bot. Kode sumber bot Discord-nya sendiri ada di repositori [Zenon-5M](https://github.com/1920px/Zenon-lp).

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

- ⚡ **Dark Theme** dengan aksen gradient violet/fuchsia/cyan
- 🎬 **Animasi scroll-reveal** dengan Framer Motion
- 📱 **Responsive** — mobile, tablet, desktop
- ♿ **Semantic HTML** + aksesibilitas (ARIA labels)
- 🔍 **SEO** — Open Graph, Twitter Card, meta tags
- 🧪 **Full test coverage** dengan Vitest + Testing Library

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

# Lihat coverage (jika dikonfigurasi)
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
| `dev` | Jalankan development server |
| `build` | Build produksi (single file) |
| `preview` | Preview hasil build |
| `test` | Vitest watch mode |
| `test:run` | Vitest sekali jalan |
| `lint` | ESLint semua file src |
| `format` | Prettier format semua file src |
| `typecheck` | TypeScript type checking |

## Struktur Proyek

```
zenon-lp/
├── .env.example
├── eslint.config.js
├── .prettierrc
├── index.html              # Entry HTML (SEO meta tags)
├── vite.config.ts
├── vitest.config.ts
├── tsconfig.json
├── public/
│   ├── hero-bg.jpg
│   └── logo.png
├── src/
│   ├── main.tsx            # Entry point (HelmetProvider + ErrorBoundary)
│   ├── App.tsx             # Root component (layout)
│   ├── index.css           # Tailwind CSS import
│   ├── vite-env.d.ts       # Env type declarations
│   ├── test/
│   │   └── setup.tsx       # Test setup (jsdom mocks)
│   ├── types/
│   │   └── index.ts        # TypeScript interfaces & types
│   ├── data/
│   │   ├── index.ts        # Data barrel export
│   │   ├── features.ts     # Feature cards data
│   │   ├── commands.ts     # Slash commands data
│   │   ├── workflow.ts     # Workflow steps & anti-spam data
│   │   ├── servers.ts      # Server cards data
│   │   ├── stats.ts        # Stats items data
│   │   ├── trustBar.ts     # Trust bar server names
│   │   └── navLinks.ts     # Navigation links data
│   ├── utils/
│   │   └── cn.ts           # className merge utility
│   └── components/
│       ├── index.ts        # Component barrel export
│       ├── Navbar/         # Navigasi utama
│       ├── Hero/           # Hero section + preview card
│       ├── TrustBar/       # Trust bar section
│       ├── Features/       # Features grid (AnimatedSection)
│       ├── Commands/       # Commands with tab filter
│       ├── Workflow/       # Workflow steps + anti-spam
│       ├── Servers/        # Server cards + stats
│       ├── FooterCta/      # CTA footer
│       ├── Footer/         # Site footer
│       ├── AnimatedSection/# Reusable scroll-reveal
│       ├── Seo/            # Meta tags (react-helmet-async)
│       └── ErrorBoundary/  # Error boundary component
```

## Lisensi

MIT License — dibuat untuk komunitas FiveM Indonesia.
