/*
 * About hero — matches the template composition: a rotating arc of rounded
 * thumbnails that fades out toward the bottom, a centred heading + short
 * description inside the arc, and a full-width oversized wordmark below.
 * The wordmark is measured and resized so it always spans the full width.
 * Reduced motion shows a static ring.
 */
import { useEffect, useRef } from "react";

const SATOSHI = '"Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

/* Scales the text so its rendered width exactly fills its container. */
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
      const natural = el.scrollWidth;
      if (!natural) return;
      el.style.fontSize = `${(100 * available) / natural}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [text]);

  return (
    <div ref={wrapRef} className="about-wordmark" aria-hidden="true">
      <span ref={textRef}>{text}</span>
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

const heroConfig = {
  heading: "I help businesses turn scattered leads into connected GoHighLevel systems.",
  description:
    "Founder of KDM Growth. I work across CRM setup, automation, AI agents, funnels and practical training.",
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
              style={{ "--angle": `${i * ORBIT_STEP}deg` } as React.CSSProperties}
            >
              <img src={`${src}?scale-down-to=512`} alt="" loading="lazy" decoding="async" />
            </span>
          ))}
        </div>

        <div className="about-orbit-center">
          <h1 id="about-hero-heading" className="about-hero-heading">
            {heroConfig.heading}
          </h1>
          <p className="about-hero-desc">{heroConfig.description}</p>
        </div>
      </div>

      <FitWordmark text={heroConfig.wordmark} />

      <style>{`
        .about-hero { width: 100%; background: #ffffff; padding: 24px 24px 24px; box-sizing: border-box; container-type: inline-size; overflow: hidden; }
        .about-orbit-stage {
          position: relative; width: 100%; max-width: 1040px; margin-inline: auto; aspect-ratio: 1040 / 900; min-width: 0;
          -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 58%, transparent 94%);
          mask-image: linear-gradient(to bottom, #000 0%, #000 58%, transparent 94%);
        }
        .about-orbit-ring {
          position: absolute; left: 50%; top: 11%; width: 72%; aspect-ratio: 1 / 1;
          transform: translateX(-50%); animation: about-orbit-rotate 60s linear infinite; will-change: transform;
        }
        @keyframes about-orbit-rotate { from { transform: translateX(-50%) rotate(0deg); } to { transform: translateX(-50%) rotate(360deg); } }
        .about-orbit-thumb {
          position: absolute; left: calc(50% + 50% * sin(var(--angle))); top: calc(50% - 50% * cos(var(--angle)));
          width: 15%; aspect-ratio: 1 / 1; transform: translate(-50%, -50%) rotate(var(--angle));
          border-radius: 18px; overflow: hidden; background: #f4f4f5;
          border: 1px solid #e4e4e7;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
        }
        .about-orbit-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top center; }
        .about-orbit-center {
          position: absolute; left: 50%; top: 51%; transform: translate(-50%, -50%);
          width: min(560px, 54%); display: flex; flex-direction: column; align-items: center; gap: 20px; text-align: center;
        }
        .about-hero-heading { margin: 0; font-family: ${SATOSHI}; font-size: clamp(26px, 3.4cqw, 40px); line-height: 1.2; font-weight: 500; letter-spacing: -0.02em; color: #09090b; text-wrap: balance; }
        .about-hero-desc { margin: 0; max-width: 420px; font-family: ${SATOSHI}; font-size: clamp(16px, 1.6cqw, 19px); line-height: 1.5; color: #52525b; text-wrap: pretty; }
        .about-wordmark { margin-top: -3cqw; width: 100%; text-align: center; line-height: 0.82; overflow: hidden; }
        .about-wordmark span {
          display: inline-block; font-family: ${SATOSHI}; font-weight: 500; font-size: 15.5cqw; letter-spacing: -0.055em;
          line-height: 0.82; padding-bottom: 0.04em; color: var(--color-text-primary); white-space: nowrap;
        }
        @media (max-width: 809px) {
          .about-hero { padding: 16px 12px 16px; }
          .about-orbit-stage { aspect-ratio: 1 / 1.15; }
          .about-orbit-ring { width: 86%; top: 12%; }
          .about-orbit-thumb { width: 17%; border-radius: 10px; }
          .about-orbit-center { width: 64%; top: 50%; gap: 10px; }
          .about-hero-heading { font-size: clamp(18px, 5cqw, 24px); }
          .about-hero-desc { font-size: 14px; line-height: 20px; }
          .about-wordmark { margin-top: 4px; }
        }
        @media (prefers-reduced-motion: reduce) { .about-orbit-ring { animation: none; } }
      `}</style>
    </section>
  );
}
