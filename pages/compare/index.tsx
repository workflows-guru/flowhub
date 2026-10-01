import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/router"
import { ArrowRight, ChevronRight, GitCompare } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import AppHeader from "@/components/app-header"
import SiteFooter from "@/components/site-footer"
import Seo from "@/components/seo"
import { toolSlug } from "@/lib/site"
import tools from "@/data/tools.json"
import comparisonData from "@/data/comparison.json"

const availableTools = tools
  .filter((tool) => tool.allow_compare !== false)
  .map((tool) => ({
    id: tool.id,
    name: tool.name,
    slug: toolSlug(tool.name),
    logo: tool.image,
  }))
  .sort((a, b) => a.name.localeCompare(b.name))

// Group every pair under its alphabetically-first tool, matching the canonical URL order.
const comparisonGroups = availableTools
  .map((first) => ({
    tool: first,
    comparisons: availableTools
      .filter((second) => first.slug < second.slug)
      .map((second) => ({ slug: `${first.slug}-vs-${second.slug}`, label: `${first.name} vs ${second.name}` })),
  }))
  .filter((group) => group.comparisons.length > 0)

const totalComparisons = comparisonGroups.reduce((sum, group) => sum + group.comparisons.length, 0)

const POPULAR = [
  ["airflow-vs-prefect", "Apache Airflow vs Prefect"],
  ["airflow-vs-dagster", "Apache Airflow vs Dagster"],
  ["dagster-vs-prefect", "Dagster vs Prefect"],
  ["cadence-vs-temporal", "Cadence vs Temporal"],
  ["inngest-vs-temporal", "Inngest vs Temporal"],
  ["activepieces-vs-n8n", "Activepieces vs n8n"],
  ["argo-workflows-vs-tekton", "Argo Workflows vs Tekton"],
  ["flyte-vs-kubeflow-pipelines", "Flyte vs Kubeflow Pipelines"],
]

export default function CompareIndex() {
  const router = useRouter()
  const [tool1, setTool1] = useState("")
  const [tool2, setTool2] = useState("")

  const canCompare = tool1 && tool2 && tool1 !== tool2
  const handleStartComparison = () => {
    if (canCompare) router.push(`/compare/${[tool1, tool2].sort().join("-vs-")}`)
  }

  const toolOption = (tool: (typeof availableTools)[number]) => (
    <SelectItem key={tool.id} value={tool.slug}>
      <span className="flex items-center gap-2">
        <Image src={tool.logo || "/placeholder.svg"} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />
        {tool.name}
      </span>
    </SelectItem>
  )

  return (
    <>
      <Seo
        title="Compare Workflow Orchestration Tools Side by Side | FlowHub"
        description={`Compare workflow orchestration tools like Airflow, Prefect, Dagster, Temporal and n8n side by side across ${comparisonData.features.length} features to find the best fit.`}
        path="/compare"
      />

      <div className="min-h-screen bg-gradient-pattern">
        <AppHeader />

        <main className="container relative z-10 pt-8 pb-4 md:pt-10">
          <section className="mb-12 rounded-3xl border border-gray-200/80 bg-white px-6 py-12 shadow-sm sm:px-10 md:py-16">
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 shadow-sm">
                <GitCompare className="h-6 w-6 text-white" />
              </div>
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">Compare workflow tools</h1>
              <p className="text-lg leading-8 text-gray-600">
                Pick two workflow orchestration engines to see how they compare across {comparisonData.features.length}{" "}
                capabilities, from retries and scheduling to durable execution and observability.
              </p>
            </div>

            <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-gray-100 bg-gray-50/70 p-4 sm:p-5">
              <div className="grid items-end gap-3 md:grid-cols-[1fr_auto_1fr_auto]">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium uppercase tracking-wider text-gray-500">First tool</label>
                  <Select value={tool1} onValueChange={setTool1}>
                    <SelectTrigger className="h-11 rounded-xl bg-white">
                      <SelectValue placeholder="Select a tool" />
                    </SelectTrigger>
                    <SelectContent>{availableTools.filter((t) => t.slug !== tool2).map(toolOption)}</SelectContent>
                  </Select>
                </div>
                <span className="hidden h-11 items-center justify-center text-sm font-semibold uppercase text-gray-400 md:flex">vs</span>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium uppercase tracking-wider text-gray-500">Second tool</label>
                  <Select value={tool2} onValueChange={setTool2}>
                    <SelectTrigger className="h-11 rounded-xl bg-white">
                      <SelectValue placeholder="Select a tool" />
                    </SelectTrigger>
                    <SelectContent>{availableTools.filter((t) => t.slug !== tool1).map(toolOption)}</SelectContent>
                  </Select>
                </div>
                <button
                  type="button"
                  onClick={handleStartComparison}
                  disabled={!canCompare}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 px-6 text-sm font-medium text-white shadow-sm transition-all hover:from-orange-600 hover:to-pink-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Compare <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </section>

          <section className="mb-14">
            <h2 className="mb-5 text-2xl font-bold tracking-tight text-gray-900">Popular comparisons</h2>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {POPULAR.map(([slug, label]) => (
                <li key={slug}>
                  <Link
                    href={`/compare/${slug}`}
                    className="group flex items-center justify-between rounded-xl border border-gray-200/80 bg-white px-4 py-3.5 text-sm font-medium text-gray-700 shadow-sm transition-all hover:border-orange-200 hover:text-orange-700 hover:shadow-md"
                  >
                    {label}
                    <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-orange-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <div className="mb-5">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900">All workflow tool comparisons</h2>
              <p className="mt-1 text-gray-600">
                {totalComparisons} head-to-head comparisons across {availableTools.length} tools.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {comparisonGroups.map(({ tool, comparisons }) => (
                <div key={tool.slug} className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <Image src={tool.logo || "/placeholder.svg"} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                    {tool.name}
                    <span className="ml-auto text-xs font-normal text-gray-400">{comparisons.length}</span>
                  </h3>
                  <ul className="flex flex-wrap gap-1.5">
                    {comparisons.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={`/compare/${c.slug}`}
                          title={c.label}
                          className="inline-block rounded-md bg-gray-50 px-2 py-1 text-xs text-gray-600 ring-1 ring-inset ring-gray-200 transition-colors hover:bg-orange-50 hover:text-orange-700 hover:ring-orange-200"
                        >
                          <span className="sr-only">{tool.name} </span>vs {c.label.slice(tool.name.length + 4)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  )
}
