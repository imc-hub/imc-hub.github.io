import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/page-layout";
import { WebPageStructuredData } from "@/components/seo/structured-data";
import { RxChallengerContactContent } from "./content";

const SITE_URL = "https://imc-hub.github.io";
const PAGE_URL = `${SITE_URL}/digital-solutions/rx-challenger/contact`;

export const metadata: Metadata = {
  title:
    "Contact Rx Challenger Support | Get Help, Report Bugs, Request Features",
  description:
    "Contact Rx Challenger support for technical help, bug reports, feature requests, business partnerships, or privacy inquiries. Email: RxChallenger.app@gmail.com. Response within 2 business days.",
  alternates: {
    canonical: "/digital-solutions/rx-challenger/contact",
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "IMC — Intelligent Mastery Coaching",
    title: "Contact Rx Challenger Support | IMC Digital Solutions",
    description:
      "Get help with Rx Challenger — the free gamified app for pharmacy prescription reading. Technical support, bug reports, feature requests, partnerships.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Contact Rx Challenger Support — IMC Digital Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Rx Challenger Support | IMC Digital Solutions",
    description:
      "Get help with Rx Challenger — technical support, bug reports, feature requests, partnerships.",
    images: [`${SITE_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RxChallengerContactPage() {
  return (
    <PageLayout>
      <WebPageStructuredData
        title="Contact Rx Challenger Support"
        description="Get help with Rx Challenger — technical support, bug reports, feature requests, account & data requests, business partnerships, and privacy inquiries."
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
          { name: "Contact Support", item: PAGE_URL },
        ]}
      />
      <RxChallengerContactContent />
    </PageLayout>
  );
}
