import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import {
  homepageTestimonialSubset,
  testimonialsConfig,
  type Testimonial,
} from "@/lib/testimonials-config";
import { HlsVideoPlayer } from "@/components/hls-video-player";

/*
 * Testimonials section (homepage), grid of all video testimonials.
 * Every video sits in its own card. Clicking a card's poster plays that
 * video in place (no autoplay on load). Only one video plays at a time.
 */

export function Testimonials() {
  const items = homepageTestimonialSubset;
  const [playing, setPlaying] = useState<string | null>(null);
  const section = useInViewLocal();

  return (
    <section
      id="testimonials"
      className={`vt-section w-full${section.ready ? " vt-ready" : ""}`}
      aria-labelledby="testimonials-heading"
    >
      <div className="vt-inner">
        <div className="vt-head">
          <span className="section-label">{testimonialsConfig.label}</span>
          <h2 id="testimonials-heading" className="vt-heading">
            {testimonialsConfig.heading}
          </h2>
        </div>

        <div
          ref={section.ref}
          className={`vt-grid vt-reveal${section.inView ? " is-visible" : ""}`}
        >
          {items.map((it, i) => (
            <VideoTile
              key={it.id}
              item={it}
              index={i}
              isPlaying={playing === it.id}
              onPlay={() => setPlaying(it.id)}
            />
          ))}
        </div>
      </div>

      <style>{`
        .vt-section { padding: 80px 24px; background: #ffffff; }
        .vt-inner { width: 100%; max-width: 1000px; margin-inline: auto; min-width: 0; }
        .vt-head {
          display: flex; flex-direction: column; align-items: center;
          text-align: center; margin-bottom: 48px;
        }
        .vt-heading {
          margin: 12px 0 0; max-width: 720px;
          font-family: "Satoshi",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
          font-size: 48px; line-height: 52px; font-weight: 500;
          letter-spacing: -2.4px; color: #09090b; text-wrap: balance;
        }

        .vt-grid {
          display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px;
        }
        .vt-card {
          display: flex; flex-direction: column; background: #fafafa;
          border-radius: 28px; padding: 10px; min-width: 0;
          transition: box-shadow 250ms ease;
        }
        .vt-card:hover { box-shadow: 0 12px 30px rgba(0,0,0,0.10); }
        .vt-media {
          position: relative; width: 100%; aspect-ratio: 16 / 9;
          border-radius: 20px; overflow: hidden; background: #000;
        }
        .vt-poster-btn {
          position: absolute; inset: 0; border: 0; padding: 0; margin: 0;
          cursor: pointer; background: #000; display: block; width: 100%; height: 100%;
        }
        .vt-poster-btn:focus-visible { outline: none; box-shadow: inset 0 0 0 3px #09090b; }
        .vt-poster-img {
          display: block; width: 100%; height: 100%; object-fit: cover;
          transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .vt-poster-btn:hover .vt-poster-img { transform: scale(1.03); }
        .vt-play {
          position: absolute; left: 16px; bottom: 16px;
          display: inline-flex; align-items: center; justify-content: center;
          width: 48px; height: 48px; border-radius: 999px;
          background: rgba(255,255,255,0.92); color: #09090b;
          box-shadow: 0 6px 18px rgba(0,0,0,0.25);
          transition: transform 200ms ease;
        }
        .vt-poster-btn:hover .vt-play { transform: scale(1.08); }
        .vt-play-icon { width: 18px; height: 18px; margin-left: 2px; fill: currentColor; }
        .vt-video-el { display: block; width: 100%; height: 100%; object-fit: contain; }
        .vt-meta {
          display: flex; align-items: baseline; gap: 10px; padding: 14px 8px 6px; min-width: 0;
        }
        .vt-num {
          font-family: "Satoshi",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
          font-size: 13px; line-height: 18px; font-weight: 500; color: #a1a1aa;
          font-variant-numeric: tabular-nums; flex-shrink: 0;
        }
        .vt-identity { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
        .vt-name {
          font-family: "Satoshi",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
          font-size: 16px; line-height: 20px; font-weight: 500; color: #09090b;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .vt-role {
          font-family: "Satoshi",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
          font-size: 14px; line-height: 20px; color: #71717a;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }

        @media (max-width: 1199px) {
          .vt-heading { font-size: 40px; line-height: 43.33px; letter-spacing: -2px; }
          .vt-grid { gap: 16px; }
        }
        @media (max-width: 809px) {
          .vt-section { padding: 48px 16px; }
          .vt-heading { font-size: 32px; line-height: 34.67px; letter-spacing: -1.6px; }
          .vt-head { margin-bottom: 32px; }
          .vt-grid { grid-template-columns: minmax(0, 1fr); gap: 14px; }
          .vt-card { border-radius: 22px; padding: 8px; }
          .vt-media { border-radius: 16px; }
          .vt-play { width: 42px; height: 42px; left: 12px; bottom: 12px; }
        }

        .vt-ready .vt-reveal { opacity: 0; transform: translateY(16px); }
        .vt-reveal.is-visible { animation: vt-fade-up 600ms cubic-bezier(0.22, 1, 0.36, 1) both; }
        @keyframes vt-fade-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) {
          .vt-reveal, .vt-ready .vt-reveal { opacity: 1; transform: none; animation: none; }
        }
      `}</style>
    </section>
  );
}

function VideoTile({
  item,
  index,
  isPlaying,
  onPlay,
}: {
  item: Testimonial;
  index: number;
  isPlaying: boolean;
  onPlay: () => void;
}) {
  return (
    <article className="vt-card">
      <div className="vt-media">
        {isPlaying ? (
          <HlsVideoPlayer
            src={item.videoSrc ?? ""}
            isHls={item.isHls}
            poster={item.poster}
            captionsSrc={item.captionsSrc}
            className="vt-video-el"
            autoPlay
          />
        ) : (
          <button
            type="button"
            className="vt-poster-btn"
            onClick={onPlay}
            aria-label={`Play ${item.authorName}'s video testimonial`}
          >
            <img
              src={item.poster}
              alt=""
              loading="lazy"
              decoding="async"
              className="vt-poster-img"
            />
            <span className="vt-play" aria-hidden="true">
              <Play className="vt-play-icon" strokeWidth={1.5} />
            </span>
          </button>
        )}
      </div>
      <div className="vt-meta">
        <span className="vt-num">{String(index + 1).padStart(2, "0")}</span>
        <div className="vt-identity">
          <span className="vt-name">{item.authorName}</span>
          {item.authorRole && item.authorRole !== item.authorName ? (
            <span className="vt-role">{item.authorRole}</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function useInViewLocal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, inView, ready };
}
