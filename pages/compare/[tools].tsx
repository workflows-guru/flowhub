import { useState } from "react"
import type { GetStaticPaths, GetStaticProps } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, ChevronRight, Minus, X } from "lucide-react"
import AppHeader from "@/components/app-header"
import SiteFooter from "@/components/site-footer"
import Seo from "@/components/seo"
import { absoluteUrl, toolSlug } from "@/lib/site"
import { getToolData, ToolDetails } from "@/utils/getToolData"
import tools from "@/data/tools.json"
import comparisonData from "@/data/comparison.json"

interface ComparisonFeature {
  id: string
  functionality: string
  whyNeeded: string
  mandatory: string
  tools: Record<string, string>
}

type Status = "yes" | "partial" | "no"

const STATUS_STYLES: Record<Status, { label: string; className: string; icon: typeof Check }> = {
  yes: { label: "Yes", className: "bg-emerald-50 text-emerald-700 ring-emerald-600/20", icon: Check },
  partial: { label: "Partial", className: "bg-amber-50 text-amber-700 ring-amber-600/20", icon: Minus },
  no: { label: "No", className: "bg-gray-50 text-gray-500 ring-gray-500/20", icon: X },
}

// comparison.json stores importance as "✅ Yes", "⚠️ Recommended", "⚠️ Depends", "❌ Optional"
const IMPORTANCE_STYLES: Record<string, { label: string; className: string }> = {
  yes: { label: "Mandatory", className: "bg-orange-50 text-orange-700 ring-orange-600/20" },
  recommended: { label: "Recommended", className: "bg-sky-50 text-sky-700 ring-sky-600/20" },
  depends: { label: "Depends", className: "bg-gray-50 text-gray-600 ring-gray-500/20" },
  optional: { label: "Optional", className: "bg-white text-gray-500 ring-gray-300" },
}

function importanceOf(feature: ComparisonFeature) {
  const key = feature.mandatory.replace(/[^a-zA-Z]/g, "").toLowerCase()
  return IMPORTANCE_STYLES[key] ?? IMPORTANCE_STYLES.optional
}

function statusOf(feature: ComparisonFeature, slug: string): Status {
  const value = feature.tools[slug]
  return value === "yes" || value === "partial" ? value : "no"
}

function StatusPill({ status }: { status: Status }) {
  const style = STATUS_STYLES[status]
  const Icon = style.icon
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${style.className}`}>
      <Icon className="h-3.5 w-3.5" />
      {style.label}
    </span>
  )
}

const comparableTools = tools
  .filter((tool) => tool.allow_compare !== false)
  .map((tool) => ({
    id: tool.id,
    name: tool.name,
    slug: toolSlug(tool.name),
  }))

// One canonical URL per pair: slugs in alphabetical order.
function canonicalPair(a: string, b: string) {
  return [a, b].sort().join("-vs-")
}

function parseToolsFromUrl(toolsParam: string): [string, string] | null {
  const parts = toolsParam.toLowerCase().split("-vs-")
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null
  return [parts[0], parts[1]]
}

type ToolSummary = { name: string; description: string; logo: string | null }

interface ComparePageProps {
  tool1: string
  tool2: string
  tool1Details: ToolSummary
  tool2Details: ToolSummary
}

export default function ComparePage({ tool1, tool2, tool1Details, tool2Details }: ComparePageProps) {
  const [onlyDifferences, setOnlyDifferences] = useState(false)

  const features = comparisonData.features as ComparisonFeature[]
  const mandatory = features.filter((f) => importanceOf(f).label === "Mandatory")
  const summary = [
    { slug: tool1, details: tool1Details },
    { slug: tool2, details: tool2Details },
  ].map(({ slug, details }) => ({
    slug,
    details,
    supported: features.filter((f) => statusOf(f, slug) === "yes").length,
    partial: features.filter((f) => statusOf(f, slug) === "partial").length,
    mandatoryMet: mandatory.filter((f) => statusOf(f, slug) === "yes").length,
  }))
  const differences = features.filter((f) => statusOf(f, tool1) !== statusOf(f, tool2))
  const rows = onlyDifferences ? differences : features

  const relatedComparisons = comparableTools
    .filter((t) => t.slug !== tool1 && t.slug !== tool2)
    .flatMap((t) => [
      { slug: canonicalPair(tool1, t.slug), label: `${tool1Details.name} vs ${t.name}` },
      { slug: canonicalPair(tool2, t.slug), label: `${tool2Details.name} vs ${t.name}` },
    ])

  const pairName = `${tool1Details.name} vs ${tool2Details.name}`
  const path = `/compare/${canonicalPair(tool1, tool2)}`
  const description = `${pairName}: compare ${features.length} workflow orchestration features side by side, from scheduling and retries to observability.`

  return (
    <>
      <Seo
        title={pairName.length > 38 ? `${pairName} | FlowHub` : `${pairName} Comparison | FlowHub`}
        description={description}
        path={path}
        type="article"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Compare", item: absoluteUrl("/compare") },
            { "@type": "ListItem", position: 3, name: pairName, item: absoluteUrl(path) },
          ],
        }}
      />

      <div className="min-h-screen bg-gradient-pattern">
        <AppHeader />

        <main className="container relative z-10 pt-8 pb-4 md:pt-10">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm">
            <Link href="/" className="text-gray-500 transition-colors hover:text-orange-600">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
            <Link href="/compare" className="text-gray-500 transition-colors hover:text-orange-600">
              Compare
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
            <span className="font-medium text-gray-900">{pairName}</span>
          </nav>

          {/* Hero */}
          <section className="mb-10 rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-8 md:p-10">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 flex items-center justify-center gap-4">
                {[tool1Details, tool2Details].map((details, index) => (
                  <div key={details.name} className="flex items-center gap-4">
                    {index === 1 && (
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-xs font-bold uppercase text-white shadow-sm">
                        vs
                      </span>
                    )}
                    <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-sm">
                      <Image
                        src={details.logo || "/placeholder.svg"}
                        alt={`${details.name} logo`}
                        width={52}
                        height={52}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <h1 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">{pairName}</h1>
              <p className="text-base leading-7 text-gray-600 md:text-lg">
                A side-by-side comparison of {tool1Details.name} and {tool2Details.name} across {features.length} workflow
                orchestration capabilities. {tool1Details.name} fully supports {summary[0].supported} of them and{" "}
                {tool2Details.name} fully supports {summary[1].supported}
                {mandatory.length > 0 &&
                  `; of the ${mandatory.length} mandatory features, ${tool1Details.name} covers ${summary[0].mandatoryMet} and ${tool2Details.name} covers ${summary[1].mandatoryMet}`}
                .
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {summary.map(({ slug, details, supported, partial, mandatoryMet }) => (
                <div key={slug} className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5">
                  <h2 className="text-lg font-semibold text-gray-900">{details.name}</h2>
                  <p className="mt-1 mb-4 line-clamp-2 text-sm leading-6 text-gray-600">{details.description}</p>
                  <div className="mb-2 flex items-baseline justify-between text-sm">
                    <span className="text-gray-600">Features fully supported</span>
                    <span className="font-semibold text-gray-900">
                      {supported} / {features.length}
                    </span>
                  </div>
                  <div className="flex h-2 overflow-hidden rounded-full bg-gray-200">
                    <div className="bg-emerald-500" style={{ width: `${(supported / features.length) * 100}%` }} />
                    <div className="bg-amber-400" style={{ width: `${(partial / features.length) * 100}%` }} />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-gray-600">
                      Mandatory features:{" "}
                      <span className="font-semibold text-gray-900">
                        {mandatoryMet} / {mandatory.length}
                      </span>
                    </span>
                    <Link href={`/tool/${slug}`} className="inline-flex items-center gap-1 font-medium text-orange-600 hover:text-orange-700">
                      View profile <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Feature table */}
          <section className="mb-12">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Feature comparison</h2>
                <p className="mt-1 text-gray-600">
                  {differences.length} of {features.length} capabilities differ between {tool1Details.name} and {tool2Details.name}.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={onlyDifferences}
                    onChange={(e) => setOnlyDifferences(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 accent-orange-500"
                  />
                  Show only differences
                </label>
                <Link
                  href="/compare"
                  className="inline-flex h-9 items-center rounded-full border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 transition-colors hover:border-orange-300 hover:text-orange-700"
                >
                  Change tools
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="border-b border-gray-200 bg-gray-50/80">
                    <tr>
                      <th scope="col" className="px-3 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500 sm:px-5">
                        Capability
                      </th>
                      <th scope="col" className="hidden px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500 md:table-cell">
                        Importance<span className="ml-0.5 text-orange-500">*</span>
                      </th>
                      {[tool1Details, tool2Details].map((details) => (
                        <th key={details.name} scope="col" className="px-2 py-3.5 text-center sm:w-44 sm:px-5">
                          <span className="inline-flex flex-col items-center gap-1 text-xs font-semibold text-gray-900 sm:flex-row sm:gap-2 sm:text-sm">
                            <Image src={details.logo || "/placeholder.svg"} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                            {details.name}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {rows.map((feature) => {
                      const importance = importanceOf(feature)
                      const differs = statusOf(feature, tool1) !== statusOf(feature, tool2)
                      return (
                        <tr key={feature.id} className={`transition-colors hover:bg-gray-50/80 ${differs ? "bg-orange-50/30" : ""}`}>
                          <td className="px-3 py-4 sm:px-5">
                            <div className="text-sm font-medium text-gray-900">{feature.functionality}</div>
                            <div className="mt-0.5 text-sm text-gray-500">{feature.whyNeeded}</div>
                            <span className={`mt-2 inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset md:hidden ${importance.className}`}>
                              {importance.label}
                            </span>
                          </td>
                          <td className="hidden px-5 py-4 md:table-cell">
                            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${importance.className}`}>
                              {importance.label}
                            </span>
                          </td>
                          <td className="px-2 py-4 text-center sm:px-5">
                            <StatusPill status={statusOf(feature, tool1)} />
                          </td>
                          <td className="px-2 py-4 text-center sm:px-5">
                            <StatusPill status={statusOf(feature, tool2)} />
                          </td>
                        </tr>
                      )
                    })}
                    {rows.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-5 py-10 text-center text-sm text-gray-500">
                          {tool1Details.name} and {tool2Details.name} match on every capability.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-sm text-gray-500">
              <p>
                <span className="font-semibold text-orange-500">*</span> To be considered a complete workflow orchestration
                tool, a tool must implement the features marked as mandatory according to our assessment.
              </p>
              <p>
                Spotted an inaccuracy?{" "}
                <a href="mailto:contact@workflows.guru" className="font-medium text-gray-700 underline underline-offset-2 hover:text-orange-600">
                  contact@workflows.guru
                </a>
              </p>
            </div>
          </section>

          {/* Related */}
          <section className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm">
              <h2 className="mb-2 text-lg font-semibold text-gray-900">Learn more</h2>
              <p className="mb-4 text-sm leading-6 text-gray-600">
                Read the full profiles, including pros and cons, installation and alternatives.
              </p>
              <div className="space-y-2">
                {[
                  { slug: tool1, details: tool1Details },
                  { slug: tool2, details: tool2Details },
                ].map(({ slug, details }) => (
                  <Link
                    key={slug}
                    href={`/tool/${slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-gray-100 px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:border-orange-200 hover:text-orange-700"
                  >
                    <Image src={details.logo || "/placeholder.svg"} alt="" width={24} height={24} className="h-6 w-6 object-contain" />
                    {details.name}
                    <ChevronRight className="ml-auto h-4 w-4 text-gray-300 group-hover:text-orange-500" />
                  </Link>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Related comparisons</h2>
              <ul className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2 xl:grid-cols-3">
                {relatedComparisons.map((c) => (
                  <li key={c.slug} className="truncate">
                    <Link href={`/compare/${c.slug}`} className="text-gray-600 transition-colors hover:text-orange-600">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths: Array<{ params: { tools: string } }> = []
  for (let i = 0; i < comparableTools.length; i++) {
    for (let j = i + 1; j < comparableTools.length; j++) {
      paths.push({ params: { tools: canonicalPair(comparableTools[i].slug, comparableTools[j].slug) } })
    }
  }
  // Non-canonical orderings (b-vs-a) are resolved on demand and redirected.
  return { paths, fallback: "blocking" }
}

export const getStaticProps: GetStaticProps<ComparePageProps> = async ({ params }) => {
  const parsed = parseToolsFromUrl(String(params?.tools ?? ""))
  if (!parsed) return { notFound: true }

  const [a, b] = parsed
  const valid = new Set(comparableTools.map((t) => t.slug))
  const allTools = getToolData() as Record<string, ToolDetails>
  if (a === b || !valid.has(a) || !valid.has(b) || !allTools[a] || !allTools[b]) return { notFound: true }

  const canonical = canonicalPair(a, b)
  if (canonical !== String(params?.tools)) {
    return { redirect: { destination: `/compare/${canonical}`, permanent: true } }
  }

  const [tool1, tool2] = canonical.split("-vs-")
  const summarize = (t: ToolDetails): ToolSummary => ({ name: t.name, description: t.description, logo: t.logo ?? null })
  return { props: { tool1, tool2, tool1Details: summarize(allTools[tool1]), tool2Details: summarize(allTools[tool2]) } }
}
