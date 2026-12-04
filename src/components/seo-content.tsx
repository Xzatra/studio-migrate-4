import type { ReactNode } from "react";

/*
 * Long-form page copy, broken into a scannable section that sits below a
 * page's main grid (Services, Works, Blog). Label + heading + short intro,
 * then numbered point cards, then a dark "next step" panel with links.
 */

export type SeoPoint = { title: string; body: ReactNode };

export function SeoContent({
  id,
  label,
  heading,
  intro,
  points,
  nextTitle,
  nextBody,
  nextLinks,
  cta,
}: {
  id: string;
  label: string;
  heading: ReactNode;
  intro: ReactNode;
  points: SeoPoint[];
  nextTitle: string;
  nextBody: ReactNode;
  nextLinks?: ReactNode;
  cta?: ReactNode;
}) {
  return (
    <section className="seo-section" aria-labelledby={id}>
      <div className="seo-inner">
        <header className="seo-head">
          <span className="section-label">{label}</span>
          <h2 id={id} className="seo-heading">
            {heading}
          </h2>
          <p className="seo-intro">{intro}</p>
        </header>

        <ol className="seo-grid">
          {points.map((point, i) => (
            <li key={point.title} className="seo-card" data-reveal="item">
              <span className="seo-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="seo-card-title">{point.title}</h3>
              <p className="seo-card-body">{point.body}</p>
            </li>
          ))}
        </ol>

        <div className="seo-next">
          <div className="seo-next-copy">
            <h3 className="seo-next-title">{nextTitle}</h3>
            <p className="seo-next-body">{nextBody}</p>
          </div>
          {nextLinks ? <div className="seo-chips">{nextLinks}</div> : null}
          {cta ? <div className="seo-cta">{cta}</div> : null}
        </div>
      </div>

      <style>{`
        .seo-section {
          width: 100%;
          padding: clamp(48px, 8vw, 96px) clamp(16px, 3vw, 24px) clamp(24px, 4vw, 48px);
          background: var(--background);
        }
        .seo-inner {
          max-width: 1000px;
          margin-inline: auto;
          display: flex;
          flex-direction: column;
          gap: clamp(28px, 4vw, 40px);
          padding-top: clamp(40px, 6vw, 64px);
          border-top: 1px dashed var(--divider);
        }
        .seo-head {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 16px;
        }
        .seo-heading {
          margin: 0;
          max-width: 720px;
          font-size: clamp(26px, 3.6vw, 44px);
          line-height: 1.08;
          font-weight: 500;
          letter-spacing: -0.045em;
          color: var(--text-primary);
        }
        .seo-intro {
          margin: 0;
          max-width: 620px;
          font-size: 16px;
          line-height: 1.6;
          letter-spacing: -0.01em;
          color: var(--text-secondary);
        }
        .seo-grid {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }
        .seo-card {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: clamp(22px, 3vw, 32px);
          border-radius: clamp(24px, 3vw, 36px);
          background: var(--surface-outer);
        }
        .seo-num {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          margin-bottom: 8px;
          border-radius: 12px;
          background-color: var(--control-dark);
          background-image: var(--icon-shine);
          color: var(--background);
          font-size: 13px;
          font-weight: 500;
          letter-spacing: -0.02em;
          box-shadow: inset 0 3px 1px oklch(1 0 0 / 0.1);
        }
        .seo-card-title {
          margin: 0;
          font-size: clamp(18px, 1.8vw, 20px);
          line-height: 1.25;
          font-weight: 500;
          letter-spacing: -0.03em;
          color: var(--text-primary);
        }
        .seo-card-body {
          margin: 0;
          font-size: 15px;
          line-height: 1.6;
          letter-spacing: -0.01em;
          color: var(--text-secondary);
        }
        .seo-card-body a,
        .seo-next-body a {
          color: inherit;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .seo-next {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          gap: 20px 32px;
          padding: clamp(24px, 3.5vw, 40px);
          border-radius: clamp(28px, 4vw, 48px);
          background-color: var(--sidebar-bg);
          background-image: radial-gradient(72% 100% at 22.5% 6.6%, oklch(1 0 0 / 0.12) 0%, oklch(1 0 0 / 0) 100%);
          color: var(--sidebar-text);
        }
        .seo-next-copy { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
        .seo-next-title {
          margin: 0;
          font-size: clamp(20px, 2.2vw, 26px);
          line-height: 1.2;
          font-weight: 500;
          letter-spacing: -0.035em;
          color: var(--sidebar-text);
        }
        .seo-next-body {
          margin: 0;
          max-width: 560px;
          font-size: 15px;
          line-height: 1.6;
          color: var(--sidebar-muted);
        }
        .seo-chips {
          grid-column: 1 / -1;
          grid-row: 2;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .seo-chips a {
          display: inline-flex;
          align-items: center;
          height: 36px;
          padding: 0 14px;
          border-radius: 100px;
          background: oklch(1 0 0 / 0.08);
          color: var(--sidebar-text);
          font-size: 13px;
          font-weight: 500;
          letter-spacing: -0.02em;
          text-decoration: none;
          transition: background-color 200ms ease;
        }
        .seo-chips a:hover { background: oklch(1 0 0 / 0.16); }
        .seo-cta { grid-column: 2; grid-row: 1; }
        @media (max-width: 809px) {
          .seo-grid { grid-template-columns: minmax(0, 1fr); gap: 12px; }
          .seo-next { grid-template-columns: minmax(0, 1fr); }
          .seo-cta { grid-column: 1; grid-row: 3; }
          .seo-cta > * { width: 100%; }
        }
      `}</style>
    </section>
  );
}
