# IMC Website — Project Context

## What This Is

IMC (Intelligent Mastery Coaching) corporate website. Static Next.js 16 site exported as plain HTML/CSS/JS, deployed to GitHub Pages.

**Live URL:** https://imc-hub.github.io/
**Repo:** https://github.com/imc-hub/imc-hub.github.io

## Tech Stack

- **Framework:** Next.js 16.2.7 (App Router, React 19) — static export only
- **Styling:** Tailwind CSS v4, shadcn/ui (base-nova), `@base-ui/react` primitives
- **Icons:** Lucide React
- **Node:** 20.20.2 (v18 not supported; SWC via `@next/swc-wasm-nodejs`)
- **Deployment:** GitHub Actions → GitHub Pages (source: "GitHub Actions")

## Project Structure

```
src/app/
├── layout.tsx              # Root layout (metadata, fonts, PWA, JSON-LD)
├── globals.css             # Tailwind + CSS theme variables
├── page.tsx                # Homepage (Hero, Stats, Ecosystem, Pricing, etc.)
├── not-found.tsx           # 404 (noindex)
├── about/page.tsx          # Mission, vision, principles, team
├── academy/page.tsx        # Corporate & Business Training
├── digital-solutions/page.tsx  # Digital Solutions & Technology (Rx Challenger)
├── assessment/page.tsx     # Career readiness quiz (client component)
├── contact/page.tsx        # Contact form (EmailJS, client component)
├── cookies/page.tsx        # Cookie Declaration
├── privacy/page.tsx        # Privacy Policy
├── terms/page.tsx          # Terms of Service
├── digital-solutions/rx-challenger/privacy/page.tsx    # Rx Challenger Privacy Policy
├── digital-solutions/rx-challenger/terms/page.tsx      # Rx Challenger Terms of Service
├── digital-solutions/rx-challenger/about/page.tsx      # Rx Challenger About
├── digital-solutions/rx-challenger/faq/page.tsx        # Rx Challenger FAQ
├── digital-solutions/rx-challenger/contact/page.tsx    # Rx Challenger Contact (EmailJS)
├── digital-solutions/rx-challenger/cookies/page.tsx    # Rx Challenger Cookies Policy
├── sitemap.ts              # Dynamic sitemap.xml
├── robots.ts               # robots.txt
├── assessment/layout.tsx   # Metadata wrapper for client page
└── contact/layout.tsx      # Metadata wrapper for client page

src/components/
├── layout/                 # header.tsx, footer.tsx, page-layout.tsx, floating-social.tsx
├── sections/               # hero, stats, ecosystem, pricing, how-it-works, testimonials, cta, featured-course
├── effects/                # electron-background.tsx (global canvas animation)
├── seo/                    # structured-data.tsx (server), client-structured-data.tsx
├── pwa/                    # install-prompt.tsx, update-toast.tsx, download-button.tsx
├── cookie-consent/         # (unused — banner removed; files kept for reference)
└── ui/                     # button, card, input, label, textarea, toast

src/lib/
├── utils.ts                # cn() = twMerge(clsx())
└── cookie-consent.ts       # (unused — kept for reference)

scripts/                    # postbuild.mjs, serve.mjs
public/                     # favicon.ico, favicon-16/32.png, og-image.png, imc.jpeg, manifest.json, sw.js, icons/, google62c9fc6ba2ba8b2e.html, imc-logo-animation.mp4
```

**Homepage Hero Section** (`src/components/sections/hero.tsx`):

- Badge + Headline + Subheadline + CTA (Download App)
- 3 Business Unit Cards (Corporate Training, OCTRI Athletic Performance, Digital Solutions)
- **IMC Logo Animation Video** (`/imc-logo-animation.mp4`) — autoplays, loops, muted, no controls
- Partner Logo Bar ("Trusted by forward-thinking organizations")

## Key Architecture Rules

- **Static export only** — no server, no Server Actions, no dynamic route handlers
- **No `next/image` default loader** — use plain `<img>` tags; images in `public/`
- **Event handlers require `"use client"`** — `onClick`, `onSubmit`, `onChange` break static export in server components
- **Client components can't export `metadata`** — use sibling `layout.tsx` wrapper
- **basePath** — none for `.github.io` repos; `/repo-name` for project repos
- **CSS theme vars:** `--color-imc-navy: #0b1d3a`, `--color-imc-teal: #00b4d8`, `--color-imc-gold: #f5a623`
- **Video integration:** Use plain `<video>` tags with `autoplay`, `loop`, `muted`, `playsInline`, `aria-hidden="true"`; place in `public/`; reference as `/filename.mp4`

## Navigation

| Location             | Links                                                                            |
| -------------------- | -------------------------------------------------------------------------------- |
| Header               | About → Academy → Digital Solutions → Ecosystem (#) → How It Works (#) → Contact |
| Header CTA           | "Get Started" → `/academy`                                                       |
| Footer Product       | Academy, Digital Solutions, Ecosystem, How It Works, Pricing                     |
| Footer Company       | About, Contact                                                                   |
| Footer Legal         | Terms, Privacy                                                                   |
| Footer Rx Challenger | About, FAQ, Contact, Privacy, Terms, Cookies                                     |
| Footer Social        | Instagram, Facebook, LinkedIn (external, `noopener noreferrer`)                  |

## Business Units

1. **Corporate & Business Training** → `/academy`
2. **Athletic Performance (OCTRI)** → External link
3. **Digital Solutions & Technology** → `/digital-solutions` (Rx Challenger)
   - **Rx Challenger Support:** `/digital-solutions/rx-challenger/about` | `/faq` | `/contact` | `/privacy` | `/terms` | `/cookies`

## Build & Deploy

```bash
npm ci && npm run build    # output → out/ (23 static routes)
```

Push to `main` triggers GitHub Actions. Pages source **must** be "GitHub Actions" in repo settings.

## SEO (All Implemented)

- Unique titles/descriptions per page, canonical URLs, OG + Twitter Cards
- XML sitemap (19 routes), robots.txt with sitemap + host
- JSON-LD: Organization, WebSite, WebPage, FAQPage, Course, SoftwareApplication, Quiz, Reviews, BreadcrumbList
- Favicon: ICO + 16×16 + 32×32 PNG; OG image: 1200×630
- Semantic HTML, `aria-label`, image `alt`/`width`/`height`, `preconnect` for fonts
- **Rx Challenger support pages (4 new):** About, FAQ (18 Qs, FAQPage schema), Contact (EmailJS → RxChallenger.app@gmail.com), Cookies Policy (storage inventory table) — all cross-linked + BreadcrumbList schema

## PWA (Live)

- Workbox 7.3.0 SW: precache (19 routes) + runtime caching
- HTML: NetworkFirst (5min), CSS/JS: StaleWhileRevalidate, Images: CacheFirst
- Install prompt: Android Chrome only (returns `null` on iOS)
- Update flow: `UpdateToast` → `SKIP_WAITING` → auto-reload
- **Download App button:** Hero modal with 5-platform install instructions (Android/iOS/Windows/macOS/Linux); uses `createPortal` + module-level `beforeinstallprompt` capture

### iOS Gotchas (Do NOT)

1. `viewport-fit=cover` — breaks Safari layout
2. `overflow-x: hidden` on `<html>` — breaks Safari CSS
3. `dvh` units — use `min-h-screen`
4. `backdrop-blur` on fixed elements — Chrome iOS scroll bugs
5. `position: fixed` banners — Chrome iOS extra scroll space
6. `beforeinstallprompt` on iOS — not supported
7. `black-translucent` status bar — use `default`
8. Inline `lineHeight:0` / `fontSize:0` hacks — breaks Android Chrome
9. Parent DOM manipulation from child components
10. Install prompt on iOS — must return `null`

## Security

- Email validation regex + length checks on contact form
- Meta-tag security headers: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`
- No XSS/injection vectors (fully static, no `dangerouslySetInnerHTML` with user input)
- All `target="_blank"` links use `rel="noopener noreferrer"`
- Semgrep SAST: zero findings
- Known: PostCSS CVE (build-time only, low risk); no HTTP CSP (GitHub Pages limitation)

## EmailJS Credentials (Hardcoded — Public Keys)

```typescript
const EMAILJS_PUBLIC_KEY = "AteCKovi3Grb7o0eM";
const EMAILJS_SERVICE_ID = "service_9adw98r";
const EMAILJS_TEMPLATE_ID = "template_2d2xcc4";
```

**Why hardcoded:** CI builds don't have `.env.local`. `NEXT_PUBLIC_*` env vars must be in GitHub Secrets or hardcoded for public client-side keys.

### Rx Challenger Contact (Separate Email)

```typescript
const RX_CHALLENGER_EMAILJS_TEMPLATE_ID = "template_rxchallenger"; // sends to RxChallenger.app@gmail.com
// Uses same PUBLIC_KEY and SERVICE_ID as main contact form
```

## Key Patterns

| Task                 | Pattern                                                                               |
| -------------------- | ------------------------------------------------------------------------------------- |
| New page             | `src/app/<slug>/page.tsx` → wrap in `<PageLayout>` → add nav links in header + footer |
| Client page metadata | Create sibling `layout.tsx` exporting `metadata`                                      |
| Images               | Place in `public/` → reference as `/filename.ext` (no `next/image`)                   |
| Logo                 | Replace `public/imc.jpeg`; header/footer reference `/imc.jpeg`                        |
| CI vs local          | `.env.local` unavailable in GitHub Actions; hardcode public keys or use Secrets       |

## Key URLs

| Asset                | Path                                                                     |
| -------------------- | ------------------------------------------------------------------------ |
| Favicon ICO          | `/favicon.ico`                                                           |
| Favicon PNG          | `/favicon-16x16.png`, `/favicon-32x32.png`                               |
| OG Image             | `https://imc-hub.github.io/og-image.png`                                 |
| Logo                 | `/imc.jpeg`                                                              |
| PWA Icons            | `/icons/icon-192.png`, `/icons/icon-512.png`, `/icons/icon-maskable.png` |
| Apple Touch          | `/icons/apple-touch-icon.png`                                            |
| GSC Verify           | `/google62c9fc6ba2ba8b2e.html`                                           |
| Logo Animation Video | `/imc-logo-animation.mp4`                                                |

## Cookie Consent (Removed)

Cookie consent banner and preference center were implemented but caused page freezes due to hydration issues with Next.js static export. Removed from layout and `/cookies` page. Files remain on disk for reference but are no longer imported.
