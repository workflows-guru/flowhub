"use client"

import { useEffect, useMemo, useState } from "react"
import Head from "next/head"
import Link from "next/link"
import { Search, Star, ChevronRight, TrendingUp, Clock, ArrowRight, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import TagFilter from "@/components/tag-filter"
import ToolCard from "@/components/tool-card"
import { getAllCategories, type Category } from "@/utils/categories"
import { getToolsByCategory, type Tool } from "@/utils/tools"

interface CategoryPageProps {
  category: Category
  tools: Tool[]
}

export default function CategoryPage({ category, tools: allTools }: CategoryPageProps) {
  const [activeTab, setActiveTab] = useState("featured")
  const [visibleTools, setVisibleTools] = useState<Tool[]>([])
  const [page, setPage] = useState(1)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const itemsPerPage = 8

  const filteredTools = useMemo(() => {
    let result = [...allTools]

    // Apply tab filter
    if (activeTab === "featured") {
      result = result.filter((tool) => tool.trending)
    } else if (activeTab === "trending") {
      result = result.filter((tool) => tool.trending).sort((a, b) => b.stars - a.stars)
    } else {
      result = result.sort((a, b) => b.stars - a.stars)
    }

    // Apply tag filter if any tags are selected
    if (selectedTags.length > 0) {
      result = result.filter((tool) => selectedTags.every((tag) => tool.tags.includes(tag)))
    }

    return result
  }, [allTools, activeTab, selectedTags])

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
      <Head>
        <title>{`${category.name} - Tools - FlowHub`}</title>
        <meta
          name="description"
          content={`Browse all ${category.name} tools and discover the best options for your projects.`}
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen">
        {/* Decorative elements */}
        <div className="fixed -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-30 z-0"></div>
        <div className="fixed top-1/3 -left-24 w-72 h-72 bg-gradient-to-tr from-blue-200 to-teal-200 rounded-full blur-3xl opacity-20 z-0"></div>

        <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md">
          <div className="container flex h-16 items-center justify-between">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center space-x-2">
                <div className="relative w-8 h-8 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                    <path d="M13 5v14" />
                  </svg>
                </div>
                <span className="inline-block font-bold text-xl bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                  FlowHub
                </span>
              </Link>
              <nav className="hidden md:flex gap-6">
                <Link href="/" className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                  Home
                </Link>
                <Link
                  href="/categories"
                  className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Categories
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-full max-w-sm md:max-w-md lg:max-w-lg">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="search"
                  placeholder={`Search ${category.name} tools...`}
                  className="w-full rounded-full border border-gray-200 bg-white/70 pl-10 pr-4 h-10 backdrop-blur-sm focus:border-orange-300 focus:ring focus:ring-orange-200 transition-all"
                />
              </div>
              <Button
                variant="default"
                size="sm"
                className="hidden md:flex rounded-full px-4 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Sign In
              </Button>
            </div>
          </div>
        </header>

        <main className="container py-10 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-8">
            <Link href="/categories" className="text-gray-500 hover:text-orange-600 transition-colors">
              Categories
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-900 font-medium">{category.name}</span>
          </div>

          {/* Hero Section (category-specific) */}
          <section className="mb-16 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-50 to-pink-50 rounded-3xl -z-10"></div>
            <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white/50 backdrop-blur-sm shadow-xl">
              <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-orange-100/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-pink-100/40 to-transparent"></div>

              <div className="px-8 py-12 md:px-12 md:py-16 relative">
                <div className="max-w-3xl">
                  <div className="flex gap-2 mb-4">
                    <Badge className="bg-orange-100 text-orange-600 hover:bg-orange-200 border-none px-3 py-1 rounded-full">
                      <TrendingUp className="h-3.5 w-3.5 mr-1" />
                      {category.count} {category.count === 1 ? "tool" : "tools"}
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-600 hover:bg-blue-200 border-none px-3 py-1 rounded-full">
                      {category.icon} Category
                    </Badge>
                  </div>

                  <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-transparent bg-clip-text">
                    {category.name}
                  </h1>

                  <p className="text-gray-600 text-lg mb-8 max-w-2xl">
                    Explore all tools in the {category.name} category. Filter by tags, view trending tools, and discover
                    the best fit for your workflows.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Discover Tools (filtered to this category) */}
          <section className="py-2">
            <div className="container px-0">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">Discover {category.name} Tools</h2>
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
                    variant={activeTab === "newest" ? "default" : "outline"}
                    size="sm"
                    className={`rounded-full ${activeTab === "newest" ? "bg-gradient-to-r from-orange-500 to-pink-500" : ""}`}
                    onClick={() => setActiveTab("newest")}
                  >
                    <Clock className="h-4 w-4 mr-1" /> Newest
                  </Button>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
                <div className="flex-1">
                  <p className="text-gray-600">
                    {activeTab === "featured" && `Curated selection of popular ${category.name} tools.`}
                    {activeTab === "trending" && `Tools gaining popularity in ${category.name}.`}
                    {activeTab === "newest" && `Recently added tools in ${category.name}.`}
                  </p>
                </div>
                <TagFilter selectedTags={selectedTags} onTagToggle={handleTagToggle} onClearTags={handleClearTags} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {visibleTools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    name={tool.name}
                    description={tool.description}
                    tags={tool.tags}
                    stars={tool.stars}
                    image={tool.image}
                    trending={tool.trending}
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
        </main>

        <footer className="border-t bg-white relative z-10">
          <div className="container py-12">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4 mb-8">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                  About
                </h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Our Mission
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Team
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Careers
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                  Resources
                </h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Documentation
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Guides
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Blog
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                  Community
                </h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      GitHub
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Discord
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Twitter
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                  Legal
                </h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Cookie Policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t pt-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="relative w-8 h-8 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg flex items-center justify-center shadow-md">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                      <path d="M13 5v14" />
                    </svg>
                  </div>
                  <span className="font-medium">FlowHub</span>
                </div>
                <p className="text-sm text-gray-500"> 2023 FlowHub. All rights reserved.</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export async function getServerSideProps(context) {
  const { slug } = context.params as { slug: string }

  const categories = await getAllCategories()
  const category = categories.find((c) => c.slug === slug)

  if (!category) {
    return { notFound: true }
  }

  const tools = await getToolsByCategory(slug)

  return {
    props: {
      category,
      tools,
    },
  }
}
