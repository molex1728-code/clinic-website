import { createFileRoute } from "@tanstack/react-router";

const BASE = "https://thoughtful-amba-care-link.base44.app";

const PAGES = [
  { path: "/", priority: "1.0" },
  { path: "/about", priority: "0.8" },
  { path: "/services", priority: "0.9" },
  { path: "/departments", priority: "0.7" },
  { path: "/doctors", priority: "0.8" },
  { path: "/vision", priority: "0.7" },
  { path: "/contact", priority: "0.9" },
  { path: "/privacy-policy", priority: "0.3" },
  { path: "/terms-of-use", priority: "0.3" },
  { path: "/accessibility", priority: "0.3" },
  { path: "/medical-disclaimer", priority: "0.3" },
];

const BODY = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PAGES.map(
  (page) => `  <url>
    <loc>${BASE}${page.path}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${BASE}${page.path}" />
    <xhtml:link rel="alternate" hreflang="am" href="${BASE}${page.path}" />
    <priority>${page.priority}</priority>
  </url>`
).join("\n")}
</urlset>
`;

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () =>
        new Response(BODY, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        }),
    },
  },
});