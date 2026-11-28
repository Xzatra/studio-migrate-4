import { createFileRoute, Link } from "@tanstack/react-router";
import { ProfileSidebar } from "@/components/profile-sidebar";
import { MobileHeaderAndMenu } from "@/components/mobile-header-menu";
import { TopStatusBar } from "@/components/top-status-and-hero";
import { ContactFooter } from "@/components/contact-footer";
import { ProjectCard } from "@/components/project-card";
import { worksProjects } from "@/lib/works-config";
import { ArrowLeft, ArrowUpRight, Star } from "lucide-react";
import { useEffect, useRef } from "react";

export const Route = createFileRoute("/works/$slug")({
  head: ({ params }) => {
    const project = worksProjects.find((p) => p.slug === params.slug);
    const title = project ? `${project.name} | Khuram Shahzad` : "Project | Khuram Shahzad";
    const description = project?.description ?? "Selected project by Khuram Shahzad.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(project
          ? [
              { property: "og:image", content: project.image },
              { name: "twitter:image", content: project.image },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: `https://khuramshahzad.com/works/${params.slug}` }],
    };
  },
  component: WorksProjectPage,
});

function WorksProjectPage() {
  const { slug } = Route.useParams();
  const project = worksProjects.find((p) => p.slug === slug);

  return (
    <div className="relative min-h-screen w-full selection:bg-neutral-900 selection:text-white">
      {/* Decorative dotted-texture background layer (gutters only) */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none bg-dotted-texture" />

      {/* Centred page frame */}
      <div className="relative z-10 mx-auto bg-white border-x border-[#E4E4E7] flex flex-col min-h-screen w-[calc(100%-144px)] max-lg:w-[calc(100%-32px)] max-sm:w-[calc(100%-16px)]">
        <MobileHeaderAndMenu />

        <div className="flex-1 flex flex-col lg:flex-row relative w-full">
          {/* Desktop LEFT sidebar */}
          <aside
            className="hidden lg:block w-[304px] shrink-0 p-4 relative bg-white self-stretch"
            aria-label="Desktop Profile Sidebar Container"
          >
            <div className="sticky top-4 h-[calc(100dvh-32px)] w-full z-20">
              <ProfileSidebar />
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0 flex flex-col border-t border-[#E4E4E7] lg:border-t-0 lg:border-l lg:border-[#E4E4E7]">
            <TopStatusBar />

            {project ? (
              <ProjectDetail project={project} />
            ) : (
              <section className="work-detail-section" aria-labelledby="work-detail-heading">
                <div className="work-detail-inner">
                  <div className="work-detail-missing">
                    <h1 id="work-detail-heading" className="work-detail-title">
                      Project not found
                    </h1>
                    <p className="work-detail-desc">
                      The project you’re looking for doesn’t exist or may have been moved.
                    </p>
                    <Link to="/works" className="work-detail-cta">
                      Back to all works
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </section>
            )}

            <ContactFooter />
          </main>
        </div>
      </div>

      <style>{`
        .work-detail-section {
          width: 100%;
          background: #ffffff;
          padding: 0 24px 80px;
          box-sizing: border-box;
        }
        .work-detail-inner {
          width: 100%;
          max-width: 1000px;
          margin-inline: auto;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 48px;
        }

        /* Back link */
        .work-detail-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 14px;
          line-height: 20px;
          font-weight: 500;
          letter-spacing: -0.28px;
          color: #52525b;
          text-decoration: none;
          transition: color 200ms ease;
        }
        .work-detail-back:hover { color: #09090b; }
        .work-detail-back:focus-visible {
          outline: none;
          box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #27272a;
          border-radius: 6px;
        }
        .work-detail-back-icon { width: 16px; height: 16px; }

        /* Hero image, full width, 516px desktop, 48px radius, cover */
        .work-detail-hero {
          width: 100%;
          height: 516px;
          border-radius: 48px;
          overflow: hidden;
          background: #fafafa;
        }
        .work-detail-hero img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 50%;
        }

        /* Title, 64px/64px, weight 500, -3.2px */
        .work-detail-title {
          margin: 0;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 64px;
          line-height: 64px;
          font-weight: 500;
          letter-spacing: -3.2px;
          color: #09090b;
          text-align: center;
        }

        /* Body, first row two equal columns, 40px gap */
        .work-detail-body {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .work-detail-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 40px;
          align-items: start;
        }

        /* Metadata */
        .work-meta {
          max-width: 300px;
          display: flex;
          flex-direction: column;
        }
        .work-meta-row {
          display: grid;
          grid-template-columns: 140px 140px;
          gap: 20px;
          padding: 12px 0;
          border-bottom: 1px solid #e4e4e7;
        }
        .work-meta-row:last-child { border-bottom: none; }
        .work-meta-label {
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 14px;
          line-height: 20px;
          font-weight: 400;
          letter-spacing: -0.28px;
          color: #a1a1aa;
          text-transform: uppercase;
        }
        .work-meta-value {
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 14px;
          line-height: 20px;
          font-weight: 500;
          letter-spacing: -0.28px;
          color: #09090b;
        }

        /* Supporting half-width image */
        .work-support-half {
          width: 100%;
          aspect-ratio: 1 / 1;
          border-radius: 48px;
          overflow: hidden;
          background: #fafafa;
          margin-top: 24px;
        }
        .work-support-half img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 50%;
        }

        /* Content typography */
        .work-content { display: flex; flex-direction: column; gap: 48px; }
        .work-block { display: flex; flex-direction: column; gap: 16px; }
        .work-h-major {
          margin: 0;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 24px;
          line-height: 31.2px;
          font-weight: 500;
          letter-spacing: -0.48px;
          color: #09090b;
        }
        .work-h-sub {
          margin: 0;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 18px;
          line-height: 23.4px;
          font-weight: 500;
          letter-spacing: -0.36px;
          color: #09090b;
        }
        .work-para {
          margin: 0;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 16px;
          line-height: 24px;
          font-weight: 400;
          letter-spacing: -0.32px;
          color: #52525b;
        }

        /* Full-width image, 1.97:1 */
        .work-support-full {
          width: 100%;
          aspect-ratio: 1.97 / 1;
          border-radius: 48px;
          overflow: hidden;
          background: #fafafa;
        }
        .work-support-full img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 50%;
        }

        /* Final two-column row: square detail image + copy */
        .work-final-row {
          display: grid;
          grid-template-columns: minmax(0, 304px) minmax(0, 1fr);
          gap: 40px;
          align-items: start;
        }
        .work-detail-square {
          width: 100%;
          max-width: 304px;
          aspect-ratio: 1 / 1;
          border-radius: 48px;
          overflow: hidden;
          background: #fafafa;
        }
        .work-detail-square img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 50%;
        }

        /* Results panel */
        .work-results {
          background: #f4f4f5;
          border-radius: 56px;
          padding: 32px 12px 12px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .work-results-intro { padding: 0 20px; }
        .work-results-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }
        .work-result-card {
          background: #fafafa;
          border-radius: 48px;
          padding: 32px 24px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .work-result-label {
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 14px;
          line-height: 20px;
          font-weight: 400;
          letter-spacing: -0.28px;
          color: #a1a1aa;
          text-transform: uppercase;
        }
        .work-result-value {
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 24px;
          line-height: 31.2px;
          font-weight: 500;
          letter-spacing: -0.48px;
          color: #09090b;
        }

        /* Not-found state */
        .work-detail-missing {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
        }
        .work-detail-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 40px;
          padding: 10px 24px;
          border-radius: 10px;
          background: #27272a;
          color: #ffffff;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 14px;
          line-height: 20px;
          font-weight: 500;
          text-decoration: none;
          box-shadow: inset 0 3px 1px rgba(255, 255, 255, 0.1);
        }

        /* Related works */
        .work-related-section {
          width: 100%;
          background: #ffffff;
          padding: 80px 24px;
          box-sizing: border-box;
        }
        .work-related-inner {
          width: 100%;
          max-width: 1000px;
          margin-inline: auto;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 48px;
        }
        .work-related-head { display: flex; flex-direction: column; gap: 12px; }
        .work-related-label {
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          height: 36px;
          padding: 8px 14px;
          border-radius: 50px;
          background: linear-gradient(198deg, #27272a 0%, #141414 100%);
          color: #ffffff;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 14px;
          line-height: 20px;
          font-weight: 500;
          letter-spacing: -0.28px;
        }
        .work-related-heading {
          margin: 0;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 48px;
          line-height: 52px;
          font-weight: 500;
          letter-spacing: -2.4px;
          color: #09090b;
        }
        .work-related-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .work-live-btn { margin-top: 20px; }
        .work-ba { display: flex; flex-direction: column; gap: 20px; }
        .work-ba-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .work-ba-card { margin: 0; background: var(--surface-outer); border-radius: 40px; padding: 12px; display: flex; flex-direction: column; }
        .work-ba-frame { height: 520px; overflow-y: auto; border-radius: 28px; background: var(--surface-inner); scrollbar-width: none; -ms-overflow-style: none; }
        .work-ba-frame::-webkit-scrollbar { display: none; }
        .work-ba-frame img { display: block; width: 100%; height: auto; }
        @media (max-width: 809px) {
          .work-ba-grid { grid-template-columns: 1fr; }
          .work-ba-card { border-radius: 32px; }
          .work-ba-frame { height: 420px; border-radius: 22px; }
        }
        .work-ads { display: flex; flex-direction: column; gap: 20px; }
        .work-ads-grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 16px; align-items: center; }
        .work-ads-card { background: var(--surface-outer); border-radius: 40px; padding: 12px; }
        .work-ads-card img { display: block; width: 100%; height: auto; border-radius: 28px; }
        .work-quote { margin: 0; background: var(--surface-outer); border-radius: 56px; padding: 40px; display: flex; flex-direction: column; gap: 24px; }
        .work-quote-body { margin: 0; display: flex; flex-direction: column; gap: 12px; }
        .work-quote-body p { margin: 0; font-size: 16px; line-height: 24px; letter-spacing: -0.32px; color: var(--text-secondary); }
        .work-quote-foot { display: flex; align-items: center; gap: 12px; }
        .work-quote-avatar { width: 40px; height: 40px; border-radius: 9999px; object-fit: cover; }
        .work-quote-name { font-size: 16px; font-weight: 500; color: var(--text-primary); }
        .work-quote-stars { margin-left: auto; display: inline-flex; gap: 2px; color: var(--brand-yellow-deep); }

        /* Tablet */
        @media (max-width: 1199px) {
          .work-detail-title { font-size: 48px; line-height: 48px; }
          .work-related-heading { font-size: 40px; line-height: 44px; }
        }

        /* Mobile */
        @media (max-width: 809px) {
          .work-detail-section { padding: 120px 16px 48px; }
          .work-detail-hero { height: 320px; border-radius: 32px; }
          .work-detail-title { font-size: 36px; line-height: 36px; letter-spacing: -1.8px; }
          .work-detail-row { grid-template-columns: 1fr; gap: 32px; }
          .work-meta { max-width: 100%; }
          .work-meta-row { grid-template-columns: 1fr 1fr; gap: 16px; }
          .work-support-half, .work-support-full, .work-detail-square { border-radius: 32px; }
          .work-final-row { grid-template-columns: 1fr; gap: 24px; }
          .work-detail-square { max-width: 100%; }
          .work-results { border-radius: 40px; padding: 24px 12px 12px; }
          .work-results-grid { grid-template-columns: 1fr; }
          .work-result-card { border-radius: 32px; padding: 24px; }
          .work-related-section { padding: 48px 16px; }
          .work-related-heading { font-size: 32px; line-height: 36px; letter-spacing: -1.6px; }
          .work-related-grid { grid-template-columns: 1fr; }
          .work-ads-grid { grid-template-columns: 1fr; }
          .work-ads-card { border-radius: 32px; }
          .work-quote { border-radius: 40px; padding: 24px; }
        }
      `}</style>
    </div>
  );
}

type ProjectDetailProps = {
  project: (typeof worksProjects)[number];
};

/** Scrolls the full-page screenshot down on hover, back to top on leave. */
function AutoScrollFrame({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef<number | null>(null);

  const stop = () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
  };

  useEffect(() => stop, []);

  const start = () => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stop();
    const speed = 250; // px per second
    let last = performance.now();
    const step = (now: number) => {
      const max = el.scrollHeight - el.clientHeight;
      const dt = (now - last) / 1000;
      last = now;
      el.scrollTop = Math.min(max, el.scrollTop + speed * dt);
      if (el.scrollTop < max - 0.5) raf.current = requestAnimationFrame(step);
      else raf.current = null;
    };
    raf.current = requestAnimationFrame(step);
  };

  const reset = () => {
    stop();
    ref.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      ref={ref}
      className="work-ba-frame"
      onMouseEnter={start}
      onMouseLeave={reset}
      onWheel={stop}
      onTouchStart={stop}
    >
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}

function ProjectDetail({ project }: ProjectDetailProps) {
  // Related works: exclude current project, take next two.
  const related = worksProjects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      <section className="work-detail-section" aria-labelledby="work-detail-heading">
        <div className="work-detail-inner">
          <Link to="/works" className="work-detail-back">
            <ArrowLeft className="work-detail-back-icon" aria-hidden="true" />
            All Works
          </Link>

          {/* 1. Hero image */}
          <div className="work-detail-hero">
            <img src={project.image} alt={project.alt} loading="eager" fetchPriority="high" />
          </div>

          {/* 2. Project title */}
          <h1 id="work-detail-heading" className="work-detail-title">
            {project.name}
          </h1>

          {/* 3. Project body */}
          <div className="work-detail-body">
            {/* First row: metadata + supporting image (left) | Key Highlights (right) */}
            <div className="work-detail-row">
              {/* Left column */}
              <div>
                <dl className="work-meta">
                  <div className="work-meta-row">
                    <dt className="work-meta-label">Client</dt>
                    <dd className="work-meta-value">{project.client}</dd>
                  </div>
                  {project.timeline && (
                    <div className="work-meta-row">
                      <dt className="work-meta-label">Timeline</dt>
                      <dd className="work-meta-value">{project.timeline}</dd>
                    </div>
                  )}
                  <div className="work-meta-row">
                    <dt className="work-meta-label">Industry</dt>
                    <dd className="work-meta-value">{project.industry}</dd>
                  </div>
                  <div className="work-meta-row">
                    <dt className="work-meta-label">Scope</dt>
                    <dd className="work-meta-value" style={{ textTransform: "none" }}>
                      {project.scope}
                    </dd>
                  </div>
                </dl>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark gap-2 work-live-btn"
                  >
                    View live site
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                )}
              </div>

              {/* Right column: Challenge, Work, Outcome */}
              <div className="work-content">
                <div className="work-block">
                  <h2 className="work-h-major">The challenge</h2>
                  <p className="work-para">{project.challenge}</p>
                </div>
                <div className="work-block">
                  <h2 className="work-h-sub">The work</h2>
                  <p className="work-para">{project.work}</p>
                </div>
                {project.highlights.map((block) => (
                  <div className="work-block" key={block.title}>
                    <h2 className="work-h-sub">{block.title}</h2>
                    <p className="work-para">{block.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Real before/after website screenshots from the KDM Growth case study */}
            {project.beforeAfter && (
              <div className="work-ba">
                <h2 className="work-h-major">Before and after</h2>
                <div className="work-ba-grid">
                  {(["before", "after"] as const).map((key) => (
                    <figure className="work-ba-card" key={key}>
                      <AutoScrollFrame
                        src={project.beforeAfter![key]}
                        alt={`${project.name} website ${key} the redesign`}
                      />
                    </figure>
                  ))}
                </div>
              </div>
            )}

            <div className="work-block">
              <h2 className="work-h-major">The outcome</h2>
              <p className="work-para">{project.outcome}</p>
            </div>

            {project.adsResults && project.adsResults.length > 0 && (
              <div className="work-ads">
                <h2 className="work-h-major">Ad campaign results</h2>
                <div className="work-ads-grid">
                  {project.adsResults.map((img) => (
                    <div className="work-ads-card" key={img.src}>
                      <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.testimonial && (
              <figure className="work-quote">
                <blockquote className="work-quote-body">
                  {project.testimonial.quote.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </blockquote>
                <figcaption className="work-quote-foot">
                  <img
                    src={project.testimonial.avatar}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="work-quote-avatar"
                  />
                  <span className="work-quote-name">{project.testimonial.name}</span>
                  <span className="work-quote-stars" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star
                        key={i}
                        aria-hidden="true"
                        className="h-4 w-4"
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    ))}
                  </span>
                </figcaption>
              </figure>
            )}

            {/* Results panel, qualitative observations only, no numerical metrics */}
            <div className="work-results">
              <div className="work-results-intro">
                <h2 className="work-h-major">Outcome</h2>
                <p className="work-para" style={{ marginTop: "12px" }}>
                  What changed after the work, described qualitatively, not as measured figures.
                </p>
              </div>
              <div className="work-results-grid">
                {project.results.map((r) => (
                  <div className="work-result-card" key={r.label}>
                    <span className="work-result-label">{r.label}</span>
                    <span className="work-result-value">{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related work */}
      <section className="work-related-section" aria-labelledby="work-related-heading">
        <div className="work-related-inner">
          <div className="work-related-head">
            <span className="work-related-label">Works</span>
            <h2 id="work-related-heading" className="work-related-heading">
              Explore More Works
            </h2>
          </div>
          <div className="work-related-grid">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
