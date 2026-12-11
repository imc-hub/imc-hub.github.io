import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/page-layout";
import { WebPageStructuredData } from "@/components/seo/structured-data";

const SITE_URL = "https://imc-hub.github.io";
const PAGE_URL = `${SITE_URL}/digital-solutions/rx-challenger/terms`;

export const metadata: Metadata = {
  title: "Rx Challenger Terms of Service",
  description:
    "Terms of Service for the Rx Challenger educational application developed by Intelligent Mastery Coaching (IMC). Governs the use of the Rx Challenger mobile and desktop application.",
  alternates: {
    canonical: "/digital-solutions/rx-challenger/terms",
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "IMC — Intelligent Mastery Coaching",
    title: "Rx Challenger Terms of Service",
    description:
      "Terms of Service for the Rx Challenger educational application developed by Intelligent Mastery Coaching (IMC).",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Rx Challenger Terms of Service — IMC Digital Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rx Challenger Terms of Service",
    description:
      "Terms of Service for the Rx Challenger educational application developed by Intelligent Mastery Coaching (IMC).",
    images: [`${SITE_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const lastUpdated = "July 24, 2026";
const effectiveDate = "July 24, 2026";
const version = "1.0";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    content: [
      'These Terms of Service ("Terms", "Agreement") constitute a legally binding agreement between you ("User", "you", "your") and Intelligent Mastery Coaching ("IMC", "we", "us", "our") governing your access to and use of the Rx Challenger application (the "App" or "Service").',
      "Rx Challenger is a free, gamified educational application designed for pharmacy graduates and professionals to master prescription reading through real-world, anonymized patient scenarios. The App is developed by Ahmed Ezzat and published under IMC's Digital Solutions & Technology unit.",
      "By downloading, installing, accessing, or using the App on any platform (Android, Windows, Linux, or Progressive Web App), you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree to these Terms, do not use the App.",
      "These Terms incorporate by reference our Privacy Policy (available at https://imc-hub.github.io/digital-solutions/rx-challenger/privacy), which describes how we collect, use, and protect your personal information.",
    ],
  },
  {
    id: "eligibility",
    title: "2. Eligibility",
    content: [
      "To use the App, you must:",
      "• Be at least 13 years of age (or the minimum age required by the laws of your country of residence, if higher);",
      "• Have the legal capacity to enter into a binding contract;",
      "• Not be a person barred from receiving services under the laws of the applicable jurisdiction (e.g., U.S. sanctions lists, EU restrictive measures);",
      "• Use the App only for its intended educational purpose — learning and practicing prescription interpretation.",
      "If you are using the App on behalf of an organization (e.g., a pharmacy, university, or training institution), you represent that you have the authority to bind that organization to these Terms.",
    ],
  },
  {
    id: "account-registration",
    title: "3. Account Registration",
    content: [
      "3.1 Account Creation",
      "Certain features of the App (cloud progress synchronization, leaderboards, cross-device access) require you to create an account. You may register using:",
      "• Email and password (managed via Firebase Authentication);",
      "• Google Sign-In (OAuth 2.0, if you choose this method).",
      "You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. You agree to notify us immediately at training.advisor@imc-hub.com if you suspect any unauthorized use of your account.",

      "3.2 Account Information",
      "When creating an account, you must provide accurate, current, and complete information. You agree to update your account information promptly if it changes. We reserve the right to suspend or terminate accounts that provide false or misleading information.",

      "3.3 Account Security",
      "We implement industry-standard security measures (scrypt password hashing via Firebase Auth, TLS 1.3 for all communications) to protect your credentials. However, you are responsible for choosing a strong password and not sharing it with third parties.",
    ],
  },
  {
    id: "user-responsibilities",
    title: "4. User Responsibilities",
    content: [
      "You are solely responsible for:",
      "• Your account credentials and all activity under your account;",
      "• Your use of the App in compliance with these Terms and all applicable laws;",
      "• The content of any feedback, suggestions, or bug reports you submit to us;",
      "• Ensuring that your use of the App does not violate any third-party rights or applicable regulations.",
    ],
  },
  {
    id: "acceptable-use",
    title: "5. Acceptable Use",
    content: [
      "You agree not to:",
      "• Use the App for any unlawful purpose or in violation of any applicable law or regulation;",
      "• Attempt to reverse engineer, decompile, disassemble, or derive the source code of the App (except to the extent expressly permitted by applicable law);",
      "• Attempt to gain unauthorized access to the App, its servers, databases, or other users' accounts;",
      "• Interfere with or disrupt the App's operation, including through the use of bots, scripts, scrapers, or automated tools;",
      "• Use the App to transmit malware, viruses, or any harmful code;",
      "• Impersonate another user or entity, or falsely state your affiliation;",
      "• Use the App's leaderboard or social features for harassment, hate speech, or abusive behavior;",
      "• Modify, adapt, translate, or create derivative works based on the App;",
      "• Remove, obscure, or alter any proprietary notices (copyright, trademark, patent) in the App;",
      "• Rent, lease, sublicense, distribute, or transfer the App to any third party.",
      "We reserve the right to suspend or terminate your access to the App immediately, without prior notice, if we reasonably believe you have violated this section.",
    ],
  },
  {
    id: "intellectual-property",
    title: "6. Intellectual Property",
    content: [
      "6.1 Our Rights",
      'The App, including its software, code, design, graphics, text, educational content (prescription cases, tooltips, patient histories, diagnoses), gamification systems, logos, trademarks, and all other intellectual property ("IMC Content"), is owned by IMC and its licensors and is protected by Egyptian copyright law, international copyright treaties, and other intellectual property laws.',
      "All rights not expressly granted to you are reserved by IMC.",

      "6.2 Educational Content",
      "The anonymized prescription cases, patient histories, chief complaints, diagnoses, and lab values included in the App are original educational content created by IMC (developed by Ahmed Ezzat, clinical pharmacist) or derived from publicly available medical knowledge that is not subject to copyright protection. These materials are provided for educational and training purposes only.",

      "6.3 Your Content",
      "You retain ownership of any feedback, suggestions, or bug reports you voluntarily submit to us. However, by submitting such content, you grant IMC a worldwide, perpetual, irrevocable, royalty-free, sublicensable license to use, reproduce, modify, adapt, publish, and distribute it for any purpose, including improving the App, without compensation to you.",

      "6.4 User-Generated Data",
      'Your learning progress, gamification statistics (badges, XP, streaks, leaderboard rankings), and preferences ("User Data") are generated through your use of the App. You own your User Data. We process it as described in our Privacy Policy. You may request export or deletion of your User Data at any time (see Privacy Policy Section 10).',
    ],
  },
  {
    id: "license",
    title: "7. License to Use the Application",
    content: [
      "Subject to your compliance with these Terms, IMC grants you a limited, non-exclusive, non-transferable, revocable license to:",
      "• Download, install, and use the App on devices you own or control (Android, Windows, Linux);",
      "• Access and use the Progressive Web App version via a supported web browser;",
      "• Use the App solely for your personal, non-commercial educational purposes.",
      "This license does not grant you ownership of the App or any IMC Content. You may not sublicense, sell, rent, lease, distribute, or commercially exploit the App.",
      "The App is provided free of charge. There are no in-app purchases, subscriptions, or premium tiers. If you paid for the App through any third party, you were defrauded — please request a refund from that party and report it to us.",
    ],
  },
  {
    id: "educational-disclaimer",
    title: "8. Educational Disclaimer",
    content: [
      "IMPORTANT: Rx Challenger is an educational and training application. It is NOT a substitute for professional clinical judgment, licensed pharmacist supervision, or formal pharmacy education.",
      "",
      "• The prescription cases, patient scenarios, drug information, dosages, and clinical data in the App are anonymized, fictionalized, or simplified for educational purposes. They may not reflect current clinical guidelines, local regulations, or real-world complexity.",
      "• The App does not provide medical advice, diagnosis, treatment recommendations, or pharmacy dispensing guidance.",
      "• You should not rely on the App for making clinical decisions in actual patient care. Always consult authoritative references (e.g., national formularies, clinical guidelines, supervising pharmacist) in professional practice.",
      "• IMC, its developers, and affiliates disclaim all liability for any errors, omissions, or inaccuracies in the educational content, and for any actions taken based on the App's content.",
      "• The App's gamification elements (leaderboards, badges, XP) are motivational tools only and do not constitute certification, competency assessment, or professional qualification.",
      "",
      "By using the App, you acknowledge and accept this disclaimer.",
    ],
  },
  {
    id: "availability",
    title: "9. Availability of Services",
    content: [
      "We strive to keep the App available 24/7, but do not guarantee uninterrupted or error-free access. The App may be temporarily unavailable due to:",
      "• Scheduled maintenance (we will endeavor to provide advance notice via in-app notification);",
      "• Emergency security patches or critical bug fixes;",
      "• Third-party service outages (Firebase, Google Play Services, GitHub Pages, Vercel);",
      "• Force majeure events beyond our reasonable control.",
      "We may modify, suspend, or discontinue any feature of the App at any time, with or without notice. We will not be liable for any loss of access to features, including leaderboard rankings or cloud-synced progress, during downtime.",
      "If we discontinue the App entirely, we will provide at least 30 days' notice via in-app notification and the website, and will provide a method for you to export your User Data before shutdown.",
    ],
  },
  {
    id: "updates",
    title: "10. Updates and Changes to the Application",
    content: [
      "We may release updates to the App (bug fixes, new cases, feature improvements, security patches) through the Google Play Store, GitHub Releases, or automatic PWA updates.",
      "• Android: Updates are delivered via Google Play Store. You may need to accept updated permissions.",
      "• Windows/Linux: Updates are available via GitHub Releases; automatic update checking is not currently implemented.",
      "• PWA: Updates are applied automatically when you reload the App (Service Worker cache refresh).",
      "By using the App, you agree to receive such updates automatically. If an update materially changes these Terms, we will notify you per Section 17.",
      "We are not obligated to provide updates, support, or backward compatibility for older App versions.",
    ],
  },
  {
    id: "third-party",
    title: "11. Third-Party Services",
    content: [
      "The App integrates with the following third-party services. Your use of these services is subject to their respective terms and privacy policies:",
      "",
      "• Firebase (Google LLC): Authentication, Firestore database, Crashlytics, Analytics (opt-in). Terms: https://firebase.google.com/terms",
      "• Google Play Services (Android): Sign-In, Play Games Services (leaderboards/achievements, opt-in), Licensing. Terms: https://play.google.com/about/developer-distribution-agreement.html",
      "• Google Play Store (Android distribution): Subject to Google Play Terms of Service.",
      "• GitHub (Windows/Linux distribution): Subject to GitHub Terms of Service.",
      "• Vercel (PWA hosting): Subject to Vercel Terms of Service.",
      "",
      "We are not responsible for the availability, functionality, or data practices of these third-party services. Disputes with third-party providers should be directed to them.",
    ],
  },
  {
    id: "user-content",
    title: "12. User Content and Conduct",
    content: [
      "The App includes optional social features: public leaderboards (opt-in) and public display of your display name and badges if you choose to participate.",
      "",
      "• You are solely responsible for your display name and any information you choose to make public via leaderboards.",
      "• Do not use offensive, defamatory, harassing, or illegal content as your display name.",
      "• We reserve the right to remove or modify any user content that violates these Terms, and to suspend leaderboard access for violations.",
      "• Leaderboard rankings are based on in-app performance metrics (XP, completed cases, accuracy). We do not manually manipulate rankings.",
      "",
      "The App does not support user-to-user messaging, forums, or user-generated prescription cases.",
    ],
  },
  {
    id: "privacy",
    title: "13. Privacy",
    content: [
      "Your privacy is important to us. Our Privacy Policy (https://imc-hub.github.io/digital-solutions/rx-challenger/privacy) explains how we collect, use, disclose, and protect your personal information when you use the App.",
      "By using the App, you consent to the collection and use of your information as described in the Privacy Policy.",
      "Key points:",
      "• We collect account info (email, display name), usage/progress data, device info, and crash logs.",
      "• Data is stored in Firebase (Google Cloud) with encryption in transit (TLS 1.3) and at rest (AES-256).",
      "• We do not sell your data. We do not use advertising SDKs.",
      "• You have rights to access, rectify, delete, and port your data (see Privacy Policy Section 10).",
    ],
  },
  {
    id: "disclaimer",
    title: "14. Disclaimer of Warranties",
    content: [
      'THE APP IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:',
      "• IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT;",
      "• WARRANTIES THAT THE APP WILL BE UNINTERRUPTED, ERROR-FREE, SECURE, OR FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS;",
      "• WARRANTIES REGARDING THE ACCURACY, RELIABILITY, OR COMPLETENESS OF THE EDUCATIONAL CONTENT, LEADERBOARD DATA, OR SYNC FUNCTIONALITY;",
      "• WARRANTIES ARISING FROM COURSE OF DEALING, COURSE OF PERFORMANCE, OR USAGE OF TRADE.",
      "SOME JURISDICTIONS DO NOT ALLOW THE EXCLUSION OF IMPLIED WARRANTIES, SO THE ABOVE EXCLUSIONS MAY NOT APPLY TO YOU IN FULL. IN SUCH CASES, OUR LIABILITY IS LIMITED TO THE MAXIMUM EXTENT PERMITTED BY LAW.",
    ],
  },
  {
    id: "limitation",
    title: "15. Limitation of Liability",
    content: [
      "TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW:",
      "",
      "• IMC, ITS DEVELOPERS, AFFILIATES, OFFICERS, EMPLOYEES, AND AGENTS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES (INCLUDING LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES) ARISING OUT OF OR RELATED TO YOUR USE OF OR INABILITY TO USE THE APP, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.",
      "• OUR TOTAL AGGREGATE LIABILITY FOR ANY CLAIMS ARISING OUT OF OR RELATED TO THESE TERMS OR THE APP SHALL NOT EXCEED THE AMOUNT YOU PAID FOR THE APP (WHICH IS ZERO, AS THE APP IS FREE).",
      "• THE FOREGOING LIMITATIONS APPLY REGARDLESS OF THE LEGAL THEORY (CONTRACT, TORT, NEGLIGENCE, STRICT LIABILITY, OR OTHERWISE) AND EVEN IF ANY REMEDY FAILS OF ITS ESSENTIAL PURPOSE.",
      "",
      "BECAUSE THE APP IS PROVIDED FREE OF CHARGE, YOU ACKNOWLEDGE THAT THE LIMITATIONS IN THIS SECTION ARE REASONABLE AND REFLECT THE ALLOCATION OF RISK AGREED TO BY THE PARTIES.",
    ],
  },
  {
    id: "indemnification",
    title: "16. Indemnification",
    content: [
      "You agree to defend, indemnify, and hold harmless IMC, its developers, affiliates, officers, employees, and agents from and against any and all claims, damages, obligations, losses, liabilities, costs, and expenses (including reasonable attorney fees) arising out of or related to:",
      "• Your use of the App in violation of these Terms;",
      "• Your violation of any third-party right (intellectual property, privacy, publicity);",
      "• Your user content (display name, leaderboard participation, feedback submissions);",
      "• Any claim that your use of the App caused harm to a third party.",
      "We reserve the right to assume the exclusive defense and control of any matter subject to indemnification by you, and you will cooperate with us in asserting any available defenses.",
    ],
  },
  {
    id: "termination",
    title: "17. Termination of Access",
    content: [
      "17.1 Termination by You",
      "You may stop using the App at any time. To delete your account and associated data, follow the process in the Privacy Policy (Section 11: Account Deletion).",
      "",
      "17.2 Termination by Us",
      "We may suspend or terminate your access to the App, or delete your account, if we reasonably believe:",
      "• You have materially breached these Terms;",
      "• Your account has been inactive for 24 consecutive months;",
      "• Your use of the App poses a security risk or legal liability;",
      "• We are required to do so by law or court order.",
      "We will provide notice via email (to your registered address) or in-app notification before termination, except where immediate action is required for security or legal compliance.",
      "",
      "17.3 Effect of Termination",
      "Upon termination:",
      "• Your license to use the App ends immediately;",
      "• Your account and User Data will be deleted per the Privacy Policy retention schedule;",
      "• Sections 6, 8, 13, 14, 15, 16, 18, 19, 20, and 21 survive termination.",
    ],
  },
  {
    id: "governing-law",
    title: "18. Governing Law",
    content: [
      "These Terms are governed by and construed in accordance with the laws of the Arab Republic of Egypt, without regard to its conflict of laws principles.",
      "",
      "For users in the European Economic Area: You may also bring claims in your country of residence under applicable consumer protection laws.",
      "",
      "For users in the United States: These Terms are governed by the laws of the State of Delaware (as the state of incorporation for any U.S. entity), without regard to conflict of laws principles.",
      "",
      "Disputes arising from these Terms shall be resolved as follows:",
      "• First, by good-faith negotiation between the parties;",
      "• If unresolved within 30 days, by binding arbitration under the rules of the Cairo Regional Centre for International Commercial Arbitration (CRCICA), conducted in English, in Cairo, Egypt;",
      "• Notwithstanding the above, either party may seek injunctive relief in any court of competent jurisdiction to protect intellectual property rights or prevent data misuse.",
    ],
  },
  {
    id: "changes",
    title: "19. Changes to the Terms",
    content: [
      "We may update these Terms from time to time to reflect changes in the App, legal requirements, or our practices.",
      "",
      "• Material changes will be communicated via in-app notification and/or email to your registered address at least 30 days before the effective date.",
      '• The "Last Updated" date at the top of this page will be revised.',
      "• Your continued use of the App after the effective date constitutes acceptance of the updated Terms.",
      "• If you do not agree to the updated Terms, you must stop using the App and may delete your account.",
      "",
      "We encourage you to review these Terms periodically. The current version is always available at https://imc-hub.github.io/digital-solutions/rx-challenger/terms and linked from within the App's Settings screen.",
    ],
  },
  {
    id: "contact",
    title: "20. Contact Information",
    content: [
      "If you have questions, concerns, or requests regarding these Terms of Service, please contact us:",
      "",
      "Data Controller: Intelligent Mastery Coaching (IMC)",
      "Developer: Ahmed Ezzat",
      "Email: training.advisor@imc-hub.com",
      'Subject line: "Terms of Service — Rx Challenger"',
      "Mailing Address: IMC Inc., Attn: Legal, Giza, Egypt",
      "",
      "We aim to respond to all inquiries within 30 days.",
    ],
  },
  {
    id: "general",
    title: "21. General Provisions",
    content: [
      "21.1 Entire Agreement",
      "These Terms, together with the Privacy Policy, constitute the entire agreement between you and IMC regarding the App and supersede all prior agreements.",
      "",
      "21.2 Severability",
      "If any provision of these Terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary so that the remaining provisions remain in full force and effect.",
      "",
      "21.3 Waiver",
      "Our failure to enforce any right or provision of these Terms will not be considered a waiver of that right or provision.",
      "",
      "21.4 Assignment",
      "You may not assign or transfer these Terms or your rights hereunder without our prior written consent. We may assign these Terms freely (e.g., in a merger, acquisition, or asset sale).",
      "",
      "21.5 No Agency",
      "No agency, partnership, joint venture, or employment relationship is created by these Terms.",
      "",
      "21.6 Language",
      "These Terms are originally written in English. Translations are provided for convenience only; the English version controls in case of discrepancy.",
    ],
  },
];

export default function RxChallengerTermsPage() {
  return (
    <PageLayout>
      <WebPageStructuredData
        title="Rx Challenger Terms of Service"
        description="Terms of Service for the Rx Challenger educational application developed by Intelligent Mastery Coaching (IMC). Governs the use of the Rx Challenger mobile and desktop application."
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
          { name: "Terms of Service", item: PAGE_URL },
        ]}
      />
      <section
        aria-label="Terms of service"
        className="bg-imc-navy py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-imc-gold/20 bg-imc-gold/5 px-4 py-1.5 backdrop-blur-sm mb-4">
              <span className="text-xs font-semibold text-imc-gold tracking-wide">
                Rx Challenger — Terms of Service
              </span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Terms of Service
            </h1>
            <div className="mt-4 flex flex-col items-center justify-center gap-2 text-sm text-slate-400">
              <p>
                Version {version} • Effective: {effectiveDate}
              </p>
              <p>Last Updated: {lastUpdated}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate max-w-none">
            <p className="text-base leading-relaxed text-muted-foreground mb-8">
              These Terms of Service govern your use of the Rx Challenger
              educational application. Please read them carefully before using
              the App. By using the App, you agree to these Terms.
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
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
