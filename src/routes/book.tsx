import { createFileRoute, Link } from "@tanstack/react-router";
import { ProfileSidebar } from "@/components/profile-sidebar";
import { MobileHeaderAndMenu } from "@/components/mobile-header-menu";
import { TopStatusBar } from "@/components/top-status-and-hero";
import { ContactFooter } from "@/components/contact-footer";
import { ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/lib/portfolio-config";
import { BookingCalendar } from "@/components/booking-calendar";

/*
 * /book — "Book a Strategy Call" page.
 *
 * Reuses the shared shell (sticky LEFT sidebar, gutters, dotted texture,
 * responsive black header, top status bar) and the shared footer once.
 *
 * The calendar embed is NOT connected yet. A single, clearly-marked
 * integration point (`#ghl-calendar-embed`) is provided where the exact
 * calendar embed code can be pasted later. Until then, a visible fallback
 * button links to the existing live booking calendar so visitors can
 * actually book. No availability or working calendar is fabricated.
 */

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book a Strategy Call — Khuram Shahzad" },
      {
        name: "description",
        content:
          "Book a strategy call with Khuram Shahzad to talk through your GoHighLevel setup, lead follow-up, funnels, and AI automation.",
      },
      { property: "og:title", content: "Book a Strategy Call — Khuram Shahzad" },
      {
        property: "og:description",
        content:
          "Book a strategy call with Khuram Shahzad to talk through your GoHighLevel setup, lead follow-up, funnels, and AI automation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://khuramshahzad.com/book" },
    ],
    links: [{ rel: "canonical", href: "https://khuramshahzad.com/book" }],
  }),
  component: BookPage,
});

function BookPage() {
  const { person } = portfolioConfig;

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

            {/* ── Booking section ── */}
            <section
              className="w-full px-6 py-16 sm:px-6 lg:px-6 lg:py-20"
              aria-labelledby="book-heading"
            >
              <div className="mx-auto w-full" style={{ maxWidth: "1000px" }}>
                {/* Label */}
                <span
                  className="flex w-fit mx-auto items-center text-white"
                  style={{
                    height: "36px",
                    padding: "8px 14px",
                    borderRadius: "50px",
                    background: "linear-gradient(198deg,#27272A 0%,#141414 100%)",
                    fontFamily: "Satoshi, sans-serif",
                    fontSize: "14px",
                    lineHeight: "20px",
                    fontWeight: 500,
                    letterSpacing: "-0.28px",
                  }}
                >
                  Booking
                </span>

                {/* Heading */}
                <h1
                  id="book-heading"
                  className="mt-3 mb-0 mx-auto text-center"
                  style={{
                    fontFamily: "Satoshi, sans-serif",
                    fontSize: "clamp(32px, 5vw, 48px)",
                    lineHeight: "clamp(34.67px, 5vw, 52px)",
                    fontWeight: 500,
                    letterSpacing: "clamp(-1.6px, -0.24vw, -2.4px)",
                    color: "#09090B",
                    maxWidth: "624px",
                  }}
                >
                  Book a Strategy Call
                </h1>

                {/* Supporting copy */}
                <p
                  className="mt-6 mb-0 mx-auto text-center"
                  style={{
                    fontFamily: "Satoshi, sans-serif",
                    fontSize: "16px",
                    lineHeight: "24px",
                    fontWeight: 400,
                    letterSpacing: "-0.32px",
                    color: "#52525B",
                    maxWidth: "624px",
                  }}
                >
                  Tell me about your business, current setup, and where follow-up or automation is
                  slowing you down. We’ll use the call to identify a practical next step.
                </p>

                {/* Calendar embed card */}
                <div
                  className="mt-12 flex flex-col"
                  style={{
                    background: "#F4F4F5",
                    borderRadius: "56px",
                    padding: "32px",
                  }}
                >
                  {/* "Choose a time" heading */}
                  <h2
                    className="mb-0"
                    style={{
                      fontFamily: "Satoshi, sans-serif",
                      fontSize: "24px",
                      lineHeight: "28px",
                      fontWeight: 500,
                      letterSpacing: "-0.72px",
                      color: "#09090B",
                    }}
                  >
                    Choose a time
                  </h2>

                  {/* Live booking calendar (Discovery Call) */}
                  <div className="mt-6 w-full">
                    <BookingCalendar />
                  </div>
                  <p className="mt-4 mb-0 px-2 text-[13px] leading-5 text-text-secondary">
                    Having trouble?{" "}
                    <a
                      href={person.externalBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline text-text-primary hover:opacity-70"
                    >
                      Open the booking page in a new tab
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </p>
                </div>

                {/* Prefer to email? */}
                <p
                  className="mt-8 mb-0"
                  style={{
                    fontFamily: "Satoshi, sans-serif",
                    fontSize: "14px",
                    lineHeight: "20px",
                    fontWeight: 400,
                    letterSpacing: "-0.28px",
                    color: "#71717A",
                  }}
                >
                  Prefer to write first?{" "}
                  <Link
                    to="/contact"
                    className="underline text-[#09090B] hover:opacity-70 transition-opacity"
                  >
                    Send a message
                  </Link>
                  .
                </p>
              </div>
            </section>

            {/* Shared footer (single instance) */}
            <ContactFooter />
          </main>
        </div>
      </div>
    </div>
  );
}
