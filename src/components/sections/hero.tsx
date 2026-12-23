"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { DownloadButton } from "@/components/pwa/download-button";

export function HeroSection() {
  const sectionRef = useScrollReveal<HTMLElement>();

  // Setup animations with prefers-reduced-motion detection
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    // Get the icon spans by data attribute
    const breatheIcon = document.querySelector(
      '[data-icon="breathe"]',
    ) as HTMLElement;
    const floatIcon = document.querySelector(
      '[data-icon="float"]',
    ) as HTMLElement;
    const rotateIcon = document.querySelector(
      '[data-icon="rotate"]',
    ) as HTMLElement;

    if (!breatheIcon && !floatIcon && !rotateIcon) return;

    let breatheFrame = 0;
    let floatFrame = 0;
    let rotateFrame = 0;

    const animate = () => {
      // Breathing animation (scale) - 160ms duration (5x faster than original 800ms)
      if (breatheIcon) {
        const t = (breatheFrame % 160) / 160;
        const eased = t < 0.5 ? t * 2 : (1 - t) * 2;
        const scale = 1 + 0.12 * Math.sin(Math.PI * eased);
        breatheIcon.style.transform = `scale(${scale})`;
        breatheFrame++;
      }

      // Float animation (vertical translate) - 100ms duration (5x faster than original 500ms)
      if (floatIcon) {
        const t = (floatFrame % 100) / 100;
        const eased = t < 0.5 ? t * 2 : (1 - t) * 2;
        const y = -4 * Math.sin(Math.PI * eased);
        floatIcon.style.transform = `translateY(${y}px)`;
        floatFrame++;
      }

      // Rotation animation - 320ms duration (5x faster than original 1600ms)
      if (rotateIcon) {
        const angle = ((rotateFrame % 320) / 320) * 360;
        rotateIcon.style.transform = `rotate(${angle}deg)`;
        rotateFrame++;
      }

      requestAnimationFrame(animate);
    };

    // Start animation after initial paint
    requestAnimationFrame(animate);

    return () => {
      if (breatheIcon) breatheIcon.style.transform = "";
      if (floatIcon) floatIcon.style.transform = "";
      if (rotateIcon) rotateIcon.style.transform = "";
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="relative bg-dark-950/60 bg-grid"
    >
      {/* Background effects — subtle overlays on top of electron canvas */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(220,38,38,0.06)_0%,_transparent_70%)]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,_rgba(245,166,35,0.03)_0%,_transparent_70%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="reveal inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-imc-red animate-pulse-subtle" />
            <span className="text-xs font-medium text-muted-foreground tracking-wide">
              Intelligent Mastery Coaching
            </span>
          </div>

          {/* Headline */}
          <h1 className="reveal delay-100 mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Close the gap between{" "}
            <span className="text-gradient-red">education</span> and{" "}
            <span className="text-gradient-gold">market reality</span>.
          </h1>

          {/* Subheadline */}
          <p className="reveal delay-200 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            IMC is a tech-enabled ecosystem that builds human potential through
            strategic intellect, digital mastery, and physical &amp; mental
            endurance — preparing individuals and organizations for measurable
            success.
          </p>

          {/* CTA */}
          <div className="reveal delay-300 mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <DownloadButton />
          </div>
        </div>

        {/* Business Unit Cards */}
        <div className="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mx-auto lg:max-w-4xl">
          <Link
            key="corporate"
            href="/academy"
            className="reveal delay-200 group relative rounded-2xl border-2 border-imc-red/20 bg-imc-red/5 p-8 text-center backdrop-blur-md transition-all duration-300 hover:border-imc-red/40 hover:bg-imc-red/10 hover:shadow-[0_0_40px_rgba(220,38,38,0.15)] block"
          >
            {/* Continuous sparkle spotlight */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
              <div className="animate-shimmer absolute inset-0 h-full w-full" />
            </div>
            <span
              data-icon="breathe"
              className="text-3xl inline-block relative z-10"
            >
              🎯
            </span>
            <p className="mt-2 text-sm font-semibold text-foreground">
              Corporate & Business Training
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              B2C & B2B capability building
            </p>
          </Link>

          <Link
            key="athletic"
            href="https://www.octri-egypt.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="reveal delay-250 group relative rounded-2xl border-2 border-imc-teal/20 bg-imc-teal/5 p-8 text-center backdrop-blur-md transition-all duration-300 hover:border-imc-teal/40 hover:bg-imc-teal/10 hover:shadow-[0_0_40px_rgba(0,180,216,0.15)] block"
          >
            {/* Continuous sparkle spotlight */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
              <div className="animate-shimmer absolute inset-0 h-full w-full" />
            </div>
            <span
              data-icon="float"
              className="inline-block h-8 w-8 relative z-10"
            >
              <img
                src="/octri_logo.webp"
                alt="Athletic Performance — OCTRI"
                className="h-full w-full object-contain"
                width={28}
                height={28}
              />
            </span>
            <p className="mt-2 text-sm font-semibold text-foreground">
              Athletic Performance — OCTRI
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Mental toughness & physical endurance
            </p>
          </Link>

          <Link
            key="digital"
            href="/digital-solutions"
            className="reveal delay-300 group relative rounded-2xl border-2 border-imc-gold/20 bg-imc-gold/5 p-8 text-center backdrop-blur-md transition-all duration-300 hover:border-imc-gold/40 hover:bg-imc-gold/10 hover:shadow-[0_0_40px_rgba(245,166,35,0.15)] block"
          >
            {/* Continuous sparkle spotlight */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
              <div className="animate-shimmer absolute inset-0 h-full w-full" />
            </div>
            <span
              data-icon="rotate"
              className="text-3xl inline-block relative z-10"
            >
              🚀
            </span>
            <p className="mt-2 text-sm font-semibold text-foreground">
              Digital Solutions & Technology
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Gamified EdTech & learning platforms
            </p>
          </Link>
        </div>

        {/* Logo Animation Video */}
        <div className="reveal delay-600 mt-16 text-center">
          <video
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            className="mx-auto max-w-xs sm:max-w-md lg:max-w-lg h-auto rounded-xl border border-white/[0.06] bg-gradient-to-br from-imc-red/10 to-transparent backdrop-blur-sm object-cover"
            preload="metadata"
            poster="/og-image.png"
          >
            <source src="/imc-logo-animation.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Logo bar */}
        <div className="reveal delay-700 mt-16 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground/40">
            Trusted by forward-thinking organizations
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {[
              "TechCorp",
              "InnovateCo",
              "DataDriven",
              "GrowthLab",
              "NextGen",
            ].map((name) => (
              <span
                key={name}
                className="text-sm font-bold tracking-tight text-white/10 transition-colors duration-300 hover:text-white/20"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-dark-950/40 to-transparent" />
    </section>
  );
}
