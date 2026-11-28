import { services, servicesIntro, servicesHeadingLines } from "@/lib/services-config";
import { ServiceCard } from "@/components/service-card";

/*
 * Services section (homepage Section 3).
 * Two-column desktop card grid. No prices, no per-card CTAs.
 * Complete dark hover effect lives in the shared `.svc-card` utility.
 */

export function Services() {
  return (
    <section
      id="services"
      className="w-full border-t border-[var(--color-divider)] bg-white px-4 sm:px-6"
      style={{ paddingTop: "clamp(64px, 9vw, 128px)", paddingBottom: "clamp(64px, 9vw, 128px)" }}
      aria-labelledby="services-heading"
    >
      <div
        className="mx-auto w-full"
        style={{
          maxWidth: "1000px",
        }}
      >
        {/* ── Header: heading + supporting paragraph centred ── */}
        <div className="flex flex-col items-center text-center gap-3 max-w-[640px] mx-auto animate-section-rise">
          <h2
            id="services-heading"
            className="svc-title text-center"
            style={{
              fontSize: "clamp(28px, 4vw, 48px)",
              lineHeight: "clamp(32px, 4.4vw, 52px)",
              fontWeight: 500,
              letterSpacing: "-2.4px",
              margin: 0,
            }}
          >
            {servicesHeadingLines[0]}
            <br />
            {servicesHeadingLines[1]}
          </h2>
          <p
            className="svc-desc font-normal text-center"
            style={{
              fontSize: "16px",
              lineHeight: "20px",
              letterSpacing: "-0.32px",
              margin: 0,
              maxWidth: "480px",
            }}
          >
            {servicesIntro}
          </p>
        </div>

        {/* 48px gap to card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2" style={{ marginTop: "48px", gap: "16px" }}>
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
