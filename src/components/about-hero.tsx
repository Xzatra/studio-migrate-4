/*
 * About hero — a rotating ring of square portfolio thumbnails (slight varied
 * tilts, layered shadows, lift on hover, pause on hover), a centred label +
 * heading + description + booking CTA inside the ring, and a full-width
 * oversized wordmark whose letters slide up one by one on load.
 * The wordmark is measured and resized so it always fits the full width.
 * Reduced motion shows a static ring and a static wordmark.
 */
import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";

const SATOSHI = '"Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

/* Scales the text so its rendered width fits its container, with letters revealed one by one. */
function FitWordmark({ text }: { text: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const el = textRef.current;
    if (!wrap || !el) return;
    const fit = () => {
      const available = wrap.clientWidth;
      if (!available) return;
      el.style.fontSize = "100px";
      const natural = el.getBoundingClientRect().width;
      if (!natural) return;
      // 0.97 leaves room for the negative letter-spacing so the edges never clip.
      el.style.fontSize = `${(100 * available * 0.97) / natural}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [text]);

  return (
    <div ref={wrapRef} className="about-wordmark" aria-hidden="true">
      <span ref={textRef} className="about-wordmark-text">
        {text.split("").map((ch, i) => (
          <span
            key={i}
            className="about-wordmark-char"
            style={{ "--char-delay": `${200 + i * 45}ms` } as React.CSSProperties}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
    </div>
  );
}

/* A curated set of website & funnel designs from the KDM Growth portfolio (kdmgrowth.com/portfolio). */
const orbitSlots = [
  "https://framerusercontent.com/images/PReuRYxGuvAkwMGfcl37EAhy0.png",
  "https://framerusercontent.com/images/Fkkc592SzslFKGzp1QmcWWOz4.png",
  "https://framerusercontent.com/images/yUe7OrNThsNkPcqn0qyimFiXXq8.png",
  "https://framerusercontent.com/images/546U4u9AbptuK5eQtBcG0JwtK4.png",
  "https://framerusercontent.com/images/IHXQIbmrAdzjx5P9LgQrFcBxwM.png",
  "https://framerusercontent.com/images/x7O8ctfagGUTgS9a6ZZRVIQlOs.png",
  "https://framerusercontent.com/images/QsVrhyAiS81xJAq6U7clmv899I.png",
  "https://framerusercontent.com/images/ZziRPFg7ubSAxdIxWvcQJJZCLnM.png",
  "https://framerusercontent.com/images/XC8p4EzL15LL5tsbPykavhmj4Ic.png",
  "https://framerusercontent.com/images/64oMc66JTgjhz2F6ISCuexsdtTI.png",
  "https://framerusercontent.com/images/08yd5GU2S1cWjBqoqHCmpvx54.png",
  "https://framerusercontent.com/images/Df630ZVPm4PIHBdsLb398OnZU4I.png",
];
const ORBIT_STEP = 360 / orbitSlots.length;
/* Small alternating tilts so the ring feels hand-placed rather than mechanical. */
const TILTS = [-4, 3, -2, 5, -3, 2];

const heroConfig = {
  label: "About Khuram",
  heading: "I help businesses turn scattered leads into connected GoHighLevel systems.",
  description:
    "Founder of KDM Growth. I work across CRM setup, automation, AI agents, funnels and practical training.",
  cta: "Book a Strategy Call",
  wordmark: "GHL SPECIALIST",
};

export function AboutHero() {
  return (
    <section id="about" aria-labelledby="about-hero-heading" className="about-hero">
      <div className="about-orbit-stage">
        <div className="about-orbit-ring" aria-hidden="true">
          {orbitSlots.map((src, i) => (
            <span
              key={i}
              className="about-orbit-thumb"
              style={
                {
                  "--angle": `${i * ORBIT_STEP}deg`,
                  "--tilt": `${TILTS[i % TILTS.length]}deg`,
                } as React.CSSProperties
              }
            >
              <img src={`${src}?scale-down-to=512`} alt="" loading="lazy" decoding="async" />
            </span>
          ))}
        </div>

        <div className="about-orbit-center">
          <span className="section-label about-hero-label">{heroConfig.label}</span>
          <h1 id="about-hero-heading" className="about-hero-heading">
            {heroConfig.heading}
          </h1>
          <p className="about-hero-desc">{heroConfig.description}</p>
          <Link to="/book" className="btn-dark hero-cta-shine about-hero-cta">
            {heroConfig.cta}
          </Link>
        </div>
      </div>

      <FitWordmark text={heroConfig.wordmark} />

      <style>{`
        .about-hero { width: 100%; background: var(--background); padding: 24px 24px 24px; box-sizing: border-box; container-type: inline-size; overflow: hidden; }
        .about-orbit-stage {
          position: relative; width: 100%; max-width: 1040px; margin-inline: auto; aspect-ratio: 1040 / 900; min-width: 0;
          -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 55%, transparent 92%);
          mask-image: linear-gradient(to bottom, #000 0%, #000 55%, transparent 92%);
        }
        .about-orbit-ring {
          position: absolute; left: 50%; top: 11%; width: 72%; aspect-ratio: 1 / 1;
          transform: translateX(-50%); animation: about-orbit-rotate 70s linear infinite; will-change: transform;
        }
        .about-orbit-ring:hover { animation-play-state: paused; }
        @keyframes about-orbit-rotate { from { transform: translateX(-50%) rotate(0deg); } to { transform: translateX(-50%) rotate(360deg); } }
        .about-orbit-thumb {
          position: absolute; left: calc(50% + 50% * sin(var(--angle))); top: calc(50% - 50% * cos(var(--angle)));
          width: 15%; aspect-ratio: 1 / 1;
          transform: translate(-50%, -50%) rotate(calc(var(--angle) + var(--tilt)));
          border-radius: 20px; overflow: hidden; background: var(--surface-outer);
          border: 4px solid var(--background);
          outline: 1px solid var(--divider);
          box-shadow:
            0 1px 2px oklch(0 0 0 / 0.06),
            0 8px 16px -4px oklch(0 0 0 / 0.1),
            0 24px 40px -12px oklch(0 0 0 / 0.18);
          transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 500ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .about-orbit-thumb img {
          display: block; width: 100%; height: 100%; object-fit: cover; object-position: top center;
          border-radius: 15px; transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (hover: hover) {
          .about-orbit-thumb:hover {
            transform: translate(-50%, -50%) rotate(var(--angle)) scale(1.14);
            box-shadow:
              0 2px 4px oklch(0 0 0 / 0.08),
              0 16px 28px -6px oklch(0 0 0 / 0.16),
              0 36px 60px -16px oklch(0 0 0 / 0.26);
            z-index: 2;
          }
          .about-orbit-thumb:hover img { transform: scale(1.06); }
        }
        .about-orbit-center {
          position: absolute; left: 50%; top: 51%; transform: translate(-50%, -50%);
          width: min(560px, 54%); display: flex; flex-direction: column; align-items: center; gap: 20px; text-align: center;
          animation: about-center-in 800ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes about-center-in { from { opacity: 0; transform: translate(-50%, calc(-50% + 16px)); } to { opacity: 1; transform: translate(-50%, -50%); } }
        .about-hero-heading { margin: 0; font-family: ${SATOSHI}; font-size: clamp(26px, 3.4cqw, 40px); line-height: 1.2; font-weight: 500; letter-spacing: -0.02em; color: var(--text-primary); text-wrap: balance; }
        .about-hero-desc { margin: 0; max-width: 420px; font-family: ${SATOSHI}; font-size: clamp(16px, 1.6cqw, 19px); line-height: 1.5; color: var(--text-secondary); text-wrap: pretty; }
        .about-hero-cta { margin-top: 4px; height: 44px; padding: 0 26px; font-size: 15px; }

        .about-wordmark { margin-top: -3cqw; width: 100%; display: flex; justify-content: center; line-height: 0.82; overflow: hidden; }
        .about-wordmark-text {
          display: inline-block; font-family: ${SATOSHI}; font-weight: 500; font-size: 15cqw; letter-spacing: -0.055em;
          line-height: 0.9; padding-bottom: 0.06em; color: var(--text-primary); white-space: nowrap;
        }
        .about-wordmark-char {
          display: inline-block; transform: translateY(105%); opacity: 0;
          animation: about-char-up 900ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
          animation-delay: var(--char-delay, 0ms);
        }
        @keyframes about-char-up { to { transform: translateY(0); opacity: 1; } }

        @media (max-width: 809px) {
          .about-hero { padding: 16px 12px 16px; }
          .about-orbit-stage { aspect-ratio: 1 / 1.2; }
          .about-orbit-ring { width: 88%; top: 12%; }
          .about-orbit-thumb { width: 17%; border-radius: 12px; border-width: 2px; }
          .about-orbit-thumb img { border-radius: 9px; }
          .about-orbit-center { width: 66%; top: 50%; gap: 10px; }
          .about-hero-label { height: 28px; padding: 4px 10px; font-size: 12px; }
          .about-hero-heading { font-size: clamp(17px, 4.8cqw, 24px); }
          .about-hero-desc { font-size: 13px; line-height: 19px; }
          .about-hero-cta { height: 36px; padding: 0 16px; font-size: 13px; margin-top: 2px; }
          .about-wordmark { margin-top: 4px; }
        }
        @media (max-width: 420px) {
          .about-hero-desc { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .about-orbit-ring, .about-orbit-center { animation: none; }
          .about-wordmark-char { animation: none; transform: none; opacity: 1; }
          .about-orbit-thumb, .about-orbit-thumb img { transition: none; }
        }
      `}</style>
    </section>
  );
}
