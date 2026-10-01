import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  Star,
  ChevronRight,
  ArrowLeft,
  ExternalLink,
  Github,
  Users,
  Code,
  BookOpen,
  Heart,
  Share2,
  TrendingUp,
  CheckCircle,
  XCircle,
  Copy,
  Eye,
  GitFork,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { GetStaticPaths, GetStaticProps } from "next"
import { getToolData, ToolDetails } from "@/utils/getToolData"
import Seo from "@/components/seo"
import { absoluteUrl, toolSlug } from "@/lib/site"
import toolsList from "@/data/tools.json"
import { getAllCategories } from "@/utils/categories"
import AppHeader from "@/components/app-header"
import SiteFooter from "@/components/site-footer"

type RelatedTool = { slug: string; name: string; logo: string | null }

interface ToolDetailProps {
  tool: ToolDetails & { slug: string }
  alternatives: Array<{ name: string; slug: string | null }>
  comparisons: RelatedTool[]
  categoryName: string
}

function metaDescription(tool: ToolDetails) {
  const base = `${tool.name}: ${tool.description}`
  if (base.length <= 155) return base
  return `${base.slice(0, 152).replace(/\s+\S*$/, "")}...`
}

export default function ToolDetail({ tool, alternatives, comparisons, categoryName }: ToolDetailProps) {
  const [activeTab, setActiveTab] = useState("overview")

  const isValidUrl = (url?: string) => typeof url === "string" && /^https?:\/\//i.test(url)
  const hasGithub = isValidUrl(tool.github)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const categorySlug = tool.category.toLowerCase().replace(/\s+/g, "-")
  const formatNumber = (value: unknown) => (typeof value === "number" ? value.toLocaleString() : null)
  const stats = [
    { label: "Stars", value: formatNumber(tool.stars), icon: Star },
    { label: "Forks", value: formatNumber(tool.forks), icon: GitFork },
    { label: "Contributors", value: formatNumber(tool.contributors), icon: Users },
    { label: "Latest", value: tool.latestRelease && tool.latestRelease !== "-" && tool.latestRelease.length <= 12 ? tool.latestRelease : null, icon: Code },
  ].filter((stat) => stat.value)
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: tool.name,
      description: tool.longDescription || tool.description,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Cross-platform",
      url: absoluteUrl(`/tool/${tool.slug}`),
      ...(isValidUrl(tool.website) ? { sameAs: [tool.website, ...(hasGithub ? [tool.github] : [])] } : {}),
      ...(tool.license ? { license: tool.license } : {}),
      ...(tool.logo ? { image: absoluteUrl(tool.logo.split("?")[0]) } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Categories", item: absoluteUrl("/categories") },
        { "@type": "ListItem", position: 3, name: categoryName, item: absoluteUrl(`/categories/${categorySlug}`) },
        { "@type": "ListItem", position: 4, name: tool.name, item: absoluteUrl(`/tool/${tool.slug}`) },
      ],
    },
  ]

  return (
    <>
      <Seo
        title={`${tool.name}: Features, Pros & Cons | FlowHub`}
        description={metaDescription(tool)}
        path={`/tool/${tool.slug}`}
        image={tool.logo}
        type="article"
        jsonLd={jsonLd}
      />

      <div className="min-h-screen bg-gradient-pattern">
        {/* Decorative elements */}
        <div className="fixed -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-30 z-0"></div>
        <div className="fixed top-1/3 -left-24 w-72 h-72 bg-gradient-to-tr from-blue-200 to-teal-200 rounded-full blur-3xl opacity-20 z-0"></div>

        <AppHeader />

        <main className="container pt-8 pb-4 md:pt-10 relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm">
            <Link href="/" className="text-gray-500 hover:text-orange-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
            <Link href="/categories" className="text-gray-500 hover:text-orange-600 transition-colors">
              Categories
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
            <Link href={`/categories/${categorySlug}`} className="text-gray-500 hover:text-orange-600 transition-colors">
              {categoryName}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
            <span className="font-medium text-gray-900">{tool.name}</span>
          </nav>

          {/* Hero Section */}
          <section className="mb-10">
            <div className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-8 md:p-10">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
                <div className="flex-1">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gray-100 bg-white p-2.5 shadow-sm">
                      <Image
                        src={tool.logo || "/placeholder.svg"}
                        alt={`${tool.name} logo`}
                        width={64}
                        height={64}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-3">
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">{tool.name}</h1>
                        {tool.featured && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-medium text-orange-700">
                            <Star className="h-3 w-3" />
                            Featured
                          </span>
                        )}
                        {tool.trending && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-medium text-orange-700">
                            <TrendingUp className="h-3 w-3" />
                            Trending
                          </span>
                        )}
                      </div>
                      <p className="mb-4 max-w-3xl text-base leading-7 text-gray-600 md:text-lg">{tool.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {tool.tags.map((tag) => (
                          <span key={tag} className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {isValidUrl(tool.website) && (
                      <a
                        href={tool.website}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-5 text-sm font-medium text-white shadow-sm transition-all hover:from-orange-600 hover:to-pink-600 hover:shadow-md"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Visit website
                      </a>
                    )}
                    {hasGithub && (
                      <a
                        href={tool.github}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex h-10 items-center gap-2 rounded-full border border-gray-200 bg-white px-5 text-sm font-medium text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    )}
                    {isValidUrl(tool.documentation) && (
                      <a
                        href={tool.documentation}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex h-10 items-center gap-2 rounded-full border border-gray-200 bg-white px-5 text-sm font-medium text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50"
                      >
                        <BookOpen className="h-4 w-4" />
                        Docs
                      </a>
                    )}
                  </div>
                </div>

                {stats.length > 0 && (
                  <dl className="grid grid-cols-2 gap-3 lg:w-80">
                    {stats.map((stat) => (
                      <div key={stat.label} className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4">
                        <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-gray-500">
                          <stat.icon className="h-3.5 w-3.5" />
                          {stat.label}
                        </dt>
                        <dd className="mt-1.5 text-xl font-semibold text-gray-900">{stat.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          </section>

          {/* Content Tabs */}
          <section>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="flex h-auto w-full justify-start gap-1 overflow-x-auto rounded-full border border-gray-200 bg-white p-1 sm:grid sm:grid-cols-5">
                <TabsTrigger value="overview" className="rounded-full">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="installation" className="rounded-full">
                  Installation
                </TabsTrigger>
                <TabsTrigger value="quickstart" className="rounded-full">
                  Quick Start
                </TabsTrigger>
                <TabsTrigger value="features" className="rounded-full">
                  Features
                </TabsTrigger>
                <TabsTrigger value="alternatives" className="rounded-full">
                  Alternatives
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    <Card className="border-gray-100 shadow-sm">
                      <CardHeader>
                        <CardTitle>About {tool.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 leading-relaxed">{tool.longDescription}</p>
                      </CardContent>
                    </Card>

                    <Card className="border-gray-100 shadow-sm">
                      <CardHeader>
                        <CardTitle>Key Features</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {tool.features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-3">
                              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="border-gray-100 shadow-sm">
                        <CardHeader>
                          <CardTitle className="text-green-600">Pros</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {tool.pros.map((pro, index) => (
                              <div key={index} className="flex items-start gap-3">
                                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                                <span className="text-sm text-gray-700">{pro}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-gray-100 shadow-sm">
                        <CardHeader>
                          <CardTitle className="text-red-600">Cons</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {tool.cons.map((con, index) => (
                              <div key={index} className="flex items-start gap-3">
                                <XCircle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                                <span className="text-sm text-gray-700">{con}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <Card className="border-gray-100 shadow-sm">
                      <CardHeader>
                        <CardTitle>Tool Information</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <dl className="divide-y divide-gray-100 text-sm">
                          {[
                            ["Language", tool.language],
                            ["License", tool.license],
                            ["First release", tool.firstRelease],
                            ["Latest version", tool.latestRelease],
                            ["Maintainer", tool.maintainer],
                          ]
                            .filter(([, value]) => value && value !== "-")
                            .map(([label, value]) => (
                              <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-3 py-2.5 first:pt-0 last:pb-0">
                                <dt className="text-gray-500">{label}</dt>
                                <dd className="font-medium text-gray-900">{value}</dd>
                              </div>
                            ))}
                        </dl>
                      </CardContent>
                    </Card>

                    {tool.usedBy.length > 0 && (
                    <Card className="border-gray-100 shadow-sm">
                      <CardHeader>
                        <CardTitle>Used By</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {tool.usedBy.map((company) => (
                            <span key={company} className="rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
                              {company}
                            </span>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                    )}

                  </div>
                </div>
              </TabsContent>

              <TabsContent value="installation" className="mt-8">
                <Card className="border-gray-100 shadow-sm">
                  <CardHeader>
                    <CardTitle>Installation Guide</CardTitle>
                    <CardDescription>Follow these steps to install {tool.name} on your system.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto">
                        <code>{tool.installation}</code>
                      </pre>
                      <Button
                        variant="outline"
                        size="sm"
                        className="absolute top-4 right-4 bg-transparent"
                        onClick={() => copyToClipboard(tool.installation)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="quickstart" className="mt-8">
                <Card className="border-gray-100 shadow-sm">
                  <CardHeader>
                    <CardTitle>Quick Start Example</CardTitle>
                    <CardDescription>Get started with {tool.name} using this simple example.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto">
                        <code>{tool.quickStart}</code>
                      </pre>
                      <Button
                        variant="outline"
                        size="sm"
                        className="absolute top-4 right-4 bg-transparent"
                        onClick={() => copyToClipboard(tool.quickStart)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="features" className="mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tool.features.map((feature, index) => (
                    <Card key={index} className="border-gray-100 shadow-sm">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
                            <CheckCircle className="h-5 w-5 text-white" />
                          </div>
                          <h3 className="font-semibold">{feature}</h3>
                        </div>
                        <p className="text-gray-600 text-sm">
                          This feature provides essential functionality for workflow orchestration and management.
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="alternatives" className="mt-8">
                <Card className="border-gray-100 shadow-sm">
                  <CardHeader>
                    <CardTitle>Alternative Tools</CardTitle>
                    <CardDescription>Other workflow orchestration tools you might want to consider.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {alternatives.map((alternative) => {
                        const content = (
                          <>
                            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                              <Code className="h-5 w-5 text-gray-600" />
                            </div>
                            <div>
                              <h4 className="font-medium">{alternative.name}</h4>
                              <p className="text-sm text-gray-600">Alternative workflow tool</p>
                            </div>
                          </>
                        )
                        return alternative.slug ? (
                          <Link
                            key={alternative.name}
                            href={`/tool/${alternative.slug}`}
                            className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all"
                          >
                            {content}
                            <ChevronRight className="h-4 w-4 text-gray-400 ml-auto" />
                          </Link>
                        ) : (
                          <div key={alternative.name} className="flex items-center gap-3 p-4 rounded-lg border border-gray-200">
                            {content}
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </section>

          {comparisons.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900">Compare {tool.name} with other tools</h2>
              <p className="mt-1 mb-6 text-gray-600">
                See how {tool.name} stacks up against other workflow orchestration engines, feature by feature.
              </p>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {comparisons.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/compare/${[tool.slug, other.slug].sort().join("-vs-")}`}
                      className="group flex items-center gap-3 rounded-xl border border-gray-200/80 bg-white px-3.5 py-2.5 text-sm transition-all hover:border-orange-200 hover:shadow-sm"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-md border border-gray-100 bg-white p-0.5">
                        <Image src={other.logo || "/placeholder.svg"} alt="" width={24} height={24} className="h-full w-full object-contain" />
                      </span>
                      <span className="min-w-0 flex-1 truncate text-gray-700 group-hover:text-orange-700">
                        <span className="text-gray-400">vs</span> <span className="font-medium">{other.name}</span>
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-gray-300 group-hover:text-orange-500" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </main>

        <SiteFooter />
      </div>
    </>
  )
}

const nameToSlug = (() => {
  const map = new Map<string, string>()
  for (const [slug, t] of Object.entries(getToolData() as Record<string, ToolDetails>)) {
    map.set(t.name.toLowerCase(), slug)
    map.set(slug, slug)
    map.set(t.name.toLowerCase().replace(/^apache\s+/, ""), slug)
  }
  return map
})()

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: Object.keys(getToolData()).map((slug) => ({ params: { slug } })),
  fallback: false,
})

export const getStaticProps: GetStaticProps<ToolDetailProps> = async ({ params }) => {
  const slug = String(params?.slug)
  const all = getToolData() as Record<string, ToolDetails>
  const tool = all[slug]
  if (!tool) return { notFound: true }

  const alternatives = (tool.alternatives || []).map((name: string) => {
    const key = name.toLowerCase().replace(/^apache\s+/, "")
    const resolved = nameToSlug.get(name.toLowerCase()) ?? nameToSlug.get(key) ?? null
    return { name, slug: resolved && resolved !== slug ? resolved : null }
  })

  const comparable = toolsList.filter((t) => t.allow_compare !== false).map((t) => toolSlug(t.name))
  const comparisons = comparable.includes(slug)
    ? comparable.filter((s) => s !== slug && all[s]).map((s) => ({ slug: s, name: all[s].name, logo: all[s].logo ?? null }))
    : []

  const categories = await getAllCategories()
  const categoryName = categories.find((c) => c.slug === tool.category)?.name ?? tool.category

  return { props: { tool: { ...tool, slug }, alternatives, comparisons, categoryName } }
}
