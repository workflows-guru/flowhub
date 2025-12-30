import type { NextApiRequest, NextApiResponse } from "next"
import { getAllCategories } from "@/utils/categories"
import { getToolsDetails } from "@/utils/toolsDetails"
import tools from "@/data/tools.json"

function xmlEscape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

export default function Sitemap() {
  return null
}

export async function getServerSideProps(context: any) {
  const req = context?.req as any
  const res = context?.res as any

  const host = req?.headers?.host as string | undefined
  const protoHeader = req?.headers?.["x-forwarded-proto"] as string | string[] | undefined
  const proto = Array.isArray(protoHeader) ? (protoHeader[0] || "https") : (protoHeader || "https")

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (host ? `${proto}://${host}` : "http://localhost:3000")

  const today = new Date().toISOString().split("T")[0]

  // Static core pages
  const staticUrls = [
    { loc: `${baseUrl}/`, priority: "1.0" },
    { loc: `${baseUrl}/categories`, priority: "0.8" },
    { loc: `${baseUrl}/compare`, priority: "0.8" },
    { loc: `${baseUrl}/submit`, priority: "0.4" },
  ]

  // Categories
  const categories = await getAllCategories()
  const categoryUrls = categories.map((c) => ({
    loc: `${baseUrl}/categories/${c.slug}`,
    priority: "0.6",
  }))

  // Tools (from detailed slugs)
  const toolsData = await getToolsDetails()
  const toolUrls = toolsData.map((t) => ({
    loc: `${baseUrl}/tool/${t.slug}`,
    priority: "0.7",
  }))

  // Compare pages - generate all possible tool combinations
  const toolSlugs = tools
    .filter(tool => tool.allow_compare !== false)
    .map(tool => tool.name.toLowerCase().replace(/\s+/g, '-'))
  const compareUrls: Array<{ loc: string; priority: string }> = []
  
  // Generate all unique combinations of tools for comparison
  for (let i = 0; i < toolSlugs.length; i++) {
    for (let j = i + 1; j < toolSlugs.length; j++) {
      compareUrls.push({
        loc: `${baseUrl}/compare/${toolSlugs[i]}-vs-${toolSlugs[j]}`,
        priority: "0.6"
      })
      compareUrls.push({
        loc: `${baseUrl}/compare/${toolSlugs[j]}-vs-${toolSlugs[i]}`,
        priority: "0.6"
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
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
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
