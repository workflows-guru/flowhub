"use client"

import { useState, useEffect, useMemo } from "react"
import Head from "next/head"
import Link from "next/link"
import { Search, Star, ChevronRight, TrendingUp, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import TagFilter from "@/components/tag-filter"
import ToolCard from "@/components/tool-card"
import { getCategories } from "@/utils/categories"
import { getTools, type Tool } from "@/utils/tools"
import { useSession, signIn, signOut } from "next-auth/react"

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
  const [activeTab, setActiveTab] = useState("featured")
  const [visibleTools, setVisibleTools] = useState<Tool[]>([])
  const [page, setPage] = useState(1)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const itemsPerPage = 8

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
        result = result.filter(tool => tool.trending)
      } else if (activeTab === "trending") {
        result = result.filter(tool => tool.trending).sort((a, b) => b.stars - a.stars)
      } else {
        result = result.sort((a, b) => b.stars - a.stars)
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
      <Head>
        <title>FlowHub - Workflow Orchestration Tools Repository</title>
        <meta
          name="description"
          content="Discover and compare the best workflow orchestration tools for your data pipelines and automation needs"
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
                <Link
                  href="#"
                  className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="#"
                  className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Browse
                </Link>
                <Link
                  href="/categories"
                  className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Categories
                </Link>
                <Link
                  href="/submit"
                  className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Submit
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-full max-w-sm md:max-w-md lg:max-w-lg">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search workflow tools..."
                  className="w-full rounded-full border border-gray-200 bg-white/70 pl-10 pr-4 h-10 backdrop-blur-sm focus:border-orange-300 focus:ring focus:ring-orange-200 transition-all"
                />
              </div>
              <Button
                variant="default"
                size="sm"
                className="hidden md:flex rounded-full px-4 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition-all duration-300 shadow-md hover:shadow-lg"
                onClick={() => signIn("google", { callbackUrl: "/submit" })}
              >
                Sign In with Google
              </Button>
            </div>
          </div>
        </header>

        <main className="container py-10 relative z-10">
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
                      Trending Tools
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-600 hover:bg-blue-200 border-none px-3 py-1 rounded-full">
                      <Clock className="h-3.5 w-3.5 mr-1" />
                      Updated Daily
                    </Badge>
                  </div>

                  <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-transparent bg-clip-text">
                    Find the Perfect{" "}
                    <span className="bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                      Workflow Tools
                    </span>{" "}
                    for Your Projects
                  </h1>

                  <p className="text-gray-600 text-lg mb-8 max-w-2xl">
                    Discover, compare and choose from the largest collection of workflow orchestration tools for
                    developers and data engineers.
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
                </div>
              </div>
            </div>
          </section>

          {!searchQuery.trim() && (
            <section className="mb-16">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">
                  <span className="bg-gradient-to-r from-gray-900 to-gray-700 text-transparent bg-clip-text">
                    Browse by Category
                  </span>
                </h2>
                <Link
                  href="/categories"
                  className="text-orange-500 hover:text-orange-600 flex items-center text-sm font-medium transition-colors"
                >
                  View All Categories <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map((category, index) => (
                  <Link
                    href={`/categories/${category.slug}`}
                    key={index}
                    className="group"
                  >
                    <div className="h-full p-6 rounded-xl border border-gray-100 bg-white/80 backdrop-blur-sm hover:bg-gradient-to-br hover:from-orange-50 hover:to-pink-50 transition-all duration-300 flex flex-col items-center text-center shadow-sm hover:shadow-md">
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

          <section className="py-12">
            <div className="container">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">Discover Tools</h2>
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
                    {activeTab === "featured" && "Curated selection of the most popular and reliable workflow tools."}
                    {activeTab === "trending" && "Tools gaining popularity in the developer community right now."}
                    {activeTab === "newest" && "Recently added workflow orchestration tools to our collection."}
                  </p>
                </div>
                <TagFilter
                  selectedTags={selectedTags}
                  onTagToggle={handleTagToggle}
                  onClearTags={handleClearTags}
                />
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

          <section className="mb-16">
            <div className="rounded-3xl overflow-hidden border border-gray-100 bg-gradient-to-r from-orange-50 to-pink-50 shadow-lg">
              <div className="p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <Badge className="bg-orange-100 text-orange-600 hover:bg-orange-200 border-none px-3 py-1 rounded-full mb-4">
                    New Feature
                  </Badge>
                  <h2 className="text-3xl font-bold mb-4">Compare Workflow Tools Side by Side</h2>
                  <p className="text-gray-600 mb-6">
                    Not sure which tool is right for your project? Use our comparison feature to evaluate features,
                    performance, and community support.
                  </p>
                  <Button className="rounded-full px-6 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition-all duration-300 shadow-md hover:shadow-lg">
                    Start Comparing
                  </Button>
                </div>
                <div className="md:w-1/3 flex justify-center">
                  <div className="relative w-64 h-64">
                    <div className="absolute top-0 left-0 w-48 h-48 bg-white rounded-lg shadow-lg transform -rotate-6 z-10"></div>
                    <div className="absolute top-4 left-4 w-48 h-48 bg-white rounded-lg shadow-lg transform rotate-3 z-20"></div>
                    <div className="absolute top-8 left-8 w-48 h-48 bg-white rounded-lg shadow-lg z-30 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="64"
                        height="64"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-orange-500"
                      >
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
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

export async function getServerSideProps() {
  const categories = await getCategories()
  const tools = await getTools()

  return {
    props: {
      categories,
      tools,
    },
  }
}
