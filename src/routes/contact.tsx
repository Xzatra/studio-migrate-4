import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, CalendarDays, MapPin, ArrowUpRight } from "lucide-react";
import { ProfileSidebar } from "@/components/profile-sidebar";
import { MobileHeaderAndMenu } from "@/components/mobile-header-menu";
import { TopStatusBar } from "@/components/top-status-and-hero";
import { ContactFooter } from "@/components/contact-footer";
import { ContactForm, contactFormConfig } from "@/components/contact-form";

/*
 * /contact page: centred hero, then a two-column block with direct contact
 * details on the left and the shared contact form on the right. The footer
 * is rendered without its own form panel so the form only appears once.
 */

const PHONE = "+1 (817) 382-3272";

const details = [
  {
    icon: Mail,
    label: "Email",
    value: contactFormConfig.email,
    href: `mailto:${contactFormConfig.email}`,
  },
  { icon: Phone, label: "Phone", value: PHONE, href: `tel:${PHONE.replace(/[^+\d]/g, "")}` },
  { icon: CalendarDays, label: "Prefer a call?", value: "Book a strategy call", href: "/book" },
  { icon: MapPin, label: "Office", value: "651 N Broad St., Middletown, DE 19709, US" },
];

const socials = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/iamkhurams/" },
  { name: "Instagram", url: "https://www.instagram.com/iamkhurams/" },
  { name: "Facebook", url: "https://www.facebook.com/iamkhuramshahzad/" },
];

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Khuram Shahzad" },
      {
        name: "description",
        content:
          "Get in touch with Khuram Shahzad about GoHighLevel CRM setup, sales funnels, and AI automation.",
      },
      { property: "og:title", content: "Contact | Khuram Shahzad" },
      {
        property: "og:description",
        content:
          "Get in touch with Khuram Shahzad about GoHighLevel CRM setup, sales funnels, and AI automation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://khuramshahzad.com/contact" },
    ],
    links: [{ rel: "canonical", href: "https://khuramshahzad.com/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="relative min-h-screen w-full selection:bg-neutral-900 selection:text-white">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none bg-dotted-texture" />

      <div className="relative z-10 mx-auto bg-white border-x border-[#E4E4E7] flex flex-col min-h-screen w-[calc(100%-144px)] max-lg:w-[calc(100%-32px)] max-sm:w-[calc(100%-16px)]">
        <MobileHeaderAndMenu />

        <div className="flex-1 flex flex-col lg:flex-row relative w-full">
          <aside
            className="hidden lg:block w-[304px] shrink-0 p-4 relative bg-white self-stretch"
            aria-label="Desktop Profile Sidebar Container"
          >
            <div className="sticky top-4 h-[calc(100dvh-32px)] w-full z-20">
              <ProfileSidebar />
            </div>
          </aside>

          <main className="flex-1 min-w-0 flex flex-col border-t border-[#E4E4E7] lg:border-t-0 lg:border-l lg:border-[#E4E4E7]">
            <TopStatusBar />

            <section className="ct-section" aria-labelledby="contact-page-heading">
              <div className="ct-wrap">
                <span className="ct-pill">Contact</span>
                <h1 id="contact-page-heading" className="ct-h1">
                  Let’s talk about your CRM, automation or ads
                </h1>
                <p className="ct-sub">
                  Share a few details about your business and what you want to fix. I’ll reply with
                  a clear next step, usually within one business day.
                </p>

                <div className="ct-grid">
                  <div className="ct-info">
                    <ul className="ct-list">
                      {details.map(({ icon: Icon, label, value, href }) => {
                        const inner = (
                          <>
                            <span className="ct-icon" aria-hidden="true">
                              <Icon />
                            </span>
                            <span className="ct-text">
                              <span className="ct-label">{label}</span>
                              <span className="ct-value">{value}</span>
                            </span>
                            {href && <ArrowUpRight className="ct-arrow" aria-hidden="true" />}
                          </>
                        );
                        return (
                          <li key={label}>
                            {href ? (
                              <a href={href} className="ct-item ct-item-link">
                                {inner}
                              </a>
                            ) : (
                              <div className="ct-item">{inner}</div>
                            )}
                          </li>
                        );
                      })}
                    </ul>

                    <div className="ct-socials">
                      <span className="ct-label">Follow</span>
                      <div className="ct-social-row">
                        {socials.map((s) => (
                          <a
                            key={s.name}
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ct-social"
                          >
                            {s.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="ct-form">
                    <ContactForm showHeading={false} />
                  </div>
                </div>
              </div>
            </section>

            <ContactFooter hideCta />
          </main>
        </div>
      </div>

      <style>{`
        .ct-section { width: 100%; padding: 80px 24px 0; box-sizing: border-box; }
        .ct-wrap { max-width: 1000px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; }
        .ct-pill {
          display: inline-flex; align-items: center; height: 36px; padding: 8px 14px; border-radius: 50px;
          background: linear-gradient(198deg,#27272A 0%,#141414 100%); color: #fff;
          font: 500 14px/20px Satoshi, sans-serif; letter-spacing: -0.28px;
        }
        .ct-h1 {
          margin: 12px 0 0; max-width: 720px; text-align: center; color: #09090b;
          font: 500 clamp(32px, 5vw, 48px)/1.08 Satoshi, sans-serif; letter-spacing: -0.05em;
          text-wrap: balance;
        }
        .ct-sub {
          margin: 24px 0 0; max-width: 560px; text-align: center; color: #52525b;
          font: 400 16px/24px Satoshi, sans-serif; letter-spacing: -0.32px; text-wrap: pretty;
        }
        .ct-grid {
          width: 100%; margin-top: 56px; display: grid; gap: 24px;
          grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); align-items: start;
        }
        .ct-info {
          background: #f4f4f5; border-radius: 40px; padding: 12px;
          display: flex; flex-direction: column; gap: 12px;
        }
        .ct-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
        .ct-item {
          display: flex; align-items: center; gap: 14px; padding: 16px; border-radius: 28px;
          background: #fff; text-decoration: none; color: inherit;
          box-shadow: 0 6px 16px rgba(0,0,0,0.06);
          transition: transform 250ms ease, box-shadow 250ms ease;
        }
        .ct-item-link:hover { transform: translateY(-2px); box-shadow: 0 12px 24px rgba(0,0,0,0.1); }
        .ct-icon {
          flex-shrink: 0; width: 44px; height: 44px; border-radius: 14px; display: flex;
          align-items: center; justify-content: center; color: #fff; background-color: #27272a;
          background-image: radial-gradient(75% 50% at 27.7% 7.9%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%);
        }
        .ct-icon svg { width: 18px; height: 18px; stroke-width: 1.6; }
        .ct-text { display: flex; flex-direction: column; min-width: 0; flex: 1; }
        .ct-label { font: 400 13px/18px Satoshi, sans-serif; color: #71717a; letter-spacing: -0.26px; }
        .ct-value {
          font: 500 15px/20px Satoshi, sans-serif; color: #09090b; letter-spacing: -0.3px;
          overflow-wrap: anywhere;
        }
        .ct-arrow { width: 16px; height: 16px; color: #71717a; flex-shrink: 0; transition: transform 250ms ease, color 250ms ease; }
        .ct-item-link:hover .ct-arrow { transform: translate(2px,-2px); color: #09090b; }
        .ct-socials { padding: 8px 16px 12px; display: flex; flex-direction: column; gap: 10px; }
        .ct-social-row { display: flex; flex-wrap: wrap; gap: 8px; }
        .ct-social {
          padding: 6px 14px; border-radius: 999px; background: #fff; border: 1px solid #e4e4e7;
          font: 500 13px/20px Satoshi, sans-serif; color: #09090b; text-decoration: none;
          transition: border-color 200ms ease;
        }
        .ct-social:hover { border-color: #27272a; }
        .ct-form .cf-form-panel { border-radius: 40px; padding: 32px; box-shadow: 0 10px 40px rgba(0,0,0,0.1); }
        .ct-form .cf-form-content { max-width: none; }

        @media (max-width: 1199px) {
          .ct-grid { grid-template-columns: minmax(0, 1fr); }
          .ct-form { order: -1; }
        }
        @media (max-width: 809px) {
          .ct-section { padding-top: 56px; }
          .ct-grid { margin-top: 40px; }
          .ct-info, .ct-form .cf-form-panel { border-radius: 32px; }
          .ct-form .cf-form-panel { padding: 24px 16px; }
        }
      `}</style>
    </div>
  );
}
