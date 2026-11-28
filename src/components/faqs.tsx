import { useEffect, useRef, useState } from "react";
import { RollingLink } from "@/components/rolling-button";
import { FaqAccordion } from "@/components/faq-accordion";

/*
 * FAQs section (Section 10).
 *
 * Contained layout (max-width 1000px), two equal grid columns (16px gap):
 *  - Left: "FAQ" label + introduction (max-width 305px), email invitation near
 *    the bottom (space-between on desktop).
 *  - Right: accordion filling its grid column (492px at full container width).
 *
 * Each accordion item is a horizontal flex row: inner text card (#FAFAFA,
 * radius 24px, padding 16px, inner shadow) holds BOTH the question and the
 * expandable answer; the 40px circular toggle sits separately on the right.
 * The plus icon rotates 45deg when open.
 *
 * Answers are short editable demo text — not real business commitments.
 */

type Faq = {
  id: string;
  question: string;
  answer: string;
};

const faqsConfig = {
  label: "FAQ",
  intro: "Questions before we build?",
  emailPrompt: "Still have a question? Send me an email",
  emailLabel: "Send Me Email",
  emailHref: "mailto:support@kdmgrowth.com",
  // FAQ CTA goes to /book (strategy call).
  ctaHref: "/book",
  items: [
    {
      id: "q1",
      question: "Can you improve an existing GoHighLevel account?",
      answer:
        "Yes. I can audit your current setup, identify gaps in pipelines, calendars, workflows and follow-up, then improve the parts that matter most.",
    },
    {
      id: "q2",
      question: "Do you build everything from scratch?",
      answer:
        "No. I can work with your current account, website and campaigns, or plan a new setup when that is the better fit.",
    },
    {
      id: "q3",
      question: "Will my team know how to use the system?",
      answer:
        "The handover includes clear guidance on the stages, tasks and automations your team will use.",
    },
    {
      id: "q5",
      question: "How much does a GoHighLevel setup cost?",
      answer:
        "Every project is priced on its scope and timeline. After a short strategy call I send a clear proposal covering what will be built, when, and the cost.",
    },
    {
      id: "q6",
      question: "How long does a typical project take?",
      answer:
        "It depends on scope. A focused fix or single funnel is quicker than a full CRM build with automations and AI agents. You get a realistic timeline before work starts.",
    },
    {
      id: "q7",
      question: "Do you work with small businesses outside the US?",
      answer:
        "Yes. Most clients are small businesses in the US, and I also work with clients in Canada, the UK, Europe, South America and other English-speaking markets.",
    },
    {
      id: "q4",
      question: "How do we start?",
      answer:
        "Book a strategy call and share your current tools, lead sources and main bottleneck. We will agree on a practical scope before implementation.",
    },
  ] as Faq[],
};

export function Faqs() {
  const sectionRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setReady(true);
    const node = sectionRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className={`faq-section w-full${ready ? " faq-ready" : ""}`}
      aria-labelledby="faq-heading"
    >
      <div className="faq-inner-wrapper">
        {/* ── Left column: label, heading, email invitation ── */}
        <div className="faq-left">
          <div className={`faq-intro-group faq-reveal${inView ? " is-visible" : ""}`}>
            <span className="section-label">{faqsConfig.label}</span>
            <h2 id="faq-heading" className="faq-intro">
              {faqsConfig.intro}
            </h2>
          </div>

          <div className={`faq-email-group faq-reveal${inView ? " is-visible" : ""}`}>
            <p className="faq-email-prompt">{faqsConfig.emailPrompt}</p>
            <RollingLink label={faqsConfig.emailLabel} href={faqsConfig.emailHref} />
          </div>
        </div>

        {/* ── Right column: accordion ── */}
        <FaqAccordion
          items={faqsConfig.items}
          idPrefix="home"
          defaultOpenIndex={1}
          className={`faq-reveal${inView ? " is-visible" : ""}`}
        />
      </div>

      {/* ── Component-scoped styles ── */}
      <style>{`
        /* Outer section: white, 80px 24px desktop/tablet; 48px 16px mobile */
        .faq-section {
          padding: 80px 24px;
          background: #ffffff;
          box-sizing: border-box;
        }

        /* Two-column layout: heading + email left, questions right */
        .faq-inner-wrapper {
          width: 100%;
          max-width: 1000px;
          margin-inline: auto;
          min-width: 0;
          box-sizing: border-box;
          display: grid;
          grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
          gap: 48px;
          align-items: start;
        }
        .faq-left {
          display: flex;
          flex-direction: column;
          gap: 32px;
          min-width: 0;
        }
        @media (min-width: 1024px) {
          .faq-left { position: sticky; top: 32px; }
        }

        .faq-intro-group {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
          text-align: left;
        }

        .faq-intro {
          margin: 0;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: clamp(30px, 3.4vw, 44px);
          line-height: 1.08;
          font-weight: 500;
          letter-spacing: -0.045em;
          color: #09090b;
          text-align: left;
          text-wrap: balance;
        }

        .faq-accordion {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 100%;
          min-width: 0;
        }

        /* Email invitation card */
        .faq-email-group {
          display: flex;
          flex-direction: column;
          gap: 16px;
          align-items: flex-start;
          text-align: left;
          padding: 20px;
          border-radius: 32px;
          background: #f4f4f5;
          max-width: 360px;
        }
        @media (max-width: 899px) {
          .faq-inner-wrapper { grid-template-columns: minmax(0, 1fr); gap: 32px; }
          .faq-left { display: contents; }
          .faq-intro-group { order: 1; }
          .faq-accordion { order: 2; }
          .faq-email-group { order: 3; max-width: none; }
        }
        .faq-email-prompt {
          margin: 0;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 14px;
          line-height: 20px;
          font-weight: 400;
          letter-spacing: -0.28px;
          color: #52525b;
        }


        /* ── Entrance reveal (content visible by default) ──
         * Hidden starting state applies ONLY when faq-ready is present. */
        .faq-ready .faq-reveal {
          opacity: 0;
          transform: translateY(12px);
          will-change: transform, opacity;
        }
        .faq-reveal.is-visible {
          animation: faq-fade-up 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .faq-accordion.faq-reveal.is-visible {
          animation-delay: 120ms;
        }
        .faq-email-group.faq-reveal.is-visible {
          animation-delay: 200ms;
        }
        @keyframes faq-fade-up {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .faq-ready .faq-reveal,
          .faq-reveal {
            opacity: 1;
            transform: none;
            animation: none;
          }
        }

        /* ── Tablet (810px–1199px) ── */
        @media (min-width: 810px) and (max-width: 1199px) {
          .faq-intro {
            font-size: 22px;
            line-height: 25.67px;
            letter-spacing: -0.66px;
          }
        }

        /* ── Mobile (<810px): centred, 48px between intro and accordion ── */
        @media (max-width: 809px) {
          .faq-section {
            padding: 48px 16px;
          }
          .faq-intro {
            font-size: 20px;
            line-height: 23.33px;
            letter-spacing: -0.6px;
          }
          .faq-email-group {
            margin-top: 32px;
          }
        }
      `}</style>
    </section>
  );
}
