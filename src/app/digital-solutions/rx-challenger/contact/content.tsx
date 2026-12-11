"use client";

import {
  Mail,
  MapPin,
  Building2,
  Send,
  Bug,
  Lightbulb,
  Shield,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { showToast, ToastContainer } from "@/components/ui/toast";
import { useState, type FormEvent } from "react";
import { FaqClientStructuredData } from "@/components/seo/client-structured-data";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const EMAILJS_PUBLIC_KEY = "AteCKovi3Grb7o0eM";
const EMAILJS_SERVICE_ID = "service_9adw98r";
const EMAILJS_TEMPLATE_ID = "template_2d2xcc4";

const contactMethods = [
  {
    icon: Mail,
    title: "Support Email",
    description: "Technical support, bug reports, feature requests",
    detail: "RxChallenger.app@gmail.com",
    action: "mailto:RxChallenger.app@gmail.com",
  },
  {
    icon: Building2,
    title: "Business Inquiries",
    description: "Partnerships, corporate licensing, institutional queries",
    detail: "training.advisor@imc-hub.com",
    action: "mailto:training.advisor@imc-hub.com",
  },
  {
    icon: Mail,
    title: "Privacy & Legal",
    description: "Data rights requests, privacy concerns, legal matters",
    detail: "training.advisor@imc-hub.com",
    action: "mailto:training.advisor@imc-hub.com",
  },
  {
    icon: MapPin,
    title: "Mailing Address",
    description: "Postal correspondence for legal and compliance",
    detail: "IMC Inc., Attn: Rx Challenger Support, Giza, Egypt",
    action: null,
  },
];

const supportFaqs = [
  {
    question: "What are your support response times?",
    answer:
      "We aim to respond to all support inquiries within 2 business days. Bug reports with clear reproduction steps are prioritized. Critical issues (data loss, security, crashes affecting many users) are addressed within 24 hours. Feature requests are reviewed monthly and may not receive individual replies.",
  },
  {
    question: "How do I report a bug effectively?",
    answer:
      "Include: (1) Clear description of the issue, (2) Exact steps to reproduce, (3) Platform (Android/Windows/Linux/PWA) and app version (Settings → About), (4) Device model and OS version, (5) Screenshots or screen recordings, (6) Whether the issue occurs offline, online, or both. For Android crashes, the crash dialog includes a report ID — share that with us.",
  },
  {
    question: "How do I request a new feature?",
    answer:
      "Email RxChallenger.app@gmail.com with 'Feature Request' in the subject. Describe the problem you're trying to solve, your proposed solution (if any), and how it would improve your learning experience. We review requests monthly and prioritize based on user impact, educational value, and technical feasibility. Highly requested features appear on our public roadmap.",
  },
  {
    question: "Can I use Rx Challenger for my pharmacy training program?",
    answer:
      "Yes. Rx Challenger is free for individual and institutional use. Pharmacy schools, preceptor programs, and hospital pharmacies can use it without licensing fees. We're developing an instructor dashboard (v1.3+) for assigning cases and monitoring trainee progress. For institutional deployments, contact training.advisor@imc-hub.com to discuss volume support and customization options.",
  },
  {
    question: "I'm a researcher — can I access anonymized usage data?",
    answer:
      "We support pharmacy education research. If you're conducting IRB-approved research on digital learning tools, prescription reading competency, or gamified education, contact training.advisor@imc-hub.com with your study protocol. We can provide aggregated, fully anonymized datasets under a data use agreement. Individual user data is never shared without explicit, informed consent.",
  },
  {
    question: "How do I request account deletion or data export?",
    answer:
      "Email training.advisor@imc-hub.com with 'Privacy Request — Rx Challenger' in the subject. Include your account email. We verify identity via confirmation link, then process within 30 days (GDPR) / 45 days (CCPA) / 15 days (LGPD). Data export is provided as JSON. In-app self-service deletion is planned for v1.2 (Q3 2026).",
  },
];

export function RxChallengerContactContent() {
  const sectionRef = useScrollReveal<HTMLElement>();
  const [isSending, setIsSending] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "support" | "business" | "privacy"
  >("support");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const firstName = ((formData.get("first_name") as string) || "").trim();
    const lastName = ((formData.get("last_name") as string) || "").trim();
    const email = ((formData.get("email") as string) || "").trim();
    const inquiryType = ((formData.get("inquiry_type") as string) || "").trim();
    const message = ((formData.get("message") as string) || "").trim();

    if (!firstName || !lastName || !email || !inquiryType || !message) {
      showToast("Please fill in all required fields.", "error");
      setIsSending(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast("Please enter a valid email address.", "error");
      setIsSending(false);
      return;
    }

    if (
      firstName.length > 100 ||
      lastName.length > 100 ||
      email.length > 255 ||
      message.length > 5000
    ) {
      showToast("Input exceeds maximum allowed length.", "error");
      setIsSending(false);
      return;
    }

    try {
      const fullMessage = `Name: ${firstName} ${lastName}
Email: ${email}
Inquiry Type: ${inquiryType}

Message:
${message}`;

      await import("@emailjs/browser").then((emailjs) =>
        emailjs.default.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: `${firstName} ${lastName}`,
            first_name: firstName,
            last_name: lastName,
            from_email: email,
            reply_to: email,
            inquiry_type: inquiryType,
            message: fullMessage,
            to_email: "RxChallenger.app@gmail.com",
            to_name: "Rx Challenger Support",
          },
          EMAILJS_PUBLIC_KEY,
        ),
      );

      showToast(
        "Message sent successfully! We'll get back to you within 2 business days.",
        "success",
      );
      form.reset();
    } catch (error) {
      console.error("EmailJS send failed:", error);
      showToast(
        "Failed to send message. Please try again or email us directly at RxChallenger.app@gmail.com.",
        "error",
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main ref={sectionRef}>
      <FaqClientStructuredData questions={supportFaqs} />
      <ToastContainer />

      {/* Hero */}
      <section className="relative overflow-hidden bg-dark-950/60 bg-grid py-16 sm:py-20">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,_rgba(245,166,35,0.06)_0%,_transparent_70%)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="reveal inline-flex items-center gap-2 rounded-full border border-imc-gold/20 bg-imc-gold/5 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-imc-gold animate-pulse-subtle" />
              <span className="text-xs font-semibold text-imc-gold tracking-wide">
                Rx Challenger — Support
              </span>
            </div>
            <h1 className="reveal delay-100 mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              We&apos;re here to help
            </h1>
            <p className="reveal delay-200 mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Whether you need technical support, want to report a bug, have a
              feature idea, or have a business inquiry — choose the right
              channel below and we&apos;ll get back to you.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-dark-950/40 to-transparent" />
      </section>

      {/* Contact Methods — Tabbed */}
      <section
        aria-label="Contact methods"
        className="bg-dark-900/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            {/* Tab Navigation */}
            <div className="reveal mb-8 flex gap-2 rounded-lg bg-dark-800/50 p-1 ring-1 ring-white/[0.06]">
              {[
                {
                  id: "support" as const,
                  label: "Technical Support",
                  icon: Bug,
                },
                {
                  id: "business" as const,
                  label: "Business & Partnerships",
                  icon: Building2,
                },
                {
                  id: "privacy" as const,
                  label: "Privacy & Legal",
                  icon: Shield,
                },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      activeTab === tab.id
                        ? "bg-imc-gold/10 text-imc-gold shadow-[0_0_0_1px_rgba(245,166,35,0.3)]"
                        : "text-muted-foreground hover:text-foreground hover:bg-white/[0.03]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Panels */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {contactMethods
                .filter((method) => {
                  if (activeTab === "support")
                    return method.title === "Support Email";
                  if (activeTab === "business")
                    return method.title === "Business Inquiries";
                  if (activeTab === "privacy")
                    return (
                      method.title === "Privacy & Legal" ||
                      method.title === "Mailing Address"
                    );
                  return false;
                })
                .map((method, i) => {
                  const Icon = method.icon;
                  const Wrapper = method.action ? "a" : "div";
                  const wrapperProps = method.action
                    ? {
                        href: method.action,
                        className: "group cursor-pointer block",
                      }
                    : {};

                  return (
                    <div
                      key={method.title}
                      className={`reveal delay-${(i + 1) * 100} rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/[0.12] hover-lift`}
                    >
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-dark-700 ring-1 ring-white/[0.08]">
                        <Icon className="h-5 w-5 text-imc-gold" />
                      </div>
                      <h3 className="mt-4 text-base font-bold text-white">
                        {method.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {method.description}
                      </p>
                      {method.action ? (
                        <Wrapper {...wrapperProps}>
                          <p className="mt-2 text-sm font-medium text-imc-gold group-hover:underline">
                            {method.detail}
                          </p>
                        </Wrapper>
                      ) : (
                        <p className="mt-2 text-sm font-medium text-muted-foreground">
                          {method.detail}
                        </p>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section
        aria-label="Contact form"
        className="bg-dark-950/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <div className="text-center">
              <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-imc-gold">
                Send a Message
              </p>
              <h2 className="reveal delay-100 mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Fill out the form below
              </h2>
              <p className="reveal delay-200 mt-2 text-sm text-muted-foreground">
                We typically respond within 2 business days. For urgent matters,
                email RxChallenger.app@gmail.com directly.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-10 space-y-6"
              noValidate
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="first_name">First Name</Label>
                  <Input
                    id="first_name"
                    name="first_name"
                    placeholder="Jane"
                    required
                    maxLength={100}
                    disabled={isSending}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last_name">Last Name</Label>
                  <Input
                    id="last_name"
                    name="last_name"
                    placeholder="Doe"
                    required
                    maxLength={100}
                    disabled={isSending}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="jane@example.com"
                  required
                  maxLength={255}
                  disabled={isSending}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="inquiry_type">Inquiry Type</Label>
                <select
                  id="inquiry_type"
                  name="inquiry_type"
                  className="flex h-10 w-full rounded-lg border border-input bg-dark-800 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-foreground"
                  required
                  defaultValue=""
                  disabled={isSending}
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="Bug Report">Bug Report</option>
                  <option value="Feature Request">Feature Request</option>
                  <option value="Account & Data">Account & Data Request</option>
                  <option value="Institutional / Educational Use">
                    Institutional / Educational Use
                  </option>
                  <option value="Research Collaboration">
                    Research Collaboration
                  </option>
                  <option value="Business & Partnerships">
                    Business & Partnerships
                  </option>
                  <option value="Press & Media">Press & Media</option>
                  <option value="Privacy & Legal">Privacy & Legal</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Describe your issue, request, or inquiry in detail..."
                  required
                  rows={5}
                  maxLength={5000}
                  disabled={isSending}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSending}
                className="w-full bg-imc-gold text-dark-950 hover:bg-imc-gold/90 glow-gold font-semibold h-12"
              >
                <Send className="mr-2 h-4 w-4" />
                {isSending ? "Sending..." : "Send Message"}
              </Button>

              <p className="text-center text-xs text-muted-foreground/60">
                By submitting this form, you agree to our{" "}
                <a
                  href="/digital-solutions/rx-challenger/privacy"
                  className="font-medium text-imc-gold/80 hover:text-imc-gold underline underline-offset-2 transition-colors"
                >
                  Privacy Policy
                </a>
                {" and "}
                <a
                  href="/digital-solutions/rx-challenger/terms"
                  className="font-medium text-imc-gold/80 hover:text-imc-gold underline underline-offset-2 transition-colors"
                >
                  Terms of Service
                </a>
                .
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Support FAQ */}
      <section
        aria-label="Support FAQ"
        className="bg-dark-900/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-imc-gold">
                Support FAQ
              </p>
              <h2 className="reveal delay-100 mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Common support questions
              </h2>
            </div>

            <div className="mt-10 space-y-4">
              {supportFaqs.map((faq, i) => (
                <div
                  key={faq.question}
                  className={`reveal delay-${Math.min((i + 1) * 100, 500)} rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/[0.1]`}
                >
                  <h3 className="text-base font-semibold text-white">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="bg-dark-950/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h3 className="text-lg font-semibold text-white mb-6 text-center">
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
                  Full FAQ
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  All frequently asked questions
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
                href="https://play.google.com/store/apps/details?id=com.pharmacycafe.goodrx&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-imc-gold/20 hover-lift flex items-center gap-2"
              >
                <ExternalLink className="h-4 w-4 text-imc-gold/60 group-hover:text-imc-gold" />
                <div>
                  <p className="font-semibold text-white group-hover:text-imc-gold transition-colors">
                    Google Play Store
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Download, rate, or review the app
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
