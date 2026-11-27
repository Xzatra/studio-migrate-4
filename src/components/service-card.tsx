import { Link } from "@tanstack/react-router";
import { ServiceIcon, DeliverablePill, type Service } from "@/lib/services-config";

/* Shared homepage-style service card (icon, title, description, pills). */
export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  return (
    <Link
      to="/services/$slug"
      params={{ slug: service.slug }}
      className="svc-card flex flex-col animate-section-rise no-underline"
      style={{ "--rise-delay": `${index * 60}ms` } as React.CSSProperties}
    >
      <div
        className="svc-icon-circle flex items-center justify-center shrink-0"
        style={{ width: "48px", height: "48px", borderRadius: "100px" }}
      >
        <ServiceIcon name={service.icon} />
      </div>

      <div className="flex flex-col" style={{ marginTop: "40px", gap: "8px" }}>
        <h3
          className="svc-title"
          style={{
            fontSize: "clamp(22px, 2.6vw, 32px)",
            lineHeight: "clamp(26px, 3vw, 36px)",
            fontWeight: 500,
            letterSpacing: "-0.64px",
            margin: 0,
          }}
        >
          {service.name}
        </h3>
        <p
          className="svc-desc font-normal"
          style={{ fontSize: "16px", lineHeight: "20px", letterSpacing: "-0.32px", margin: 0 }}
        >
          {service.description}
        </p>
      </div>

      <div className="flex flex-wrap" style={{ marginTop: "24px", gap: "8px" }}>
        {service.deliverables.map((d) => (
          <DeliverablePill key={d} label={d} />
        ))}
      </div>
    </Link>
  );
}
