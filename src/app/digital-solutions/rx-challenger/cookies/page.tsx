import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/page-layout";
import { WebPageStructuredData } from "@/components/seo/structured-data";

const SITE_URL = "https://imc-hub.github.io";
const PAGE_URL = `${SITE_URL}/digital-solutions/rx-challenger/cookies`;

export const metadata: Metadata = {
  title: "Rx Challenger Cookies Policy | Browser Storage & Tracking Disclosure",
  description:
    "Read the Rx Challenger Cookies Policy to understand how we use cookies, local storage, session storage, and Firebase persistence on the Rx Challenger product website and Progressive Web App. GDPR, CCPA, ePrivacy compliant.",
  alternates: {
    canonical: "/digital-solutions/rx-challenger/cookies",
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "IMC — Intelligent Mastery Coaching",
    title: "Rx Challenger Cookies Policy | IMC Digital Solutions",
    description:
      "Understand how Rx Challenger uses cookies and browser storage on the product website and PWA. Covers essential cookies, functional storage, Firebase persistence, and your choices.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Rx Challenger Cookies Policy — IMC Digital Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rx Challenger Cookies Policy | IMC Digital Solutions",
    description:
      "Read the Rx Challenger Cookies Policy covering cookies, local storage, session storage, and Firebase persistence.",
    images: [`${SITE_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const lastUpdated = "July 24, 2026";

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    content: [
      'This Cookies Policy explains how Intelligent Mastery Coaching ("IMC," "we," "us," or "our") uses cookies, local storage, session storage, and similar browser-based storage technologies on the Rx Challenger product website (https://imc-hub.github.io/digital-solutions/rx-challenger) and the Rx Challenger Progressive Web App (https://rx-challenger.vercel.app) (collectively, the "Rx Challenger Web Properties").',
      "This policy applies only to the Rx Challenger Web Properties. It does not cover the native Android, Windows, or Linux applications, which use platform-specific storage mechanisms (Android SharedPreferences/DataStore, Windows/Linux local files) governed by their respective platform privacy standards and the Rx Challenger Privacy Policy.",
      "By using the Rx Challenger Web Properties, you agree to the storage and access practices described in this policy. If you do not agree, you may disable cookies and storage in your browser settings (see Section 8), though this may impair functionality.",
      "This policy should be read alongside our Privacy Policy (https://imc-hub.github.io/digital-solutions/rx-challenger/privacy) and Terms of Service (https://imc-hub.github.io/digital-solutions/rx-challenger/terms).",
    ],
  },
  {
    id: "what-are-cookies",
    title: "2. What Are Cookies and Browser Storage?",
    content: [
      "Cookies are small text files stored by your web browser on your device when you visit a website. They contain information that allows the website to recognize your browser across requests and sessions.",
      "Modern web applications also use browser storage APIs that serve similar purposes but offer larger capacity and different persistence models:",
      "• Local Storage (localStorage): Persistent key-value storage (typically 5–10 MB per origin) that survives browser restarts and has no automatic expiry. Data is never sent to the server automatically — it is accessed only by client-side JavaScript.",
      "• Session Storage (sessionStorage): Tab-scoped key-value storage that persists only for the duration of the browser tab session. Data is cleared when the tab is closed.",
      "• IndexedDB: A low-level, transactional database API for larger structured data (hundreds of MB), used by Service Workers and Firebase SDKs for offline-first caching.",
      "• Service Worker Cache (Cache API): Controlled by the Service Worker (Workbox 7), caches network responses (HTML, CSS, JS, images, API responses) for offline access and performance.",
      "This policy collectively refers to cookies, localStorage, sessionStorage, IndexedDB, and Cache API usage as 'Browser Storage.'",
    ],
  },
  {
    id: "categories",
    title: "3. Categories of Browser Storage We Use",
    content: [
      "3.1 Essential Cookies & Storage (Strictly Necessary)",
      "These are required for the Rx Challenger Web Properties to function correctly. They enable core features such as page navigation, session management, security, and basic PWA operation. They do not require consent under GDPR Art. 6(1)(b) / ePrivacy Art. 5(3).",
      "",
      "Specific uses:",
      "• Next.js static export navigation state (no server-side session cookies are set by our origin)",
      "• Service Worker registration and lifecycle (Workbox 7) — required for PWA installability, offline caching, and update flow",
      "• Cache API (Service Worker) — caches static assets (HTML, CSS, JS, images, fonts) for offline-first operation using CacheFirst strategy; caches API responses (Firestore REST) using NetworkFirst with 5-minute timeout",
      "• Firebase Authentication persistence (localStorage/IndexedDB) — stores the authenticated user's ID token and refresh token so you remain signed in across browser sessions. This is managed entirely by the Firebase Web SDK. You can choose 'Remember me' (persistent) or session-only persistence at sign-in.",
      "",
      "3.2 Functional Storage",
      "These enhance your experience by remembering preferences and enabling features. They are set based on your interaction with the app (implied consent) or explicit choices.",
      "",
      "Specific uses:",
      "• User preference storage (localStorage) — theme preference (dark/light/system), language selection, difficulty preference, notification settings, reduced-motion preference. These persist until you change them.",
      "• PWA install prompt dismissal (localStorage) — records that you dismissed the install prompt so we don't show it again immediately. Resets after 30 days.",
      "• Update toast dismissal (sessionStorage) — tracks if you dismissed the 'App update available' toast in the current session.",
      "• Scroll position restoration (sessionStorage) — remembers your scroll position on long pages (FAQ, About) within a tab session.",
      "",
      "3.3 Analytics Storage (Opt-In Only)",
      "Rx Challenger Web Properties do NOT load Google Analytics, Google Tag Manager, PostHog, or any third-party analytics scripts by default. Firebase Analytics (via the Firebase Web SDK) is initialized ONLY if you explicitly opt in via the in-app settings (Settings → Analytics: On). When enabled:",
      "• Firebase Analytics sets first-party cookies (_ga, _ga_* prefixed) and uses localStorage/IndexedDB for event batching and user pseudonymous identification.",
      "• Data collected: page views, scroll depth, button clicks, feature usage (anonymized), session duration. No PII is sent.",
      "• You can disable at any time in Settings. Disabling stops future collection; previously collected data remains aggregated per Firebase retention (14 months).",
      "• If you never enable analytics, no analytics cookies or storage are created.",
      "",
      "3.4 Third-Party Storage",
      "The Rx Challenger Web Properties do not embed third-party scripts that set cookies or storage (no social media widgets, no advertising pixels, no chat widgets, no CDN analytics). The only third-party origin contacted is Firebase (Google LLC) for authentication and Firestore REST API calls, which operate over TLS 1.3 and do not set cookies on our origin.",
      "",
      "3.5 Native Application Storage (For Reference)",
      "While not browser storage, the native applications use platform storage that serves analogous purposes:",
      "• Android: Jetpack DataStore (Preferences) for user preferences, encrypted SharedPreferences for auth tokens, Room database for local case cache and progress. No advertising ID (AAID) accessed.",
      "• Windows/Linux: Local JSON files in app data directory for preferences, auth tokens, and case cache. No registry usage beyond standard uninstaller entries.",
      "These are governed by the Rx Challenger Privacy Policy Section 3 (Information We Collect) and Section 9 (Data Security).",
    ],
  },
  {
    id: "detailed-table",
    title: "4. Detailed Storage Inventory",
    content: [
      "The table below lists every cookie and browser storage key known to be used by the Rx Challenger Web Properties as of the Last Updated date. This inventory is based on code review of the Next.js static export, Workbox 7 Service Worker, and Firebase Web SDK integration.",
    ],
  },
  {
    id: "legal-basis",
    title:
      "5. Legal Basis for Processing (GDPR / ePrivacy / CCPA / LGPD / POPIA)",
    content: [
      "For users in jurisdictions requiring a legal basis (EEA, UK, Brazil, South Africa, California), we rely on:",
      "",
      "• Contract Performance (GDPR Art. 6(1)(b) / LGPD Art. 7(V) / POPIA S. 11(1)(b)): Essential storage (Service Worker cache, Firebase Auth persistence) is necessary to provide the PWA functionality you requested — offline access, installability, and persistent sign-in.",
      "• Legitimate Interests (GDPR Art. 6(1)(f) / LGPD Art. 7(IX) / POPIA S. 11(1)(f)): Functional storage (preferences, dismissed prompts) improves usability without tracking. Our interest in a functional, user-friendly PWA is balanced against your privacy; you can clear these at any time.",
      "• Consent (GDPR Art. 6(1)(a) / LGPD Art. 7(I) / POPIA S. 11(1)(a) / CCPA 'Sale/Share' Opt-Out): Firebase Analytics storage is ONLY initialized after explicit opt-in in Settings. Consent is freely given, specific, informed, and revocable.",
      "• ePrivacy Directive Art. 5(3): Essential storage (Service Worker, Firebase Auth) falls under the 'strictly necessary' exception. Functional storage is set in response to your explicit actions (changing a preference, dismissing a prompt). Analytics storage requires prior consent.",
      "",
      "Under CCPA/CPRA: We do not sell or share personal information. Browser storage used for analytics (if enabled) is first-party and pseudonymous. You may opt out by disabling Analytics in Settings.",
    ],
  },
  {
    id: "data-security",
    title: "6. Data Security",
    content: [
      "• All network communication uses TLS 1.3 with modern cipher suites. The Rx Challenger Web Properties implement strict security headers: Content-Security-Policy (restrictive, no 'unsafe-inline' for scripts), Strict-Transport-Security (HSTS, 1 year, includeSubDomains, preload), X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Referrer-Policy: strict-origin-when-cross-origin, Permissions-Policy (restricts camera, microphone, geolocation, payment).",
      "• Firebase Authentication tokens (ID token, refresh token) stored in localStorage/IndexedDB are encrypted at rest by the browser's storage encryption (OS-level). They are transmitted only to Firebase Auth endpoints over TLS 1.3 with certificate pinning enforced by the Firebase SDK.",
      "• Service Worker cache contains only public assets (HTML, CSS, JS, images, fonts) and anonymized Firestore responses (case data, no PII). No auth tokens or PII are cached.",
      "• The PWA is served from Vercel (https://rx-challenger.vercel.app) and GitHub Pages (https://imc-hub.github.io), both providing HTTPS by default with valid certificates.",
    ],
  },
  {
    id: "retention",
    title: "7. Retention Periods",
    content: [
      "• Service Worker Cache (Cache API): Static assets — cached for 30 days (CacheFirst, maxAgeSeconds: 2,592,000). API responses — NetworkFirst with 5-minute network timeout, cached for 5 minutes (maxAgeSeconds: 300). Manual clear: browser DevTools → Application → Clear storage, or 'Clear site data'.",
      "• Firebase Auth Persistence (localStorage/IndexedDB): ID token expires in 1 hour; refresh token used to obtain new ID tokens. Refresh token persists until you sign out, revoke access, or account is deleted. 'Remember me' = persistent (survives browser restart). Session-only = cleared on tab close.",
      "• User Preferences (localStorage): Persists indefinitely until you change the setting or clear browser data.",
      "• PWA Install Prompt Dismissal (localStorage): 30 days, then reset.",
      "• Update Toast Dismissal (sessionStorage): Current tab session only.",
      "• Scroll Position (sessionStorage): Current tab session only.",
      "• Firebase Analytics (if enabled): Event-level data retained 14 months in Firebase, then automatically deleted. User pseudonymous ID reset on analytics disable or account deletion.",
      "You can clear all browser storage for the Rx Challenger origins at any time via your browser settings (see Section 8).",
    ],
  },
  {
    id: "browser-controls",
    title: "8. Managing Cookies and Storage in Your Browser",
    content: [
      "You can control and delete browser storage through your browser settings:",
      "Google Chrome: Settings → Privacy and Security → Cookies and other site data → See all site data and permissions → Search 'imc-hub.github.io' or 'rx-challenger.vercel.app' → Delete. Or: DevTools (F12) → Application → Storage → Clear site data.",
      "Mozilla Firefox: Settings → Privacy & Security → Cookies and Site Data → Manage Data → Search origin → Remove. Or: DevTools (F12) → Storage → Local Storage/Session Storage/IndexedDB/Cache → Right-click → Delete.",
      "Apple Safari: Settings → Privacy → Manage Website Data → Search origin → Remove. Or: Develop menu → Web Inspector → Storage → Delete.",
      "Microsoft Edge: Settings → Cookies and site permissions → Manage and delete cookies and site data → Search origin → Remove. DevTools same as Chrome.",
      "Opera: Settings → Privacy & Security → Cookies → See all cookies and site data → Search origin → Delete.",
      "",
      "Note: Clearing Essential storage (Service Worker cache, Firebase Auth) will sign you out and disable offline functionality until the Service Worker re-caches assets on your next visit. Clearing Functional storage will reset your preferences to defaults. Clearing Analytics storage (if enabled) stops future event batching but does not delete already-collected aggregated data in Firebase.",
    ],
  },
  {
    id: "consent",
    title: "9. Consent Management",
    content: [
      "The Rx Challenger Web Properties do not use a cookie consent banner because:",
      "• No non-essential cookies are set by default. Firebase Analytics is opt-in only (disabled by default).",
      "• Functional storage is set only in direct response to your explicit actions (changing a setting, dismissing a prompt).",
      "• Essential storage falls under the 'strictly necessary' exception.",
      "",
      "If you enable Analytics in Settings (Settings → Analytics: On), that constitutes your explicit, informed consent for analytics storage. You may withdraw consent at any time by toggling Analytics off — this stops future collection and clears the local analytics buffer. Previously aggregated data in Firebase is retained per the 14-month retention but can no longer be linked to you.",
      "",
      "For GDPR Art. 7 / LGPD Art. 8 / POPIA S. 11 compliance, we maintain records of your Analytics opt-in (timestamp, version) in Firestore linked to your account. You can request this record via training.advisor@imc-hub.com.",
    ],
  },
  {
    id: "user-rights",
    title: "10. Your Rights",
    content: [
      "Depending on your jurisdiction, you have the following rights regarding browser storage and the personal data processed through it:",
      "European Union (GDPR): Right of access, rectification, erasure, restriction, portability, objection, and withdrawal of consent (for analytics).",
      "California (CCPA/CPRA): Right to know, delete, opt-out of sale/share (not applicable — we don't sell/share), non-discrimination.",
      "Brazil (LGPD): Confirmation, access, correction, anonymization/blocking/deletion, portability, information about sharing, revocation of consent.",
      "South Africa (POPIA): Access, rectification, erasure, restriction, objection, withdrawal of consent.",
      "",
      "To exercise these rights regarding browser storage: clear storage via browser settings (Section 8) for immediate local effect. For server-side data (Firebase Auth, Firestore, Analytics), contact training.advisor@imc-hub.com with 'Privacy Request — Rx Challenger'. We verify identity and respond within legal timeframes (30 days GDPR, 45 days CCPA, 15 days LGPD).",
    ],
  },
  {
    id: "changes",
    title: "11. Changes to This Cookies Policy",
    content: [
      "We may update this Cookies Policy to reflect changes in the storage we use, legal requirements, or our practices. Material changes will be communicated via in-app notification and/or email (if you have an account) at least 30 days before the effective date. The 'Last Updated' date at the top will be revised. Your continued use of the Rx Challenger Web Properties after the effective date constitutes acceptance.",
      "We encourage you to review this policy periodically. The current version is always available at https://imc-hub.github.io/digital-solutions/rx-challenger/cookies.",
    ],
  },
  {
    id: "contact",
    title: "12. Contact Us",
    content: [
      "If you have questions about this Cookies Policy, our use of browser storage, or wish to exercise your data rights, please contact us:",
      "Email: RxChallenger.app@gmail.com (support) or training.advisor@imc-hub.com (privacy/legal)",
      "Data Controller: Intelligent Mastery Coaching (IMC)",
      "Developer: Ahmed Ezzat",
      "Mailing Address: IMC Inc., Attn: Privacy Team, Giza, Egypt",
      "",
      "If you are not satisfied with our response, you have the right to lodge a complaint with your local data protection authority (EU: national DPA; UK: ICO; Brazil: ANPD; South Africa: Information Regulator; California: Attorney General).",
    ],
  },
];

const storageTableColumns = [
  { key: "name", label: "Storage Key / Cookie Name" },
  { key: "type", label: "Type" },
  { key: "purpose", label: "Purpose" },
  { key: "category", label: "Category" },
  { key: "duration", label: "Duration / Expiry" },
  { key: "scope", label: "Scope / Origin" },
];

const storageTableRows = [
  // Essential
  {
    name: "firebase:authUser:* (or similar Firebase Auth keys)",
    type: "localStorage / IndexedDB",
    purpose:
      "Stores authenticated user's ID token, refresh token, and user profile for persistent sign-in across sessions. Managed by Firebase Web SDK.",
    category: "Essential (Auth Persistence)",
    duration:
      "Persistent until sign-out, token revocation, or account deletion. Session-only option available at sign-in.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
  {
    name: "Workbox Precache Manifest (Cache API entries)",
    type: "Cache API (Service Worker)",
    purpose:
      "Caches all static assets (HTML, CSS, JS, images, fonts, manifest) for offline-first PWA operation. CacheFirst strategy, 30-day max-age.",
    category: "Essential (PWA Offline)",
    duration:
      "30 days (maxAgeSeconds: 2,592,000), then stale-while-revalidate. Updated on SW update.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
  {
    name: "Runtime Cache: firestore.googleapis.com/* (Cache API)",
    type: "Cache API (Service Worker)",
    purpose:
      "Caches Firestore REST API responses (case data, no PII) for offline access and performance. NetworkFirst strategy, 5-min network timeout, 5-min cache TTL.",
    category: "Essential (PWA Offline)",
    duration:
      "5 minutes (maxAgeSeconds: 300). Evicted on SW update or cache pressure.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
  {
    name: "sw-registration (Service Worker registration)",
    type: "Service Worker Registration",
    purpose:
      "Browser-managed Service Worker registration for PWA lifecycle (install, update, fetch handlers).",
    category: "Essential (PWA)",
    duration:
      "Until unregistered (browser DevTools) or origin storage cleared.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
  // Functional
  {
    name: "rx-theme-preference",
    type: "localStorage",
    purpose:
      "Stores user's theme choice: 'dark', 'light', or 'system'. Applied on load to prevent flash.",
    category: "Functional (Preferences)",
    duration: "Persistent until changed or browser data cleared.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
  {
    name: "rx-language-preference",
    type: "localStorage",
    purpose:
      "Stores selected UI language (currently 'en' only; future-proofing for i18n).",
    category: "Functional (Preferences)",
    duration: "Persistent until changed or browser data cleared.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
  {
    name: "rx-difficulty-preference",
    type: "localStorage",
    purpose:
      "Stores user's preferred case difficulty level for adaptive learning.",
    category: "Functional (Preferences)",
    duration: "Persistent until changed or browser data cleared.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
  {
    name: "rx-notification-preference",
    type: "localStorage",
    purpose:
      "Stores user's preference for in-app notifications (toast visibility, update prompts).",
    category: "Functional (Preferences)",
    duration: "Persistent until changed or browser data cleared.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
  {
    name: "rx-reduced-motion",
    type: "localStorage",
    purpose:
      "Stores user's preference for reduced motion (respects prefers-reduced-motion media query override).",
    category: "Functional (Accessibility)",
    duration: "Persistent until changed or browser data cleared.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
  {
    name: "rx-install-prompt-dismissed",
    type: "localStorage",
    purpose:
      "Records timestamp when user dismissed the PWA install prompt. Used to suppress prompt for 30 days.",
    category: "Functional (UX)",
    duration: "30 days from dismissal timestamp, then auto-expires.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
  {
    name: "rx-update-toast-dismissed",
    type: "sessionStorage",
    purpose:
      "Tracks if user dismissed the 'App update available' toast in current session to avoid re-showing.",
    category: "Functional (UX)",
    duration: "Current tab session only. Cleared on tab close.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
  {
    name: "rx-scroll-position-*",
    type: "sessionStorage",
    purpose:
      "Remembers scroll position on long pages (FAQ, About, Privacy, Terms) within a tab session for smooth navigation.",
    category: "Functional (UX)",
    duration: "Current tab session only. Cleared on tab close.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
  // Analytics (Opt-In Only)
  {
    name: "_ga, _ga_* (Firebase Analytics cookies)",
    type: "Cookie (HTTP)",
    purpose:
      "First-party analytics cookies set by Firebase Analytics Web SDK when user explicitly enables Analytics in Settings. Pseudonymous user identification, session tracking, event batching.",
    category: "Analytics (Opt-In Only)",
    duration:
      "_ga: 2 years (default Firebase). _ga_*: session/engagement based. Cleared on Analytics disable or browser cookie clear.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
  {
    name: "firebase:analytics:* (localStorage/IndexedDB)",
    type: "localStorage / IndexedDB",
    purpose:
      "Client-side event buffer and user pseudonymous ID for Firebase Analytics batching. Only created when Analytics is enabled in Settings.",
    category: "Analytics (Opt-In Only)",
    duration:
      "Events flushed periodically. Buffer cleared on Analytics disable. Pseudonymous ID reset on account deletion.",
    scope: "https://rx-challenger.vercel.app, https://imc-hub.github.io",
  },
];

export default function RxChallengerCookiesPage() {
  return (
    <PageLayout>
      <WebPageStructuredData
        title="Rx Challenger Cookies Policy"
        description="Read the Rx Challenger Cookies Policy covering cookies, local storage, session storage, IndexedDB, Cache API, Firebase persistence, and your choices. GDPR, CCPA, ePrivacy compliant."
        url={PAGE_URL}
        breadcrumb={[
          { name: "Home", item: SITE_URL },
          {
            name: "Digital Solutions & Technology",
            item: `${SITE_URL}/digital-solutions`,
          },
          {
            name: "Rx Challenger",
            item: `${SITE_URL}/digital-solutions/rx-challenger`,
          },
          { name: "Cookies Policy", item: PAGE_URL },
        ]}
      />

      <section
        aria-label="Cookies policy"
        className="bg-imc-navy py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-imc-gold/20 bg-imc-gold/5 px-4 py-1.5 backdrop-blur-sm mb-4">
              <span className="text-xs font-semibold text-imc-gold tracking-wide">
                Rx Challenger — Cookies Policy
              </span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Cookies Policy
            </h1>
            <p className="mt-4 text-sm text-slate-400">
              Last Updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-base leading-relaxed text-muted-foreground mb-8">
            This Cookies Policy explains how Rx Challenger uses cookies, local
            storage, session storage, IndexedDB, and the Service Worker Cache
            API on the product website and Progressive Web App. It covers what
            we store, why, how long, and your choices.
          </p>

          <div className="space-y-12">
            {sections.map((section) => (
              <div key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                  {section.title}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.content.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm leading-relaxed text-muted-foreground sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Storage Inventory Table — rendered only for section 4 */}
                {section.id === "detailed-table" && (
                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full min-w-[800px] border-collapse rounded-xl border border-border/60">
                      <caption className="sr-only">
                        Detailed storage inventory table listing storage key,
                        type, purpose, category, duration, and scope
                      </caption>
                      <thead>
                        <tr className="border-b border-border/60 bg-secondary/30">
                          {storageTableColumns.map((col) => (
                            <th
                              key={col.key}
                              scope="col"
                              className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                            >
                              {col.label}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {storageTableRows.map((row, rowIdx) => (
                          <tr
                            key={rowIdx}
                            className="border-b border-border/40 last:border-b-0 hover:bg-white/[0.02]"
                          >
                            <td className="px-3 py-2 text-xs font-mono text-white">
                              {row.name}
                            </td>
                            <td className="px-3 py-2 text-xs text-muted-foreground">
                              {row.type}
                            </td>
                            <td className="px-3 py-2 text-xs text-muted-foreground max-w-xs">
                              {row.purpose}
                            </td>
                            <td className="px-3 py-2 text-xs font-medium text-imc-gold/80">
                              {row.category}
                            </td>
                            <td className="px-3 py-2 text-xs text-muted-foreground">
                              {row.duration}
                            </td>
                            <td className="px-3 py-2 text-xs text-muted-foreground">
                              {row.scope}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p className="mt-3 text-xs italic text-muted-foreground/70">
                      This inventory reflects the implementation as of{" "}
                      {lastUpdated} based on code review of the Next.js static
                      export, Workbox 7 Service Worker, and Firebase Web SDK
                      integration. No third-party advertising, social, or
                      analytics cookies are set by default.
                    </p>
                  </div>
                )}
              </div>
            ))}

            {/* Navigation cards to other legal/support pages */}
            <div className="mt-16 pt-8 border-t border-white/[0.06]">
              <h3 className="text-lg font-semibold text-white mb-6">
                Support & Legal Resources
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <a
                  href="/digital-solutions/rx-challenger/about"
                  className="group rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-imc-gold/20 hover-lift"
                >
                  <p className="font-semibold text-white group-hover:text-imc-gold transition-colors">
                    About Rx Challenger
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Learn about the application, mission, and team
                  </p>
                </a>
                <a
                  href="/digital-solutions/rx-challenger/faq"
                  className="group rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-imc-gold/20 hover-lift"
                >
                  <p className="font-semibold text-white group-hover:text-imc-gold transition-colors">
                    FAQ
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Frequently asked questions about Rx Challenger
                  </p>
                </a>
                <a
                  href="/digital-solutions/rx-challenger/contact"
                  className="group rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-imc-gold/20 hover-lift"
                >
                  <p className="font-semibold text-white group-hover:text-imc-gold transition-colors">
                    Contact Support
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Get help, report bugs, or request features
                  </p>
                </a>
                <a
                  href="/digital-solutions/rx-challenger/privacy"
                  className="group rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-imc-gold/20 hover-lift"
                >
                  <p className="font-semibold text-white group-hover:text-imc-gold transition-colors">
                    Privacy Policy
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    How we collect, use, and protect your data
                  </p>
                </a>
                <a
                  href="/digital-solutions/rx-challenger/terms"
                  className="group rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-imc-gold/20 hover-lift"
                >
                  <p className="font-semibold text-white group-hover:text-imc-gold transition-colors">
                    Terms of Service
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Terms governing your use of Rx Challenger
                  </p>
                </a>
                <a
                  href="/digital-solutions/rx-challenger"
                  className="group rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-imc-gold/20 hover-lift"
                >
                  <p className="font-semibold text-white group-hover:text-imc-gold transition-colors">
                    Back to Rx Challenger
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Return to the product page
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
