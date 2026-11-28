import { createFileRoute } from "@tanstack/react-router";
import { blogArticles } from "@/lib/blog-config";
import { serviceDetails } from "@/lib/service-details";
import { worksProjects } from "@/lib/works-config";

const ORIGIN = "https://khuramshahzad.com";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const paths = [
          "/",
          "/about",
          "/services",
          ...serviceDetails.map((s) => `/services/${s.slug}`),
          "/works",
          ...worksProjects.map((w) => `/works/${w.slug}`),
          "/blog",
          ...blogArticles.map((a) => `/blog/${a.slug}`),
          "/academy",
          "/book",
          "/contact",
          "/privacy-policy",
          "/terms-of-service",
        ];
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${ORIGIN}${p}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(body, {
          headers: { "Content-Type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});
