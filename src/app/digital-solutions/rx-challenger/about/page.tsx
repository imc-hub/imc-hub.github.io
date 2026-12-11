import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/page-layout";
import { WebPageStructuredData } from "@/components/seo/structured-data";

const SITE_URL = "https://imc-hub.github.io";
const PAGE_URL = `${SITE_URL}/digital-solutions/rx-challenger/about`;

export const metadata: Metadata = {
  title: "About Rx Challenger | IMC Digital Solutions",
  description:
    "Learn about Rx Challenger — a gamified educational application for pharmacy graduates and professionals to master prescription reading through real-world, anonymized patient scenarios. Developed by Intelligent Mastery Coaching (IMC).",
  alternates: {
    canonical: "/digital-solutions/rx-challenger/about",
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "IMC — Intelligent Mastery Coaching",
    title: "About Rx Challenger | IMC Digital Solutions",
    description:
      "Rx Challenger is a free, gamified educational application designed for pharmacy graduates and professionals to master prescription reading through real-world, anonymized patient scenarios.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "About Rx Challenger — IMC Digital Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Rx Challenger | IMC Digital Solutions",
    description:
      "Rx Challenger helps pharmacy graduates master prescription reading through gamified, real-world scenarios.",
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
    id: "what-is-rx-challenger",
    title: "What is Rx Challenger?",
    content: [
      "Rx Challenger is a free, gamified educational application designed for pharmacy graduates and professionals to master prescription reading and interpretation through real-world, anonymized patient scenarios.",
      "Developed by Ahmed Ezzat, a clinical pharmacist with a passion for improving pharmacy education, Rx Challenger is the flagship product of Intelligent Mastery Coaching (IMC)'s Digital Solutions & Technology unit — one of three business units within the IMC ecosystem.",
      "The application presents authentic yet anonymized prescriptions, carefully curated to reflect the most common diagnoses encountered in real pharmacy practice. Each case includes context-rich clinical data: patient history, chief complaints, diagnosis modules, and lab values — bridging the gap between academic knowledge and practical expertise.",
    ],
  },
  {
    id: "mission",
    title: "Mission",
    content: [
      "Our mission is to empower pharmacy graduates and professionals worldwide with the practical skills and confidence to excel in their careers by providing accessible, high-quality, scenario-based prescription interpretation training — completely free of charge.",
      "We believe that the transition from pharmacy education to professional practice should not be a barrier. Every graduate deserves the tools to build competence, reduce errors, and deliver better patient care from day one.",
    ],
  },
  {
    id: "why-created",
    title: "Why It Was Created",
    content: [
      "Rx Challenger was born from a critical observation: pharmacy graduates often excel in theoretical knowledge but struggle with real-world prescription interpretation. The gap between academic curricula and daily pharmacy practice — reading handwritten prescriptions, understanding clinical context, connecting diagnoses to treatments — leads to preventable errors, reduced confidence, and slower career progression.",
      "Ahmed Ezzat, the developer and a practicing clinical pharmacist, experienced this gap firsthand and saw it repeatedly in new hires. Existing resources were either too academic, lacked clinical context, or were behind paywalls. Rx Challenger was built to close this gap: free, practical, clinically grounded, and engaging through gamification.",
    ],
  },
  {
    id: "target-audience",
    title: "Target Audience",
    content: [
      "Rx Challenger is designed for:",
      "• Pharmacy graduates and recent alumni seeking to bridge the theory-practice gap",
      "• New pharmacy hires undergoing onboarding and training",
      "• Pharmacy managers and preceptors looking for effective training tools",
      "• Senior pharmacists wanting a structured refresher on prescription interpretation",
      "• Pharmacy students preparing for licensure exams and internships",
      "• Product managers and professionals in pharmacy-adjacent fields seeking domain knowledge",
      "The adaptive difficulty ensures the right challenge level for every skill stage — from novice to expert.",
    ],
  },
  {
    id: "core-features",
    title: "Core Features",
    content: [
      "1. Real, Anonymized Prescriptions: Authentic prescription cases carefully anonymized to protect patient privacy while preserving clinical realism. Cases cover the most common diagnoses in community and hospital pharmacy practice.",
      "2. Cloud Progress Saving: Create a free account (email/password or Google Sign-In) to securely synchronize your learning progress, badges, streaks, and leaderboard rankings across all your devices — Android, Windows, Linux, and Web (PWA). Data is encrypted in transit (TLS 1.3) and at rest (AES-256) via Firebase.",
      "3. Tooltip Assistance: Decode complex prescriptions with context-specific help. Tooltips reveal drug names, dosages, frequencies, and instructions with clinical explanations.",
      "4. Patient History Module: Each case includes a brief, relevant medical history — chronic conditions, past medications, surgeries, allergies, and other critical factors that influence prescription decisions.",
      "5. Chief Complaints Module: Clear, bulleted summaries of why the patient sought medical attention, mimicking real-world clinical presentation.",
      "6. Diagnosis Module: The doctor's diagnosis based on history, symptoms, and lab results — bridging the gap between condition and prescribed treatment.",
      "7. Gamified Learning: Earn badges, accumulate experience points (XP), maintain daily streaks, and compete on opt-in public leaderboards. Gamification is designed to reinforce learning habits, not distract from education.",
      "8. Progress Analytics: Detailed performance tracking across prescription categories, error pattern analysis, and improvement trends over time.",
      "9. Cross-Platform: Native Android app (Google Play), Windows desktop application, Linux desktop application (x86_64), and a Progressive Web App (PWA) installable on any modern browser — all with feature parity.",
    ],
  },
  {
    id: "gamified-learning",
    title: "Gamified Learning Approach",
    content: [
      "Rx Challenger uses evidence-based gamification principles to sustain engagement and reinforce learning:",
      "• Badges: Awarded for milestones (cases completed, accuracy thresholds, streak achievements, category mastery). Each badge represents a verifiable skill milestone.",
      "• Experience Points (XP): Earned per case based on accuracy, speed, and hint usage. XP reflects cumulative learning effort.",
      "• Streaks: Daily practice streaks encourage consistent habit formation — the single strongest predictor of skill retention.",
      "• Leaderboards: Opt-in public leaderboards allow friendly competition. Rankings are based purely on in-app performance metrics (XP, completed cases, accuracy). No manual manipulation occurs.",
      "• Adaptive Difficulty: Case difficulty adjusts based on your performance, ensuring you're always in the zone of proximal development — challenged but not overwhelmed.",
      "All gamification elements are optional. The core learning experience is fully accessible without participating in leaderboards or social features.",
    ],
  },
  {
    id: "progress-tracking",
    title: "Progress Tracking",
    content: [
      "Rx Challenger provides comprehensive progress tracking to help you understand your strengths and target areas for improvement:",
      "• Category Performance: Breakdown by diagnosis category (cardiovascular, endocrine, infectious disease, respiratory, etc.)",
      "• Error Pattern Analysis: Identification of recurring mistake types — drug name confusion, dosage calculation errors, frequency misinterpretation, route errors.",
      "• Improvement Trends: Visual progress over time — accuracy rates, average time per case, hint dependency reduction.",
      "• Mastery Levels: Per-category mastery indicators (Novice → Apprentice → Competent → Proficient → Expert) based on consistency and accuracy.",
      "• Exportable Reports: Generate JSON/CSV summaries of your progress for personal records or sharing with preceptors/mentors (coming in v1.2).",
      "All progress data is yours. You own your learning data and can request export or deletion at any time per our Privacy Policy.",
    ],
  },
  {
    id: "educational-value",
    title: "Educational Value",
    content: [
      "Rx Challenger is designed with pedagogical rigor:",
      "• Scenario-Based Learning: Each case is a complete clinical vignette — not just a prescription in isolation. Context improves retention and transfer to practice.",
      "• Spaced Repetition: Case scheduling incorporates spacing effects to optimize long-term retention.",
      "• Immediate Feedback: Instant correctness feedback with explanations reinforces correct mental models and corrects misconceptions before they solidify.",
      "• Clinical Reasoning: The diagnosis and patient history modules train the critical skill of connecting prescriptions to clinical reasoning — not just pattern matching.",
      "• Safe Practice Environment: Make mistakes on anonymized cases without patient harm. Build confidence before real-world dispensing.",
      "IMPORTANT: Rx Challenger is an educational and training application. It is NOT a substitute for professional clinical judgment, licensed pharmacist supervision, or formal pharmacy education. The cases are anonymized, fictionalized, or simplified for educational purposes and may not reflect current clinical guidelines or local regulations. See our Terms of Service Section 8 (Educational Disclaimer) for the full disclaimer.",
    ],
  },
  {
    id: "technology-stack",
    title: "Technology Stack",
    content: [
      "Rx Challenger is built with modern, production-grade technologies:",
      "• Mobile (Android): Kotlin, Jetpack Compose, Firebase SDK (Auth, Firestore, Crashlytics, Analytics), Google Play Services (Sign-In, Play Games Services)",
      "• Desktop (Windows/Linux): Kotlin Multiplatform / Compose Multiplatform, sharing business logic and UI with Android",
      "• Progressive Web App: React 19, Next.js 16 (static export), TypeScript, Tailwind CSS v4, Workbox 7 (Service Worker), deployed on Vercel",
      "• Backend & Sync: Firebase Authentication (email/password, Google OAuth 2.0), Cloud Firestore (real-time sync, offline-first), Firebase Crashlytics, Firebase Analytics (opt-in)",
      "• Security: TLS 1.3 for all network traffic, scrypt password hashing (cost factor 14 via Firebase Auth), AES-256 encryption at rest (Google Cloud), certificate pinning for Firebase endpoints",
      "• Distribution: Google Play Store (Android), GitHub Releases (Windows/Linux), Vercel (PWA)",
    ],
  },
  {
    id: "supported-platforms",
    title: "Supported Platforms",
    content: [
      "Rx Challenger runs natively on:",
      "• Android: Android 8.0 (API 26) or higher. Download from Google Play Store. Optimized for phones and tablets.",
      "• Windows: Windows 10/11 (x64). Download installer from GitHub Releases. No installer administrative privileges required for user-level installation.",
      "• Linux: Any modern distribution with glibc 2.28+ (x86_64). AppImage or native binary from GitHub Releases. Tested on Ubuntu 20.04+, Fedora 35+, Arch, Debian 11+.",
      "• Progressive Web App: Any modern browser (Chrome 90+, Firefox 88+, Safari 15+, Edge 90+). Installable, works offline after first load. Access at https://rx-challenger.vercel.app",
      "Feature parity is maintained across all platforms. Cloud sync requires an account and internet connection; local progress is always saved on-device.",
    ],
  },
  {
    id: "future-roadmap",
    title: "Future Roadmap",
    content: [
      "We are continuously improving Rx Challenger based on user feedback and educational research. Planned enhancements include:",
      "• In-app account deletion (v1.2, target Q3 2026) — currently available via email request",
      "• Expanded case library: 500+ prescriptions across additional specialties (oncology, pediatrics, critical care, veterinary)",
      "• Instructor dashboard for pharmacy preceptors and educators to assign cases and monitor trainee progress",
      "• Offline-first PWA with full background sync",
      "• Multi-language support (Arabic, Spanish, French — starting with UI localization)",
      "• Accessibility enhancements: screen reader optimization, high-contrast mode, dyslexia-friendly font option",
      "• Advanced analytics: cohort comparisons, benchmarking against peer groups (opt-in, anonymized)",
      "• Integration with pharmacy school LMS platforms (LTI 1.3)",
      "The roadmap is community-driven. Feature requests and bug reports are welcome at RxChallenger.app@gmail.com.",
    ],
  },
  {
    id: "about-imc",
    title: "About Intelligent Mastery Coaching (IMC)",
    content: [
      "Intelligent Mastery Coaching (IMC) is a tech-enabled ecosystem that builds human potential through three business units:",
      "1. Corporate & Business Training (/academy): AI for Freelance — From Zero to Freelance Ready, Business Readiness Track, and custom corporate upskilling programs.",
      "2. Athletic Performance (OCTRI): Evidence-based training methodology for Olympic and elite athletes, focusing on injury prevention, performance optimization, and long-term athletic development.",
      "3. Digital Solutions & Technology (/digital-solutions): Building EdTech platforms and mobile learning applications on real-world case simulations and applied learning methodologies. Rx Challenger is our flagship Digital Solution.",
      "IMC was founded on the principle that mastery comes from intelligent practice — structured, contextual, and progressive. Whether in pharmacy, business, or athletics, our methodology bridges the gap between knowledge and competent performance.",
      "Developer: Ahmed Ezzat (Clinical Pharmacist, Founder of IMC)",
      "Contact: training.advisor@imc-hub.com",
      "Website: https://imc-hub.github.io/",
    ],
  },
];

export default function RxChallengerAboutPage() {
  return (
    <PageLayout>
      <WebPageStructuredData
        title="About Rx Challenger"
        description="Learn about Rx Challenger — a gamified educational application for pharmacy graduates and professionals to master prescription reading through real-world, anonymized patient scenarios. Developed by Intelligent Mastery Coaching (IMC)."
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
          { name: "About", item: PAGE_URL },
        ]}
      />
      <section
        aria-label="About Rx Challenger"
        className="bg-imc-navy py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-imc-gold/20 bg-imc-gold/5 px-4 py-1.5 backdrop-blur-sm mb-4">
              <span className="text-xs font-semibold text-imc-gold tracking-wide">
                Rx Challenger — About
              </span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              About Rx Challenger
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
            Rx Challenger is a free, gamified educational application developed
            by Intelligent Mastery Coaching (IMC) to help pharmacy graduates and
            professionals master prescription reading through real-world,
            anonymized patient scenarios.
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
              </div>
            ))}

            {/* Navigation cards to other legal/support pages */}
            <div className="mt-16 pt-8 border-t border-white/[0.06]">
              <h3 className="text-lg font-semibold text-white mb-6">
                Support & Legal Resources
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                  href="/digital-solutions/rx-challenger/cookies"
                  className="group rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-imc-gold/20 hover-lift"
                >
                  <p className="font-semibold text-white group-hover:text-imc-gold transition-colors">
                    Cookies Policy
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    How we use cookies and browser storage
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
