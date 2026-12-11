import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/page-layout";
import { WebPageStructuredData } from "@/components/seo/structured-data";

const SITE_URL = "https://imc-hub.github.io";
const PAGE_URL = `${SITE_URL}/digital-solutions/rx-challenger/privacy`;

export const metadata: Metadata = {
  title: "Rx Challenger Privacy Policy",
  description:
    "Privacy Policy for the Rx Challenger Android application developed by Intelligent Mastery Coaching (IMC). Learn how we collect, use, and protect your personal data in compliance with GDPR, CCPA, LGPD, and POPIA.",
  alternates: {
    canonical: "/digital-solutions/rx-challenger/privacy",
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "IMC — Intelligent Mastery Coaching",
    title: "Rx Challenger Privacy Policy",
    description:
      "Privacy Policy for the Rx Challenger Android application developed by Intelligent Mastery Coaching (IMC).",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Rx Challenger Privacy Policy — IMC Digital Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rx Challenger Privacy Policy",
    description:
      "Privacy Policy for the Rx Challenger Android application developed by Intelligent Mastery Coaching (IMC).",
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
    id: "introduction",
    title: "1. Introduction",
    content: [
      'This Privacy Policy governs the collection, use, disclosure, and protection of personal information by Intelligent Mastery Coaching ("IMC," "we," "us," or "our") in connection with the Rx Challenger mobile application (the "App").',
      "Rx Challenger is a free, gamified educational application designed for pharmacy graduates and professionals to master prescription reading through real-world, anonymized patient scenarios. The App is developed by Ahmed Ezzat and published under IMC's Digital Solutions & Technology unit.",
      "By downloading, installing, accessing, or using the App, you agree to the practices described in this Privacy Policy. If you do not agree with this policy, please do not use the App.",
      "This policy complies with the General Data Protection Regulation (GDPR), the California Consumer Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA), Brazil's Lei Geral de Proteção de Dados (LGPD), and South Africa's Protection of Personal Information Act (POPIA).",
    ],
  },
  {
    id: "scope",
    title: "2. Scope and Applicability",
    content: [
      'This Privacy Policy applies to all users of the Rx Challenger Android application (package name: com.pharmacycafe.goodrx), the Windows desktop application, the Linux desktop application, and the Progressive Web App (PWA) available at https://rx-challenger.vercel.app (collectively, the "Platforms").',
      "This policy does not apply to third-party websites, services, or applications that may be linked from within the App, including the Google Play Store, GitHub download pages, or external websites referenced in the App. We encourage you to review the privacy policies of those third parties.",
    ],
  },
  {
    id: "information-collected",
    title: "3. Information We Collect",
    content: [
      "3.1 Account and Profile Information",
      "When you create an account or sign in to use cloud progress saving, we collect:",
      "• Email address (used as your account identifier and for account recovery)",
      "• Display name (chosen by you, visible on leaderboards if you opt in)",
      "• Authentication credentials (securely hashed password or OAuth token from Google Sign-In)",
      "• Profile preferences (language, notification settings, difficulty preferences)",
      "",
      "3.2 Usage and Progress Data",
      "To provide the core learning experience and gamification features, we collect:",
      "• Prescription attempt records (case ID, correctness, time spent, hints used)",
      "• Learning progress (completed cases, mastery levels, skill categories)",
      "• Gamification data (badges earned, leaderboard rankings, streak counts, experience points)",
      "• Session analytics (app opens, session duration, feature usage, error events)",
      "",
      "3.3 Device and Technical Information",
      "Automatically collected when you use the App:",
      "• Device model, operating system version, and platform (Android, Windows, Linux, Web)",
      "• App version and build number",
      "• Unique device identifier (Android ID on Android; anonymized hardware ID on desktop)",
      "• IP address (collected transiently for request routing and security; not stored long-term)",
      "• Crash reports and diagnostic logs (via Firebase Crashlytics) including stack traces, device state, and error context",
      "• Network information (connection type, carrier on mobile)",
      "",
      "3.4 Cloud Synchronization Data",
      "When you enable cloud progress saving, the following data is synchronized to our backend (Firebase):",
      "• Your account profile and preferences",
      "• All usage and progress data described in Section 3.2",
      "• Timestamps of last sync and device identifiers for conflict resolution",
      "This data is encrypted in transit (TLS 1.3) and at rest (AES-256).",
      "",
      "3.5 Information We Do NOT Collect",
      "For clarity, Rx Challenger does NOT collect:",
      "• Precise geolocation (GPS, fine location)",
      "• Contacts, call logs, SMS, or phone state",
      "• Camera, microphone, or sensor data",
      "• Payment or financial information (the App is completely free with no in-app purchases)",
      "• Advertising identifiers (AAID/IDFA) for ad targeting",
      "• Biometric data",
      "• Health or medical data beyond the anonymized educational case content provided by the App",
    ],
  },
  {
    id: "android-permissions",
    title: "4. Android Permissions Requested",
    content: [
      "The Android version of Rx Challenger requests the following permissions, each with a specific, limited purpose:",
      "",
      "• INTERNET (android.permission.INTERNET) — Required for all network communication: downloading case content, syncing progress to Firebase, authentication, leaderboard retrieval, and crash reporting. The App cannot function without this permission.",
      "• ACCESS_NETWORK_STATE (android.permission.ACCESS_NETWORK_STATE) — Used to detect connectivity status (Wi‑Fi, mobile, offline) so the App can queue sync operations for when a connection is available and show appropriate offline messaging.",
      "• ACCESS_WIFI_STATE (android.permission.ACCESS_WIFI_STATE) — Used in conjunction with network state detection to optimize sync scheduling and avoid metered-data transfers when the user has not enabled background data usage.",
      "• FOREGROUND_SERVICE (android.permission.FOREGROUND_SERVICE) — Used on Android 14+ to reliably perform background synchronization of learning progress when the App is not in the foreground, ensuring your progress is saved across devices.",
      "• FOREGROUND_SERVICE_DATA_SYNC (android.permission.FOREGROUND_SERVICE_DATA_SYNC) — Required on Android 14+ to declare the foreground service type as data synchronization.",
      "• RECEIVE_BOOT_COMPLETED (android.permission.RECEIVE_BOOT_COMPLETED) — Allows the App to re-register background sync jobs after a device reboot so your progress continues to sync without requiring you to open the App manually.",
      "",
      "We do NOT request: CAMERA, RECORD_AUDIO, READ_CONTACTS, ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION, READ_PHONE_STATE, READ_SMS, WRITE_EXTERNAL_STORAGE (scoped storage is used instead), BLUETOOTH, or any other permissions not listed above.",
      "",
      "You can review and revoke permissions at any time via Android Settings → Apps → Rx Challenger → Permissions. Revoking INTERNET or network state permissions will disable cloud sync and leaderboard features; local progress will still be saved on the device.",
    ],
  },
  {
    id: "how-we-use",
    title: "5. How We Use Your Information",
    content: [
      "We process your personal information for the following purposes:",
      "",
      "5.1 Service Delivery and Account Management",
      "• Create and maintain your account across Platforms",
      "• Authenticate you securely (email/password or Google Sign-In)",
      "• Synchronize your learning progress, preferences, and gamification state across devices",
      "• Deliver the educational content (anonymized prescription cases, tooltips, patient history modules)",
      "",
      "5.2 Personalization and Gamification",
      "• Adapt difficulty and case recommendations based on your performance",
      "• Calculate and display your leaderboard ranking (only if you opt in to public leaderboards)",
      "• Award badges, track streaks, and manage experience points",
      "",
      "5.3 Analytics and Improvement",
      "• Aggregate, anonymized analytics to understand feature usage, completion rates, and learning effectiveness",
      "• Crash reporting and diagnostics via Firebase Crashlytics to fix bugs and improve stability",
      "• A/B testing of educational content flows (opt-in, anonymized)",
      "",
      "5.4 Security and Fraud Prevention",
      "• Detect and prevent unauthorized access, credential stuffing, and abuse",
      "• Monitor for anomalous sync patterns that may indicate account compromise",
      "",
      "5.5 Communication",
      "• Send critical service notifications (security alerts, account changes, data breach notices)",
      "• Respond to your support inquiries sent to training.advisor@imc-hub.com",
      "• We do NOT send marketing emails or push notifications without your explicit, separate consent.",
    ],
  },
  {
    id: "legal-basis",
    title: "6. Legal Basis for Processing (GDPR / LGPD / POPIA)",
    content: [
      "For users in the European Economic Area (EEA), Brazil, South Africa, and other jurisdictions requiring a legal basis, we rely on the following grounds:",
      "",
      "• Contract Performance (GDPR Art. 6(1)(b) / LGPD Art. 7(V) / POPIA S. 11(1)(b)): Processing is necessary to provide the App's core functionality — account creation, progress sync, and gamification — pursuant to our Terms of Service.",
      "• Legitimate Interests (GDPR Art. 6(1)(f) / LGPD Art. 7(IX) / POPIA S. 11(1)(f)): Analytics, crash reporting, security monitoring, and service improvement. Our legitimate interests are balanced against your rights; you may object (see Section 10).",
      "• Consent (GDPR Art. 6(1)(a) / LGPD Art. 7(I) / POPIA S. 11(1)(a)): Public leaderboard participation, optional A/B testing, and any future marketing communications. Consent is freely given, specific, informed, and revocable at any time.",
      "• Legal Obligation (GDPR Art. 6(1)(c) / LGPD Art. 7(II) / POPIA S. 11(1)(c)): Compliance with applicable laws, regulations, and lawful government requests.",
      "• Vital Interests (GDPR Art. 6(1)(d) / LGPD Art. 7(VII) / POPIA S. 11(1)(d)): In the unlikely event of a security incident threatening user safety.",
    ],
  },
  {
    id: "data-sharing",
    title: "7. Data Sharing and Third-Party Services",
    content: [
      "We do not sell your personal information. We share data only as described below:",
      "",
      "7.1 Firebase (Google LLC)",
      "The App uses Firebase services hosted by Google LLC:",
      "• Firebase Authentication — for secure email/password and Google Sign-In account management",
      "• Cloud Firestore — for storing and syncing your profile, progress, and gamification data",
      "• Firebase Crashlytics — for crash reporting and stability monitoring",
      "• Firebase Analytics (optional, opt-in) — for aggregated product analytics",
      "Google processes data as a data processor on our behalf under the Firebase Terms of Service and the Google Cloud Data Processing Addendum, which include Standard Contractual Clauses for international transfers. Google's privacy policy: https://policies.google.com/privacy",
      "",
      "7.2 Google Play Services (Android only)",
      "The Android App integrates with Google Play Services for:",
      "• Google Sign-In (if you choose this authentication method)",
      "• Play Games Services (leaderboards, achievements — only if you opt in)",
      "• Licensing and app integrity verification",
      "Data shared with Google Play Services is governed by the Google Play Developer Distribution Agreement and Google's Privacy Policy.",
      "",
      "7.3 Service Providers",
      "We may engage subprocessors for:",
      "• Cloud hosting (Google Cloud / Firebase)",
      "• Email delivery for transactional messages (e.g., password reset, security alerts)",
      "All subprocessors are bound by written data processing agreements meeting GDPR Art. 28, LGPD Art. 39, and POPIA S. 20 requirements.",
      "",
      "7.4 Legal and Safety Disclosures",
      "We may disclose your information if required by law, court order, or governmental regulation, or if we believe disclosure is necessary to protect rights, safety, or property.",
      "",
      "7.5 Business Transfers",
      "In the event of a merger, acquisition, or sale of assets, user data may be transferred as part of the transaction, subject to the same privacy protections.",
      "",
      "7.6 No Advertising Networks",
      "Rx Challenger does not integrate with any advertising SDKs (AdMob, Meta Audience Network, Unity Ads, etc.), does not serve ads, and does not share data with data brokers or ad exchanges.",
    ],
  },
  {
    id: "data-retention",
    title: "8. Data Retention",
    content: [
      "We retain your personal information only as long as necessary to fulfill the purposes described in this policy:",
      "",
      "• Account and Profile Data: Retained while your account is active. Upon account deletion request, data is queued for deletion within 30 days and fully purged from backups within 90 days.",
      "• Learning Progress and Gamification Data: Retained for the lifetime of your account to preserve your achievement history. Anonymized upon account deletion.",
      "• Crash Logs and Diagnostic Data: Retained for 90 days in Firebase Crashlytics, then automatically deleted.",
      "• Aggregated Analytics Events: Retained for up to 14 months in Firebase Analytics (if enabled), then automatically deleted.",
      "• Authentication Logs (sign-in timestamps, IP hashes): Retained for 12 months for security auditing, then anonymized.",
      "• Support Correspondence: Retained for 2 years after last interaction.",
      "",
      "You may request deletion of your account and all associated personal data at any time (see Section 10).",
    ],
  },
  {
    id: "data-security",
    title: "9. Data Security",
    content: [
      "We implement appropriate technical and organizational measures to protect your personal information:",
      "",
      "• Encryption in Transit: All network communication uses TLS 1.3 with modern cipher suites. Certificate pinning is enforced for Firebase endpoints.",
      "• Encryption at Rest: Firestore data is encrypted at rest using AES-256 with Google-managed keys. Crashlytics data is encrypted at rest per Google Cloud security practices.",
      "• Password Security: Passwords are hashed using scrypt (via Firebase Auth) with a cost factor of 14, never stored in plaintext.",
      "• Access Control: Role-based access within our Firebase project; only authorized IMC personnel with MFA-enabled accounts can access production data.",
      "• Scoped Storage: On Android, all local data uses scoped storage (no broad WRITE_EXTERNAL_STORAGE).",
      "• Security Headers: The PWA and web endpoints implement strict CSP, HSTS, X-Content-Type-Options, X-Frame-Options, and Referrer-Policy headers.",
      "• Incident Response: We maintain a security incident response plan. In the event of a personal data breach, we will notify affected users and the relevant supervisory authority within 72 hours as required by GDPR Art. 33, LGPD Art. 48, and POPIA S. 22.",
      "",
      "While we strive to protect your data, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security.",
    ],
  },
  {
    id: "user-rights",
    title: "10. Your Rights and Choices",
    content: [
      "Depending on your jurisdiction, you may have the following rights regarding your personal data:",
      "",
      "10.1 General Rights (GDPR / CCPA / LGPD / POPIA)",
      "• Right of Access: Request a copy of the personal data we hold about you.",
      "• Right to Rectification: Request correction of inaccurate or incomplete data.",
      '• Right to Erasure ("Right to be Forgotten"): Request deletion of your account and associated personal data. We will comply within 30 days (GDPR) / 45 days (CCPA) / 15 days (LGPD) / as soon as reasonably possible (POPIA), subject to legal retention obligations.',
      "• Right to Restriction of Processing: Request that we limit processing of your data in certain circumstances.",
      "• Right to Data Portability: Receive your data in a structured, commonly used, machine-readable format (JSON/CSV) and transmit it to another controller.",
      "• Right to Object: Object to processing based on legitimate interests (Section 6), including analytics and crash reporting.",
      "• Right to Withdraw Consent: Where processing is based on consent (leaderboards, optional analytics), withdraw consent at any time without affecting the lawfulness of prior processing.",
      "• Right to Opt-Out of Sale (CCPA): We do not sell personal information, so this right is not applicable.",
      "• Right to Non-Discrimination (CCPA): You will not be discriminated against for exercising your privacy rights.",
      "",
      "10.2 How to Exercise Your Rights",
      '• In-App: Use the "Delete Account" option in Settings → Account (coming in v1.2; see Section 11).',
      '• Email: Contact training.advisor@imc-hub.com with "Privacy Request — Rx Challenger" in the subject line. Include the email address associated with your account.',
      "• We will verify your identity before processing requests (typically by sending a confirmation link to your registered email).",
      "• We respond within the timeframes required by applicable law (30 days GDPR, 45 days CCPA, 15 days LGPD).",
      "",
      "10.3 Supervisory Authority Complaints",
      "If you are not satisfied with our response, you have the right to lodge a complaint with your local data protection authority:",
      "• EU: Your national DPA (list: https://edpb.europa.eu/about-edpb/board/members_en)",
      "• UK: Information Commissioner's Office (https://ico.org.uk/)",
      "• Brazil: Autoridade Nacional de Proteção de Dados (https://www.gov.br/anpd/)",
      "• South Africa: Information Regulator (https://inforegulator.org.za/)",
      "• Other jurisdictions: Your applicable data protection authority.",
    ],
  },
  {
    id: "account-deletion",
    title: "11. Account Deletion",
    content: [
      "Rx Challenger currently supports account deletion via email request to training.advisor@imc-hub.com. An in-app self-service account deletion feature is planned for release v1.2 (target Q3 2026).",
      "",
      "When you request account deletion:",
      "1. We verify your identity via email confirmation.",
      "2. Your Firebase Authentication account is permanently deleted.",
      "3. All associated Firestore documents (profile, progress, gamification data) are deleted within 30 days.",
      "4. Crashlytics logs linked to your installation ID are disassociated and purged within 90 days.",
      "5. Aggregated, anonymized analytics events are retained but can no longer be linked to you.",
      "6. You receive email confirmation of completion.",
      "",
      "Note: If you use Google Sign-In, deleting your Rx Challenger account does not delete your Google Account. You may separately revoke Rx Challenger's access to your Google Account via https://myaccount.google.com/permissions.",
      "",
      "Important for Google Play Submission: Google Play requires that apps with user accounts provide an in-app account deletion option. We are implementing this feature prior to the next production release. Until then, the email-based process above satisfies the functional requirement.",
    ],
  },
  {
    id: "childrens-privacy",
    title: "12. Children's Privacy",
    content: [
      "Rx Challenger is not directed to children under 13 (or under 16 in the EEA/UK/Brazil/South Africa where applicable). We do not knowingly collect personal information from children below the applicable age threshold.",
      "",
      "The App's content is designed for pharmacy graduates and professionals. If we become aware that we have collected personal information from a child below the applicable age without verified parental consent, we will take steps to delete such information promptly.",
      "",
      "If you are a parent or guardian and believe your child has provided personal information to us, please contact us at training.advisor@imc-hub.com.",
    ],
  },
  {
    id: "international-transfers",
    title: "13. International Data Transfers",
    content: [
      "Your personal data may be transferred to and processed in countries other than your country of residence, including the United States (where Google Cloud / Firebase data centers are located).",
      "",
      "We ensure appropriate safeguards for such transfers:",
      "• Standard Contractual Clauses (SCCs) approved by the European Commission (GDPR Art. 46) and the UK ICO are in place with Google LLC for Firebase/Google Cloud services.",
      "• For Brazil (LGPD), the SCCs are supplemented by the ANPD's standard contractual clauses where required.",
      "• For South Africa (POPIA), transfers rely on SCCs and the recipient's adequate level of protection as recognized by the Information Regulator.",
      "• Google Cloud participates in the EU-U.S. Data Privacy Framework, the UK Extension, and the Swiss-U.S. Data Privacy Framework.",
      "",
      "You may request a copy of the applicable safeguards by contacting training.advisor@imc-hub.com.",
    ],
  },
  {
    id: "third-party-services",
    title: "14. Third-Party Services and Libraries",
    content: [
      "The App incorporates the following third-party services and open-source libraries. Their privacy practices are governed by their respective policies:",
      "",
      "• Firebase Authentication, Firestore, Crashlytics, Analytics (Google LLC) — https://policies.google.com/privacy",
      "• Google Play Services / Play Games Services (Android) — https://policies.google.com/privacy",
      "• React Native / Expo (if applicable) — https://expo.dev/privacy",
      "• Kotlin / Java standard libraries, AndroidX libraries — no independent data collection",
      "• OkHttp / Retrofit — network libraries, no data collection",
      "• Material Design Components — UI library, no data collection",
      "• Gson / Kotlinx Serialization — data parsing, no data collection",
      "",
      "We do not use: Facebook SDK, Adjust, AppsFlyer, Branch, Amplitude, Mixpanel, Sentry (self-hosted), Bugsnag, or any other third-party analytics, attribution, or crash reporting SDKs beyond Firebase Crashlytics.",
    ],
  },
  {
    id: "changes",
    title: "15. Changes to This Privacy Policy",
    content: [
      "We may update this Privacy Policy from time to time to reflect changes in our practices, legal requirements, or the App's features.",
      "",
      "• Material changes will be communicated via in-app notification and/or email to your registered address at least 30 days before the effective date.",
      '• The "Last Updated" date at the top of this policy will be revised.',
      "• Your continued use of the App after the effective date constitutes acceptance of the updated policy.",
      "• We encourage you to review this policy periodically. The current version is always available at https://imc-hub.github.io/digital-solutions/rx-challenger/privacy and linked from within the App's Settings screen.",
    ],
  },
  {
    id: "contact",
    title: "16. Contact Information",
    content: [
      "If you have questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact us:",
      "",
      "Data Controller: Intelligent Mastery Coaching (IMC)",
      "Developer: Ahmed Ezzat",
      "Email: training.advisor@imc-hub.com",
      'Subject line: "Privacy Request — Rx Challenger"',
      "Mailing Address: IMC Inc., Attn: Privacy Team, Giza, Egypt",
      "",
      "We aim to respond to all inquiries within 30 days (or sooner as required by applicable law).",
    ],
  },
  {
    id: "google-play-compliance",
    title: "17. Google Play Data Safety Form Alignment",
    content: [
      "This Privacy Policy is designed to be consistent with the Google Play Console Data Safety form declarations for Rx Challenger (package: com.pharmacycafe.goodrx). Key alignment points:",
      "",
      "• Data Collected: Email, Name, User IDs, App Activity (progress, interactions), Crash Logs, Device IDs — all declared.",
      "• Data Shared: Shared with Google (Firebase, Play Services) as processor — declared. Not sold. Not shared with data brokers.",
      "• Data Security: Encryption in transit (TLS 1.3), encryption at rest (AES-256), secure authentication — declared.",
      "• User Controls: Account deletion (email request now, in-app coming v1.2), data access/portability via email, opt-out of leaderboards/analytics — declared.",
      "• Children: Not directed to children under 13 — declared.",
      "• Permissions: INTERNET, ACCESS_NETWORK_STATE, ACCESS_WIFI_STATE, FOREGROUND_SERVICE, FOREGROUND_SERVICE_DATA_SYNC, RECEIVE_BOOT_COMPLETED — all declared with purpose.",
      "",
      "If you are reviewing this policy for Play Console submission, please ensure the Data Safety form selections match the above. Contact training.advisor@imc-hub.com for the latest Data Safety form mapping document.",
    ],
  },
];

export default function RxChallengerPrivacyPage() {
  return (
    <PageLayout>
      <WebPageStructuredData
        title="Rx Challenger Privacy Policy"
        description="Privacy Policy for the Rx Challenger Android application developed by Intelligent Mastery Coaching (IMC). Covers GDPR, CCPA, LGPD, POPIA compliance, data collection, user rights, and Google Play Data Safety alignment."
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
          { name: "Privacy Policy", item: PAGE_URL },
        ]}
      />
      <section
        aria-label="Privacy policy"
        className="bg-imc-navy py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-imc-gold/20 bg-imc-gold/5 px-4 py-1.5 backdrop-blur-sm mb-4">
              <span className="text-xs font-semibold text-imc-gold tracking-wide">
                Rx Challenger — Privacy Policy
              </span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Privacy Policy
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
              Your privacy matters to us. This Privacy Policy explains how IMC
              collects, uses, and protects your personal information when you
              use the Rx Challenger application.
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
