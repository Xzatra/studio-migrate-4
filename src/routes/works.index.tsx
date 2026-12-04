import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SeoContent } from "@/components/seo-content";
import { useState } from "react";
import { ProfileSidebar } from "@/components/profile-sidebar";
import { MobileHeaderAndMenu } from "@/components/mobile-header-menu";
import { TopStatusBar } from "@/components/top-status-and-hero";
import { ContactFooter } from "@/components/contact-footer";
import { ProjectCard } from "@/components/project-card";
import {
  worksProjects,
  worksCategories,
  WorksCategoryIcon,
  worksFilterTabs,
} from "@/lib/works-config";

export const Route = createFileRoute("/works/")({
  head: () => ({
    meta: [
      {
        title: "Selected Work | Khuram Shahzad",
      },
      {
        name: "description",
        content:
          "CRM systems, funnels, websites, ad campaigns and training built by Khuram Shahzad for real businesses.",
      },
      { property: "og:title", content: "Selected Work | Khuram Shahzad" },
      {
        property: "og:description",
        content:
          "CRM systems, funnels, websites, ad campaigns and training built by Khuram Shahzad for real businesses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://khuramshahzad.com/works" }],
  }),
  component: WorksPage,
});

function WorksPage() {
  const [active, setActive] = useState<(typeof worksFilterTabs)[number]>("All");
  const filtered =
    active === "All" ? worksProjects : worksProjects.filter((p) => p.category === active);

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

            {/* ── Works listing: heading + filter tabs + gallery ── */}
            <section className="works-section" aria-labelledby="works-heading">
              <div className="works-inner">
                <h1 id="works-heading" className="works-heading">
                  <span className="works-line">CRM, automation</span>
                  <span className="works-line">&amp; ads projects</span>
                </h1>

                {/* Category filter, single icon strip, as in the template */}
                <div className="works-cats" role="tablist" aria-label="Filter work by category">
                  {worksCategories.map((cat) => {
                    const isActive = active === cat.label;
                    return (
                      <button
                        key={cat.label}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`works-cat-item${isActive ? " works-cat-active" : ""}`}
                        onClick={() => setActive(cat.label)}
                      >
                        <span className="works-cat-tile">
                          <WorksCategoryIcon name={cat.icon} />
                        </span>
                        <span className="works-cat-label">{cat.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Gallery, two equal columns, square cards */}
                <div className="works-grid">
                  {filtered.map((project, index) => (
                    <ProjectCard key={project.slug} project={project} revealDelay={index * 60} />
                  ))}
                </div>
              </div>
            </section>

            <SeoContent
              id="works-seo-heading"
              label="About this work"
              heading="Connected systems, not one-off pages"
              intro="Every project here is real work for a real business: a CRM setup or migration, a funnel or website, a Google or Meta campaign, or an AI agent that handles the first part of a conversation. Nothing is a mock-up or template demo."
              points={[
                {
                  title: "The pieces connect",
                  body: "The page a lead lands on, the form that captures them, the CRM that holds them and the follow-up that moves them to a booking are built as one system.",
                },
                {
                  title: "Why that matters",
                  body: "A lead is only as valuable as the system that catches it. A polished landing page that only sends an email is a more expensive way to lose an enquiry.",
                },
                {
                  title: "How to read a case study",
                  body: "Open any card to see the challenge, what was built and the outcome, in plain terms: what was connected, what was automated and what the team uses day to day.",
                },
                {
                  title: "Find work like yours",
                  body: "Use the filters to focus on CRM and automation, funnels and websites, or ads and lead generation. Look for where leads come from and where follow-up stalls.",
                },
              ]}
              nextTitle="Go deeper on one service"
              nextBody="Each service page explains how I approach that kind of project. When you're ready, book a call and we'll agree on a practical scope before any work starts."
              nextLinks={
                <>
                  <Link to="/services/$slug" params={{ slug: "crm-setup" }}>
                    CRM setup
                  </Link>
                  <Link to="/services/$slug" params={{ slug: "automation-ai" }}>
                    Automation & AI agents
                  </Link>
                  <Link to="/services/$slug" params={{ slug: "funnels-websites" }}>
                    Funnels & websites
                  </Link>
                  <Link to="/services/$slug" params={{ slug: "ads" }}>
                    Google & Meta ads
                  </Link>
                </>
              }
              cta={
                <Link to="/book" className="btn-yellow" style={{ width: "auto" }}>
                  Book a Strategy Call
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              }
            />

            <ContactFooter />
          </main>
        </div>
      </div>

      <style>{`
        .works-section {
          width: 100%;
          background: #ffffff;
          padding: 120px 24px 80px;
          box-sizing: border-box;
        }
        .works-inner {
          width: 100%;
          max-width: 1000px;
          margin-inline: auto;
          min-width: 0;
        }

        /* Heading, two lines, 4px gap, 64px/64px, weight 500, -3.2px, left-aligned */
        .works-heading {
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 64px;
          line-height: 64px;
          font-weight: 500;
          letter-spacing: -3.2px;
          color: #09090b;
          text-align: center;
          align-items: center;
        }
        .works-line { display: block; }

        /* Category filter strip */
        .works-cats {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-top: 48px;
        }
        .works-cat-item {
          display: flex;
          align-items: center;
          gap: 10px;
          height: 48px;
          min-width: 0;
          padding: 0 16px 0 8px;
          border: none;
          border-radius: 16px;
          background: transparent;
          cursor: pointer;
          font: inherit;
          transition: background-color 200ms ease;
        }
        .works-cat-item:hover { background: #fafafa; }
        .works-cat-item:focus-visible {
          outline: none;
          box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #27272a;
        }
        .works-cat-active, .works-cat-active:hover { background: #f4f4f5; }
        .works-cat-tile {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 12px;
          background: #fafafa;
          color: #09090b;
          flex-shrink: 0;
          transition: background-color 200ms ease;
        }
        .works-cat-active .works-cat-tile { background: #ffffff; }
        .works-cat-label {
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 16px;
          line-height: 20px;
          font-weight: 500;
          letter-spacing: -0.32px;
          color: #71717a;
          white-space: nowrap;
          transition: color 200ms ease;
        }
        .works-cat-item:hover .works-cat-label,
        .works-cat-active .works-cat-label { color: #09090b; }

        /* Gallery, two equal columns, 16px gap, square cards (shared ProjectCard) */
        .works-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
          margin-top: 48px;
        }

        /* Tablet */
        @media (max-width: 1199px) {
          .works-heading { font-size: 48px; line-height: 48px; }
        }

        /* Mobile */
        @media (max-width: 809px) {
          .works-section { padding: 120px 16px 48px; }
          .works-heading { font-size: 36px; line-height: 36px; letter-spacing: -1.8px; }
          .works-cats { margin-top: 32px; gap: 4px; }
          .works-cat-item { height: 44px; padding: 0 12px 0 6px; }
          .works-cat-label { font-size: 14px; }
          .works-grid { grid-template-columns: 1fr; margin-top: 32px; }
        }
      `}</style>
    </div>
  );
}
