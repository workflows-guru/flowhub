import { getAllCategories } from "@/utils/categories"
import { getToolsDetails } from "@/utils/toolsDetails"
import tools from "@/data/tools.json"
import { SITE_URL, DATA_LAST_UPDATED, toolSlug } from "@/lib/site"

function xmlEscape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

export default function Sitemap() {
  return null
}

export async function getServerSideProps(context: any) {
  const res = context?.res as any

  // Static core pages (/submit is noindex, so it is left out)
  const staticUrls = [
    { loc: `${SITE_URL}/`, priority: "1.0" },
    { loc: `${SITE_URL}/categories`, priority: "0.8" },
    { loc: `${SITE_URL}/compare`, priority: "0.8" },
    { loc: `${SITE_URL}/mission`, priority: "0.3" },
    { loc: `${SITE_URL}/privacy`, priority: "0.2" },
  ]

  // Categories (empty categories are noindex, so they are left out)
  const categories = await getAllCategories()
  const categoryUrls = categories
    .filter((c) => c.count > 0)
    .map((c) => ({
      loc: `${SITE_URL}/categories/${c.slug}`,
      priority: "0.6",
    }))

  // Tools (from detailed slugs)
  const toolsData = await getToolsDetails()
  const toolUrls = toolsData.map((t) => ({
    loc: `${SITE_URL}/tool/${t.slug}`,
    priority: "0.7",
  }))

  // Compare pages: one canonical URL per pair, slugs in alphabetical order
  const toolSlugs = tools
    .filter((tool) => tool.allow_compare !== false)
    .map((tool) => toolSlug(tool.name))
    .sort()
  const compareUrls: Array<{ loc: string; priority: string }> = []
  for (let i = 0; i < toolSlugs.length; i++) {
    for (let j = i + 1; j < toolSlugs.length; j++) {
      compareUrls.push({
        loc: `${SITE_URL}/compare/${toolSlugs[i]}-vs-${toolSlugs[j]}`,
        priority: "0.6",
      })
    }
  }

  const all = [...staticUrls, ...categoryUrls, ...toolUrls, ...compareUrls]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all
  .map(
    (u) => `  <url>
    <loc>${xmlEscape(u.loc)}</loc>
    <lastmod>${DATA_LAST_UPDATED}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`

  res.setHeader("Content-Type", "application/xml")
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400")
  res.write(xml)
  res.end()

  return { props: {} }
}
