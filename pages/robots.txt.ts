import { SITE_URL } from "@/lib/site"

export default function Robots() {
  return null
}

export async function getServerSideProps(context: any) {
  const res = context?.res as any

  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n")

  res.setHeader("Content-Type", "text/plain")
  res.write(body)
  res.end()

  return { props: {} }
}
