// Canonical origin for absolute URLs (canonical tags, sitemap, Open Graph).
// The apex domain redirects to www, so www is the canonical host.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.workfloworchestration.tools")
  .replace(/^https?:\/\/w+\./, "https://www.")
  .replace(/\/+$/, "")

export const SITE_NAME = "FlowHub"

// Date the tool data (data/*.json) was last refreshed, as YYYY-MM-DD.
// Used for <lastmod> in the sitemap and the "Updated" label on the home page.
export const DATA_LAST_UPDATED = "2026-10-10"

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`
}

export function toolSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
}

export function compareSlug(a: string, b: string) {
  return `${a}-vs-${b}`
}
