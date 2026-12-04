import { portfolioConfig } from "@/lib/portfolio-config";
import { ArrowUpRight } from "lucide-react";
import { KSLogo } from "@/components/ks-logo";
import { Link } from "@tanstack/react-router";

/* Top status bar (left capsule + right certification badges) and central hero headline. */

export function TopStatusBar() {
  const { person } = portfolioConfig;

  return (
    <header className="w-full flex flex-nowrap sm:flex-wrap items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4 lg:px-6 py-3 sm:py-4 lg:py-6 min-h-[64px] sm:min-h-[88px] lg:h-[112px]">
      {/* Left Rounded Capsule: Monogram + Handle + Availability in #F4F4F5 */}
      <div className="inline-flex items-center gap-1 sm:gap-2 p-1 sm:p-2 bg-[#F4F4F5] rounded-[16px] sm:rounded-[22px] lg:rounded-[24px] min-w-0 max-w-full">
        {/* Monogram / brand logo, KS brand variant on its own white tile */}
        <a
          href="/"
          className="flex items-center justify-center w-8 h-8 sm:w-[44px] sm:h-[44px] lg:w-[48px] lg:h-[48px] rounded-[12px] sm:rounded-[14px] lg:rounded-[16px] overflow-hidden bg-white shrink-0 outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--color-brand-yellow)]"
          aria-label="Khuram Shahzad Home"
        >
          <KSLogo variant="brand" withShadow style={{ width: 22, height: 22 }} />
        </a>

        {/* Social handle pill, links to the real Instagram URL */}
        <a
          href={person.socialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center h-8 sm:h-[44px] lg:h-[48px] px-2.5 sm:px-4 rounded-[12px] sm:rounded-[14px] lg:rounded-[16px] bg-[rgba(21,21,21,0.05)] text-[12px] sm:text-[15px] lg:text-[16px] leading-[20px] tracking-[-0.32px] font-medium text-neutral-900 whitespace-nowrap min-w-0 truncate transition-colors duration-200 hover:bg-[rgba(21,21,21,0.08)]"
        >
          {person.handle}
        </a>

        {/* Availability pill: "New work" (hidden on mobile) • green dot • "Available" */}
        <div className="hidden sm:flex items-center gap-1.5 sm:gap-3 h-8 sm:h-[44px] lg:h-[48px] px-2.5 sm:px-4 rounded-[12px] sm:rounded-[14px] lg:rounded-[16px] bg-[rgba(21,21,21,0.05)] text-[12px] sm:text-[15px] lg:text-[16px] leading-[20px] tracking-[-0.32px] whitespace-nowrap shrink-0">
          <span className="hidden sm:inline font-medium text-neutral-900">
            {person.statusAnnouncement}
          </span>
          {/* Green dot: 6px core inside 12px circle */}
          <span className="relative flex h-3 w-3 items-center justify-center shrink-0">
            <span className="absolute inline-flex h-3 w-3 rounded-full bg-[rgba(9,176,1,0.2)]" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--color-availability-green)] animate-soft-pulse" />
          </span>
          <span className="font-medium text-neutral-900">{person.availability}</span>
        </div>
      </div>

      {/* Right Certification Badges, side by side, 20px gap, optically centered.
          GoHighLevel (Certified Admin) ~72px tall, Google Partner ~56px tall on desktop.
          Heights scale down on tablet/mobile to stay readable without crowding. */}
      <div className="flex items-center gap-2 sm:gap-5 shrink-0 ml-auto sm:pr-2">
        {person.certifications.map((badge, i) => {
          // Per-badge visible-artwork heights. Index 0 = certified admin, 1 = Google Partner.
          const isGhl = i === 0;
          const heightClass = isGhl
            ? "h-[42px] sm:h-[56px] lg:h-[72px]"
            : "h-[30px] sm:h-[44px] lg:h-[56px]";

          const content = (
            <img
              src={badge.imageUrl}
              alt={badge.name}
              className={`${heightClass} w-auto max-w-none object-contain shrink-0 transition-transform duration-200 hover:scale-105`}
              loading="lazy"
              decoding="async"
            />
          );

          if (badge.verificationUrl && badge.verificationUrl !== "#") {
            return (
              <a
                key={badge.name}
                href={badge.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center shrink-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--color-brand-yellow)] rounded-md"
                aria-label={`Verify ${badge.name} credential`}
              >
                {content}
              </a>
            );
          }

          return (
            <span key={badge.name} className="inline-flex items-center shrink-0" title={badge.name}>
              {content}
            </span>
          );
        })}
      </div>
    </header>
  );
}

export function CentralHero() {
  const { person } = portfolioConfig;

  return (
    <div
      className="w-full flex flex-col items-center text-center animate-rise-in"
      style={{ containerType: "inline-size" }}
    >
      {/* Hero headline: one semantic H1, always exactly two lines. Type scales
          with the content width (cqw), and the logo tile is sized in em, so the
          composition looks identical on mobile, tablet and desktop. */}
      <h1
        className="font-medium text-neutral-950 mx-auto text-[clamp(22px,7.6cqw,40px)] sm:text-[clamp(18px,5.8cqw,64px)]"
        style={{
          lineHeight: 1.1,
          letterSpacing: "-0.052em",
        }}
      >
        {/* Line 1: text only */}
        <span className="block whitespace-nowrap" style={{ marginBottom: "0.15em" }}>
          {person.heroHeadingLine1}
        </span>
        {/* Line 2: [logo tile] & AI Automation Expert */}
        <span
          className="flex items-center justify-center whitespace-nowrap"
          style={{ gap: "0.25em" }}
        >
          <span
            className="relative inline-flex items-center justify-center bg-control-dark shrink-0 overflow-hidden"
            style={{
              width: "0.875em",
              height: "0.875em",
              borderRadius: "0.18em",
              boxShadow: "0 4px 10px -4px oklch(0 0 0 / 0.5), 0 8px 14px -2px oklch(0 0 0 / 0.25)",
            }}
            aria-hidden="true"
          >
            <span
              className="pointer-events-none absolute inset-0"
              style={{
                borderRadius: "inherit",
                backgroundImage:
                  "radial-gradient(75% 50% at 27.7% 7.9%, oklch(1 0 0 / 0.2) 0%, oklch(1 0 0 / 0) 100%)",
              }}
            />
            <KSLogo
              variant="white"
              className="relative z-10"
              style={{ width: "0.36em", height: "0.36em" }}
            />
          </span>
          <span>{person.heroHeadingLine2}</span>
        </span>
      </h1>

      {/* Supporting paragraph, centered, max ~620px, readable gray */}
      <p
        className="mt-5 sm:mt-8 text-center text-[#52525B]"
        style={{
          maxWidth: "620px",
          fontSize: "clamp(13.5px, 1.8vw, 18px)",
          lineHeight: "1.55",
          fontWeight: 400,
          letterSpacing: "-0.01em",
        }}
      >
        {person.heroParagraph}
      </p>

      {/* Booking CTA pill, below the subheadline, centered, no logo/avatar */}
      <Link to={person.featuredProject.url} className="hero-cta-shine mt-5 sm:mt-6 lg:mt-8">
        <span>{person.featuredProject.text}</span>
        <ArrowUpRight aria-hidden="true" />
      </Link>

      {/* Proof line, verified credentials only */}
      <p className="hero-proof mt-4 text-center text-[12px] sm:text-[12px] lg:text-[13px] leading-[18px] font-normal tracking-[0] text-[#A1A1AA]">
        Certified Admin · Google Partner · 15+ years in digital marketing · 100+ professionals
        trained
      </p>
    </div>
  );
}
