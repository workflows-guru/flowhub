export default function Robots() {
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

  const body = [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${baseUrl}/sitemap.xml`,
    "",
  ].join("\n")

  res.setHeader("Content-Type", "text/plain")
  res.write(body)
  res.end()

  return { props: {} }
}
