import type { GetStaticPaths, GetStaticProps } from "next"
import Link from "next/link"
import { useRouter } from "next/router"
import { ArrowLeft, GitCompare, Check, X, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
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



function getStatusIcon(status: string) {
  switch (status) {
    case "yes":
      return <Check className="h-4 w-4 text-green-600" />
    case "partial":
      return <AlertTriangle className="h-4 w-4 text-yellow-600" />
    case "no":
      return <X className="h-4 w-4 text-red-600" />
    case "depends":
      return <Badge variant="outline" className="text-xs">Depends</Badge>
    case "optional":
      return <Badge variant="outline" className="text-xs">Optional</Badge>
    case "recommended":
      return <Badge variant="outline" className="text-xs">Recommended</Badge>
    default:
      return <span className="text-xs">-</span>
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case "yes":
      return "text-green-600 bg-green-50"
    case "partial":
      return "text-yellow-600 bg-yellow-50"
    case "no":
      return "text-red-600 bg-red-50"
    case "depends":
      return "text-blue-600 bg-blue-50"
    case "optional":
      return "text-gray-600 bg-gray-50"
    case "recommended":
      return "text-purple-600 bg-purple-50"
    default:
      return "text-gray-500 bg-gray-50"
  }
}

const STATUS_LABELS: Record<string, string> = {
  yes: "Yes",
  partial: "Partial",
  no: "No",
  depends: "Depends",
  optional: "Optional",
  recommended: "Recommended",
}

const comparableTools = tools
  .filter(tool => tool.allow_compare !== false)
  .map(tool => ({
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

interface ComparePageProps {
  tool1: string
  tool2: string
  tool1Details: ToolDetails
  tool2Details: ToolDetails
}

export default function ComparePage({ tool1: initialTool1, tool2: initialTool2, tool1Details, tool2Details }: ComparePageProps) {
  const router = useRouter()
  const tool1 = initialTool1
  const tool2 = initialTool2

  const getToolComparisonStatus = (feature: ComparisonFeature, toolSlug: string): "yes" | "partial" | "no" | "depends" | "optional" | "recommended" => {
    const status = feature.tools[toolSlug] || "no"
    return status as "yes" | "partial" | "no" | "depends" | "optional" | "recommended"
  }

  const features = comparisonData.features as ComparisonFeature[]
  const supported = (slug: string) => features.filter(f => getToolComparisonStatus(f, slug) === "yes").length
  const mandatory = features.filter(f => f.mandatory?.toLowerCase().includes("yes"))
  const mandatoryMet = (slug: string) => mandatory.filter(f => getToolComparisonStatus(f, slug) === "yes").length

  const relatedComparisons = comparableTools
    .filter(t => t.slug !== tool1 && t.slug !== tool2)
    .flatMap(t => [
      { slug: canonicalPair(tool1, t.slug), label: `${tool1Details.name} vs ${t.name}` },
      { slug: canonicalPair(tool2, t.slug), label: `${tool2Details.name} vs ${t.name}` },
    ])

  const pairName = `${tool1Details.name} vs ${tool2Details.name}`
  const path = `/compare/${canonicalPair(tool1, tool2)}`
  const description = `${pairName}: compare ${features.length} workflow orchestration features side by side, from scheduling and retries to observability.`

  return (
    <>
      <Seo
        title={`${pairName} Comparison | FlowHub`}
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

      <div className="min-h-screen bg-gray-50">
        <AppHeader />
        
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full">
                  <GitCompare className="h-8 w-8 text-white" />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {pairName}
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                A side-by-side comparison of {tool1Details.name} and {tool2Details.name} across {features.length} workflow
                orchestration capabilities. {tool1Details.name} fully supports {supported(tool1)} of them and{" "}
                {tool2Details.name} fully supports {supported(tool2)}
                {mandatory.length > 0 &&
                  `; of the ${mandatory.length} mandatory features, ${tool1Details.name} covers ${mandatoryMet(tool1)} and ${tool2Details.name} covers ${mandatoryMet(tool2)}`}
                .
              </p>
            </div>
          </div>

          {(
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl">
                        {tool1Details.name} vs {tool2Details.name}
                      </CardTitle>
                      <CardDescription className="mt-3">
                        <div className="space-y-3 rounded-lg border border-blue-100 bg-blue-50/60 p-4 text-sm text-blue-900 shadow-sm">
                          <div>
                            <Link
                              href={`/tool/${tool1}`}
                              className="font-semibold text-blue-700 hover:text-blue-900"
                            >
                              {tool1Details.name}
                            </Link>
                            {tool1Details?.description ? ` — ${tool1Details.description}` : null}
                          </div>
                          <div>
                            <Link
                              href={`/tool/${tool2}`}
                              className="font-semibold text-blue-700 hover:text-blue-900"
                            >
                              {tool2Details.name}
                            </Link>
                            {tool2Details?.description ? ` — ${tool2Details.description}` : null}
                          </div>
                        </div>
                      </CardDescription>
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={() => router.push("/compare")}
                    >
                      Change Tools
                    </Button>
                  </div>
                </CardHeader>
              </Card>

              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Functionality
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Why it's needed
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Mandatory<span className="text-blue-600 ml-1">*</span>
                        </th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {tool1Details.name}
                        </th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {tool2Details.name}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {features.map((feature, index) => {
                        const tool1Status = getToolComparisonStatus(feature, tool1)
                        const tool2Status = getToolComparisonStatus(feature, tool2)

                        return (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {feature.functionality}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                              {feature.whyNeeded}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                              {feature.mandatory}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-center">
                              <div className={`inline-flex items-center justify-center p-2 rounded-full ${getStatusColor(tool1Status)}`}>
                                {getStatusIcon(tool1Status)}
                              </div>
                              <span className="ml-2 text-xs text-gray-600">{STATUS_LABELS[tool1Status] ?? tool1Status}</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-center">
                              <div className={`inline-flex items-center justify-center p-2 rounded-full ${getStatusColor(tool2Status)}`}>
                                {getStatusIcon(tool2Status)}
                              </div>
                              <span className="ml-2 text-xs text-gray-600">{STATUS_LABELS[tool2Status] ?? tool2Status}</span>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-center">
                <Button 
                  variant="outline" 
                  onClick={() => router.push("/compare")}
                  className="mr-4"
                >
                  Compare Different Tools
                </Button>
                <Link href="/submit">
                  <Button>
                    Submit a New Tool
                  </Button>
                </Link>
              </div>

              <div className="text-center mt-8 pt-6 border-t border-gray-200 space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-2xl mx-auto">
                  <p className="text-sm text-blue-800">
                    <span className="font-semibold text-blue-600">*</span> To be considered a full-fledged/complete workflow orchestration tool, the tool must implement features marked as mandatory according to our assessment.
                  </p>
                </div>
                
                <p className="text-sm text-gray-600">
                  If you notice any inaccuracies in this comparison or have feedback, please contact us at{" "}
                  <a 
                    href="mailto:contact@workflows.guru" 
                    className="text-blue-600 hover:text-blue-800 font-medium underline"
                  >
                    contact@workflows.guru
                  </a>
                </p>
              </div>
            </div>
          )}

          <section className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Learn more</h2>
            <p className="text-gray-600 mb-4">
              Read the full profiles of{" "}
              <Link href={`/tool/${tool1}`} className="text-blue-600 hover:text-blue-800 underline">{tool1Details.name}</Link> and{" "}
              <Link href={`/tool/${tool2}`} className="text-blue-600 hover:text-blue-800 underline">{tool2Details.name}</Link>, including
              pros and cons, installation and alternatives.
            </p>
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Related comparisons</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {relatedComparisons.map((c) => (
                <li key={c.slug}>
                  <Link href={`/compare/${c.slug}`} className="text-blue-600 hover:text-blue-800">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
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
  const valid = new Set(comparableTools.map(t => t.slug))
  const allTools = getToolData() as Record<string, ToolDetails>
  if (a === b || !valid.has(a) || !valid.has(b) || !allTools[a] || !allTools[b]) return { notFound: true }

  const canonical = canonicalPair(a, b)
  if (canonical !== String(params?.tools)) {
    return { redirect: { destination: `/compare/${canonical}`, permanent: true } }
  }

  const [tool1, tool2] = canonical.split("-vs-")
  return { props: { tool1, tool2, tool1Details: allTools[tool1], tool2Details: allTools[tool2] } }
}
