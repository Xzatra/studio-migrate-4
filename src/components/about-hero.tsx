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

const orbitImages = [
  "https://framerusercontent.com/images/hVYK0WSNcPdBxQHQADe9z8zLLw.png",
  "https://framerusercontent.com/images/xiLzZgy3jYf4lkNwFRCA2YicvCs.png",
  "https://framerusercontent.com/images/E3MtlfQVIcRkQpQvdZeHXrreyUU.png",
  "https://framerusercontent.com/images/DlaZyYukLrgCyOwnLbFDrjNPWyw.png",
  "https://framerusercontent.com/images/ASn2v5JIG69kj4XZBiajqgyWH0.png",
  "https://framerusercontent.com/images/MKw8sF9d2zeVtAMFYWYv9RepLPg.png",
  "https://framerusercontent.com/images/KM6WeLGUWNNbbqORGf2TfTxg.png",
  "https://framerusercontent.com/images/DCyoSe4o70ddOEhiWamZ5Cm8V4k.png",
  "https://framerusercontent.com/images/q1KELJ5MACxL8MnzmCJrpopJVCo.png",
  "https://framerusercontent.com/images/rfjs12UXWVa5GLRXNd7S13bWw8Q.png",
];

// 10 images used twice around a 20-position ring (18° spacing).
const orbitSlots = [...orbitImages, ...orbitImages];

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
              style={{ "--angle": `${i * 18}deg` } as React.CSSProperties}
            >
              <img src={`${src}?width=320&height=320`} alt="" loading="lazy" />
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
        .about-hero { width: 100%; background: #ffffff; padding: 0 24px 24px; box-sizing: border-box; container-type: inline-size; overflow: hidden; }
        .about-orbit-stage {
          position: relative; width: 100%; max-width: 1040px; margin-inline: auto; aspect-ratio: 1040 / 820; min-width: 0;
          -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 55%, transparent 92%);
          mask-image: linear-gradient(to bottom, #000 0%, #000 55%, transparent 92%);
        }
        .about-orbit-ring {
          position: absolute; left: 50%; top: 4%; width: 74%; aspect-ratio: 1 / 1;
          transform: translateX(-50%); animation: about-orbit-rotate 60s linear infinite; will-change: transform;
        }
        @keyframes about-orbit-rotate { from { transform: translateX(-50%) rotate(0deg); } to { transform: translateX(-50%) rotate(360deg); } }
        .about-orbit-thumb {
          position: absolute; left: calc(50% + 50% * sin(var(--angle))); top: calc(50% - 50% * cos(var(--angle)));
          width: 12%; aspect-ratio: 1 / 1; transform: translate(-50%, -50%) rotate(var(--angle));
          border-radius: 16px; overflow: hidden; background: #f4f4f5;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);
        }
        .about-orbit-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
        .about-orbit-center {
          position: absolute; left: 50%; top: 41%; transform: translate(-50%, -50%);
          width: min(420px, 46%); display: flex; flex-direction: column; align-items: center; gap: 16px; text-align: center;
        }
        .about-hero-heading { margin: 0; font-family: ${SATOSHI}; font-size: 24px; line-height: 1.3; font-weight: 500; letter-spacing: -0.48px; color: #09090b; }
        .about-hero-desc { margin: 0; max-width: 300px; font-family: ${SATOSHI}; font-size: 14px; line-height: 20px; color: #52525b; }
        .about-wordmark { margin-top: -3cqw; width: 100%; text-align: center; line-height: 0.82; overflow: hidden; }
        .about-wordmark span {
          display: inline-block; font-family: ${SATOSHI}; font-weight: 500; font-size: 15.5cqw; letter-spacing: -0.055em;
          line-height: 0.82; padding-bottom: 0.04em; color: var(--color-text-primary); white-space: nowrap;
        }
        @media (max-width: 1199px) { .about-hero-heading { font-size: 20px; } }
        @media (max-width: 809px) {
          .about-hero { padding: 0 12px 16px; }
          .about-orbit-stage { aspect-ratio: 1 / 1.05; }
          .about-orbit-ring { width: 92%; top: 6%; }
          .about-orbit-thumb { width: 14%; border-radius: 10px; }
          .about-orbit-center { width: 68%; top: 44%; gap: 10px; }
          .about-hero-heading { font-size: 17px; }
          .about-hero-desc { font-size: 13px; line-height: 18px; }
          .about-wordmark { margin-top: 4px; }
        }
        @media (prefers-reduced-motion: reduce) { .about-orbit-ring { animation: none; } }
      `}</style>
    </section>
  );
}
