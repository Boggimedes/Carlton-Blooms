import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Every route is prerendered; the SPA shell serves /blog/<post>, whose posts exist only at runtime.
// In dev, /api and /storage go to the live site, or to CARLTON_API (e.g. a local artisan serve).
const host = process.env["CARLTON_API_HOST"];
const proxy = {
  target: process.env["CARLTON_API"] ?? "https://carltonblooms.org",
  changeOrigin: !host,
  ...(host ? { headers: { host } } : {}),
};

export default defineConfig({
  nitro: false,
  tanstackStart: {
    prerender: { enabled: true, crawlLinks: true },
    pages: [{ path: "/blog" }],
    spa: { enabled: true, maskPath: "/blog/shell" },
  },
  vite: {
    server: { proxy: { "/api": proxy, "/storage": proxy } },
  },
});
