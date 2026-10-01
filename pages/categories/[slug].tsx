import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Search, TrendingUp, ChevronRight, ArrowRight, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import TagFilter from "@/components/tag-filter"
import ToolCard from "@/components/tool-card"
import { getAllCategories, type DetailedCategory } from "@/utils/categories"
import { getToolsByCategory, type Tool } from "@/utils/tools"
import AppHeader from "@/components/app-header"
import Seo from "@/components/seo"
import { toolSlug } from "@/lib/site"
import SiteFooter from "@/components/site-footer"

interface CategoryPageProps {
  category: DetailedCategory
  tools: Tool[]
  comparisons: Array<{ slug: string; label: string }>
  otherCategories: Array<{ slug: string; name: string; icon: string; count: number }>
}

export default function CategoryPage({ category, tools: allTools, comparisons, otherCategories }: CategoryPageProps) {
  const [visibleTools, setVisibleTools] = useState<Tool[]>(() =>
    [...allTools].sort((a, b) => (Number(b.stars) || 0) - (Number(a.stars) || 0)).slice(0, 8)
  )
  const [page, setPage] = useState(1)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const itemsPerPage = 8

  const filteredTools = useMemo(() => {
    let result = [...allTools]

    // Show all tools for the category, sorted by stars desc
    result = result.sort((a, b) => (Number(b.stars) || 0) - (Number(a.stars) || 0))

    // Apply tag filter if any tags are selected
    if (selectedTags.length > 0) {
      result = result.filter((tool) => selectedTags.every((tag) => tool.tags.includes(tag)))
    }

    return result
  }, [allTools, selectedTags])

  // Load more tools when filteredTools changes
  useEffect(() => {
    setPage(1)
    setVisibleTools(filteredTools.slice(0, itemsPerPage))
  }, [filteredTools])

  const loadMoreTools = () => {
    const nextPage = page + 1
    const nextTools = filteredTools.slice(0, nextPage * itemsPerPage)
    setVisibleTools(nextTools)
    setPage(nextPage)
  }

  const hasMoreTools = visibleTools.length < filteredTools.length

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  const handleClearTags = () => setSelectedTags([])

  return (
    <>
      <Seo
        title={`${category.name} Workflow Orchestration Tools | FlowHub`}
        description={`${category.description}. Explore and compare ${allTools.length} ${category.name} workflow orchestration tool${allTools.length === 1 ? "" : "s"} on FlowHub.`}
        path={`/categories/${category.slug}`}
        noindex={allTools.length === 0}
      />

      <div className="min-h-screen bg-gradient-pattern">
        <AppHeader />

        <main className="container relative z-10 pt-8 pb-4 md:pt-10">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm">
            <Link href="/" className="text-gray-500 transition-colors hover:text-orange-600">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
            <Link href="/categories" className="text-gray-500 transition-colors hover:text-orange-600">
              Categories
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
            <span className="font-medium text-gray-900">{category.name}</span>
          </nav>

          <section className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-start">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-orange-100 bg-orange-50 text-3xl" aria-hidden="true">
              {category.icon}
            </span>
            <div className="max-w-3xl">
              <h1 className="mb-3 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                {category.name} <span className="text-gray-400">tools</span>
              </h1>
              <p className="text-lg leading-8 text-gray-600">
                {category.description}. {allTools.length > 0
                  ? `Explore and compare ${allTools.length} ${allTools.length === 1 ? "tool" : "tools"} in this category.`
                  : "We are still adding tools to this category."}
              </p>
            </div>
          </section>

          {allTools.length > 0 ? (
            <section className="mb-14">
              <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">All {category.name} tools</h2>
                <TagFilter selectedTags={selectedTags} onTagToggle={handleTagToggle} onClearTags={handleClearTags} />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
                <div className="mt-10 flex justify-center">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={loadMoreTools}
                    className="group rounded-full border-orange-200 bg-transparent px-8 transition-all duration-300 hover:border-orange-300 hover:bg-orange-50"
                  >
                    Load more <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              )}
            </section>
          ) : (
            <section className="mb-14 rounded-2xl border border-dashed border-gray-200 bg-white/60 px-6 py-14 text-center">
              <p className="mb-4 text-gray-600">No tools listed in this category yet.</p>
              <Link
                href="/submit"
                className="inline-flex h-10 items-center rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-5 text-sm font-medium text-white shadow-sm hover:from-orange-600 hover:to-pink-600"
              >
                Submit a tool
              </Link>
            </section>
          )}

          {comparisons.length > 0 && (
            <section className="mb-14">
              <h2 className="mb-1 text-2xl font-bold tracking-tight text-gray-900">Compare {category.name} tools</h2>
              <p className="mb-5 text-gray-600">Head-to-head feature comparisons between tools in this category.</p>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {comparisons.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/compare/${c.slug}`}
                      className="group flex items-center justify-between rounded-xl border border-gray-200/80 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition-all hover:border-orange-200 hover:text-orange-700 hover:shadow-sm"
                    >
                      {c.label}
                      <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-orange-500" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Other categories</h2>
            <div className="flex flex-wrap gap-2">
              {otherCategories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/categories/${c.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-sm text-gray-700 transition-colors hover:border-orange-200 hover:text-orange-700"
                >
                  <span aria-hidden="true">{c.icon}</span>
                  {c.name}
                  <span className="text-xs text-gray-400">{c.count}</span>
                </Link>
              ))}
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  )
}

export async function getStaticPaths() {
  const categories = await getAllCategories()
  return { paths: categories.map((c) => ({ params: { slug: c.slug } })), fallback: false }
}

export async function getStaticProps(context) {
  const { slug } = context.params as { slug: string }

  const categories = await getAllCategories()
  const category = categories.find((c) => c.slug === slug)

  if (!category) {
    return { notFound: true }
  }

  const tools = await getToolsByCategory(slug)

  const comparable = tools
    .filter((tool: any) => tool.allow_compare !== false)
    .map((tool) => ({ slug: toolSlug(tool.name), name: tool.name }))
    .sort((a, b) => a.slug.localeCompare(b.slug))
  const comparisons = comparable.flatMap((first, i) =>
    comparable.slice(i + 1).map((second) => ({ slug: `${first.slug}-vs-${second.slug}`, label: `${first.name} vs ${second.name}` }))
  )
  const otherCategories = categories
    .filter((c) => c.slug !== slug && c.count > 0)
    .map(({ slug, name, icon, count }) => ({ slug, name, icon, count }))

  return {
    props: {
      category,
      tools,
      comparisons,
      otherCategories,
    },
  }
}
