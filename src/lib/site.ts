/**
 * The one place the site's public address comes from. Metadata, canonical links, sitemap,
 * robots and JSON-LD all read it. Set NEXT_PUBLIC_SITE_URL to override (e.g. on previews).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_BASE_URL || "https://www.tasmuhammed.com").replace(/\/+$/, "");
