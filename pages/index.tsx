import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { Search, Star, ChevronRight, TrendingUp, Clock, ArrowRight, GitCompare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import TagFilter from "@/components/tag-filter"
import ToolCard from "@/components/tool-card"
import { getCategories } from "@/utils/categories"
import { getTools, type Tool } from "@/utils/tools"
import { useSession, signIn, signOut } from "next-auth/react"
import AppHeader from "@/components/app-header"
import Seo from "@/components/seo"
import { absoluteUrl, DATA_LAST_UPDATED } from "@/lib/site"
import SiteFooter from "@/components/site-footer"

interface HomeProps {
  categories: Array<{
    name: string
    icon: string
    count: number
    slug: string
  }>
  tools: Tool[]
}

export default function Home({ categories, tools: allTools }: HomeProps) {
  const [activeTab, setActiveTab] = useState("all")
  const [visibleTools, setVisibleTools] = useState<Tool[]>(() =>
    [...allTools].sort((a, b) => Number(b.featured) - Number(a.featured) || (Number(b.stars) || 0) - (Number(a.stars) || 0)).slice(0, 12)
  )
  const [page, setPage] = useState(1)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const itemsPerPage = 12

  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<Tool[] | null>(null)
  const [searchLoading, setSearchLoading] = useState(false)

  // Filter tools based on active tab and selected tags
  const filteredTools = useMemo(() => {
    const hasQuery = searchQuery.trim().length > 0
    let result = hasQuery ? (searchResults ?? []) : [...allTools]

    // Apply tab filter only when not in search mode
    if (!hasQuery) {
      if (activeTab === "featured") {
        result = result.filter(tool => tool.featured).sort((a, b) => (Number(b.stars) || 0) - (Number(a.stars) || 0))
      } else if (activeTab === "trending") {
        result = result.filter(tool => tool.trending).sort((a, b) => (Number(b.stars) || 0) - (Number(a.stars) || 0))
      } else if (activeTab === "all") {
        // Show featured tools first, then others, each group sorted by stars desc
        result = result.sort((a, b) => {
          const byFeatured = Number(b.featured) - Number(a.featured)
          if (byFeatured !== 0) return byFeatured
          return (Number(b.stars) || 0) - (Number(a.stars) || 0)
        })
      } else {
        result = result.sort((a, b) => (Number(b.stars) || 0) - (Number(a.stars) || 0))
      }
    }

    // Apply tag filter if any tags are selected
    if (selectedTags.length > 0) {
      result = result.filter(tool =>
        selectedTags.every(tag => tool.tags.includes(tag))
      )
    }

    return result
  }, [allTools, activeTab, selectedTags, searchQuery, searchResults])

  // Load more tools when filteredTools changes
  useEffect(() => {
    setPage(1)
    setVisibleTools(filteredTools.slice(0, itemsPerPage))
  }, [filteredTools])

  useEffect(() => {
    const q = searchQuery.trim()
    if (!q) {
      setSearchResults(null)
      return
    }

    const controller = new AbortController()
    const timeout = setTimeout(async () => {
      try {
        setSearchLoading(true)
        const res = await fetch(`/api/search-tools?q=${encodeURIComponent(q)}`, { signal: controller.signal })
        const data = await res.json()
        const mapped: Tool[] = (Array.isArray(data) ? data : []).map((d: any, idx: number) => ({
          id: idx + 1,
          name: d?.name ?? "",
          description: d?.description ?? "",
          tags: d?.tags ?? [],
          stars: d?.stars ?? 0,
          image: d?.logo || d?.image || "/placeholder.svg",
          trending: Boolean(d?.trending),
          featured: Boolean(d?.featured),
          category: d?.category || "",
        }))
        setSearchResults(mapped)
      } catch (e: any) {
        if (e?.name !== 'AbortError') {
          console.error('Search fetch error:', e)
        }
      } finally {
        setSearchLoading(false)
      }
    }, 300)

    return () => {
      controller.abort()
      clearTimeout(timeout)
    }
  }, [searchQuery])

  const loadMoreTools = () => {
    const nextPage = page + 1
    const nextTools = filteredTools.slice(0, nextPage * itemsPerPage)
    setVisibleTools(nextTools)
    setPage(nextPage)
  }

  const hasMoreTools = visibleTools.length < filteredTools.length
  const comparableCount = allTools.filter((tool: any) => tool.allow_compare !== false).length
  const comparisonCount = (comparableCount * (comparableCount - 1)) / 2
  const lastUpdatedLabel = new Date(`${DATA_LAST_UPDATED}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  const handleClearTags = () => setSelectedTags([])

  return (
    <>
      <Seo
        title="Workflow Orchestration Tools Directory | FlowHub"
        description="Discover and compare the best workflow orchestration tools, from Airflow and Prefect to Temporal and n8n, for data pipelines, ML and automation."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "FlowHub",
          url: absoluteUrl("/"),
          dateModified: DATA_LAST_UPDATED,
        }}
      />

      <div className="min-h-screen">
        {/* Decorative elements */}
        <div className="fixed -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-30 z-0"></div>
        <div className="fixed top-1/3 -left-24 w-72 h-72 bg-gradient-to-tr from-blue-200 to-teal-200 rounded-full blur-3xl opacity-20 z-0"></div>

        <AppHeader
          showSearch
          searchValue={searchQuery}
          onSearchChange={(v) => setSearchQuery(v)}
        />

        <main className="container pt-8 pb-4 md:pt-10 relative z-10">
          <section className="mb-20 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-50 to-pink-50 rounded-3xl -z-10"></div>
            <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white/50 backdrop-blur-sm shadow-xl">
              <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-orange-100/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-pink-100/40 to-transparent"></div>

              <div className="px-6 py-12 sm:px-10 md:px-14 md:py-20 relative">
                <div className="max-w-3xl">
                  <div className="mb-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-orange-100 bg-white/80 px-4 py-1.5 text-sm text-gray-600 shadow-sm">
                    <span><strong className="font-semibold text-gray-900">{allTools.length}</strong> tools</span>
                    <span className="text-gray-300">•</span>
                    <span><strong className="font-semibold text-gray-900">{comparisonCount}</strong> comparisons</span>
                    <span className="text-gray-300">•</span>
                    <span>Open source &amp; managed</span>
                    <span className="text-gray-300">•</span>
                    <span>
                      Updated <time dateTime={DATA_LAST_UPDATED}>{lastUpdatedLabel}</time>
                    </span>
                  </div>

                  <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-5 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-transparent bg-clip-text">
                    Find the Perfect{" "}
                    <span className="bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                      Workflow Tools
                    </span>{" "}
                    for Your Projects
                  </h1>

                  <p className="text-gray-600 text-lg leading-8 mb-8 max-w-2xl">
                    Discover and compare workflow orchestration engines for data pipelines, ML, microservices and
                    automation, from Airflow and Temporal to n8n, with feature-by-feature comparisons.
                  </p>

                  <div className="relative max-w-2xl">
                    <div className="absolute inset-0 bg-white rounded-xl blur-sm -z-10"></div>
                    <div className="flex items-center bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                      <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search for workflow tools, languages, or features..."
                          className="border-0 h-14 pl-12 focus:ring-0 rounded-none"
                        />
                      </div>
                      <Button className="h-14 px-6 rounded-l-none bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition-all duration-300">
                        Search
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-6">
                    <Link
                      href="/compare"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-gray-200 bg-white px-5 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-orange-300 hover:text-orange-700"
                    >
                      <GitCompare className="h-4 w-4" />
                      Compare tools
                    </Link>
                    <Link
                      href="/categories"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-gray-200 bg-white px-5 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-orange-300 hover:text-orange-700"
                    >
                      Browse categories
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {!searchQuery.trim() && (
            <section className="mb-20">
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">Browse by category</h2>
                  <p className="mt-1 text-gray-600">Jump to the engines built for your use case.</p>
                </div>
                <Link
                  href="/categories"
                  className="text-orange-500 hover:text-orange-600 flex items-center text-sm font-medium transition-colors"
                >
                  All categories <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map((category, index) => (
                  <Link
                    href={`/categories/${category.slug}`}
                    key={index}
                    className="group"
                  >
                    <div className="h-full p-6 rounded-2xl border border-gray-200/80 bg-white transition-all duration-200 flex flex-col items-center text-center shadow-sm hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-lg">
                      <div className="text-3xl mb-3">{category.icon}</div>
                      <h3 className="font-medium mb-1 group-hover:text-orange-600 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {category.count} {category.count === 1 ? 'tool' : 'tools'}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="mb-20">
            <div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">Discover tools</h2>
                <div className="flex items-center gap-2">
                  <Button
                    variant={activeTab === "featured" ? "default" : "outline"}
                    size="sm"
                    className={`rounded-full ${activeTab === "featured" ? "bg-gradient-to-r from-orange-500 to-pink-500" : ""}`}
                    onClick={() => setActiveTab("featured")}
                  >
                    <Star className="h-4 w-4 mr-1" /> Featured
                  </Button>
                  <Button
                    variant={activeTab === "trending" ? "default" : "outline"}
                    size="sm"
                    className={`rounded-full ${activeTab === "trending" ? "bg-gradient-to-r from-orange-500 to-pink-500" : ""}`}
                    onClick={() => setActiveTab("trending")}
                  >
                    <TrendingUp className="h-4 w-4 mr-1" /> Trending
                  </Button>
                  <Button
                    variant={activeTab === "all" ? "default" : "outline"}
                    size="sm"
                    className={`rounded-full ${activeTab === "all" ? "bg-gradient-to-r from-orange-500 to-pink-500" : ""}`}
                    onClick={() => setActiveTab("all")}
                  >
                    All
                  </Button>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
                <div className="flex-1">
                  <p className="text-gray-600">
                    {activeTab === "featured" && "Curated selection of the most popular and reliable workflow tools."}
                    {activeTab === "trending" && "Tools gaining popularity in the developer community right now."}
                    {activeTab === "all" && "All available workflow orchestration tools."}
                  </p>
                </div>
                <TagFilter
                  selectedTags={selectedTags}
                  onTagToggle={handleTagToggle}
                  onClearTags={handleClearTags}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {visibleTools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    name={tool.name}
                    description={tool.description}
                    tags={tool.tags}
                    stars={tool.stars}
                    image={tool.image}
                    trending={tool.trending}
                    featured={tool.featured}
                  />
                ))}
              </div>

              {hasMoreTools && (
                <div className="flex justify-center mt-10">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={loadMoreTools}
                    className="rounded-full px-8 border-orange-200 hover:bg-orange-50 hover:border-orange-300 transition-all duration-300 group bg-transparent"
                  >
                    Load More <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              )}
            </div>
          </section>

          <section>
            <div className="rounded-3xl overflow-hidden border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-pink-50">
              <div className="p-8 md:p-12 grid gap-10 md:grid-cols-2 md:items-center">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 mb-4">Compare workflow tools side by side</h2>
                  <p className="text-gray-600 leading-7 mb-6">
                    Not sure which engine fits your project? See how any two tools stack up across 26 orchestration
                    capabilities, from retries and scheduling to durable execution and observability.
                  </p>
                  <Link
                    href="/compare"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-6 text-sm font-medium text-white shadow-sm transition-all hover:from-orange-600 hover:to-pink-600 hover:shadow-md"
                  >
                    Start comparing <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="rounded-2xl border border-gray-200/80 bg-white p-2 shadow-sm">
                  <p className="px-4 pt-3 pb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">Popular comparisons</p>
                  <ul className="divide-y divide-gray-100">
                    {[
                      ["airflow-vs-prefect", "Apache Airflow vs Prefect"],
                      ["airflow-vs-dagster", "Apache Airflow vs Dagster"],
                      ["cadence-vs-temporal", "Cadence vs Temporal"],
                      ["activepieces-vs-n8n", "Activepieces vs n8n"],
                      ["inngest-vs-temporal", "Inngest vs Temporal"],
                    ].map(([slug, label]) => (
                      <li key={slug}>
                        <Link
                          href={`/compare/${slug}`}
                          className="group flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-orange-50 hover:text-orange-700"
                        >
                          {label}
                          <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-orange-500" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  )
}

export async function getStaticProps() {
  const categories = await getCategories()
  const tools = await getTools()

  return {
    props: {
      categories,
      tools,
    },
  }
}
