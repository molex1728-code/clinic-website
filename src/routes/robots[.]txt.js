import { createFileRoute } from "@tanstack/react-router";

const BODY = [
  "User-agent: *",
  "Allow: /",
  "",
  "Sitemap: https://thoughtful-amba-care-link.base44.app/sitemap.xml",
  "",
].join("\n");

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async () =>
        new Response(BODY, {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        }),
    },
  },
});