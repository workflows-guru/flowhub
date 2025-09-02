"use client"

import { useState } from "react"
import Head from "next/head"
import Link from "next/link"
import { Search, ChevronRight, TrendingUp, Users, Star, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const categories = [
  {
    name: "Data Pipelines",
    icon: "📊",
    count: 128,
    description: "Tools for building, managing, and monitoring data processing workflows",
    trending: true,
    popularTools: ["Airflow", "Prefect", "Dagster"],
    tags: ["ETL", "Data Processing", "Analytics"],
  },
  {
    name: "Microservices",
    icon: "🔄",
    count: 95,
    description: "Orchestration platforms for microservice architectures and distributed systems",
    trending: true,
    popularTools: ["Temporal", "Zeebe", "Conductor"],
    tags: ["Distributed Systems", "Service Mesh", "API Gateway"],
  },
  {
    name: "Machine Learning",
    icon: "🧠",
    count: 76,
    description: "ML workflow orchestration and model deployment automation tools",
    trending: true,
    popularTools: ["Kubeflow", "MLflow", "Flyte"],
    tags: ["MLOps", "Model Training", "Feature Engineering"],
  },
  {
    name: "ETL Tools",
    icon: "⚙️",
    count: 112,
    description: "Extract, Transform, Load tools for data integration and migration",
    trending: false,
    popularTools: ["Talend", "Pentaho", "Apache NiFi"],
    tags: ["Data Integration", "Data Migration", "Batch Processing"],
  },
  {
    name: "Kubernetes",
    icon: "🚢",
    count: 84,
    description: "Container orchestration and Kubernetes-native workflow engines",
    trending: true,
    popularTools: ["Argo Workflows", "Tekton", "Flyte"],
    tags: ["Container Orchestration", "Cloud Native", "DevOps"],
  },
  {
    name: "Low-Code",
    icon: "🧩",
    count: 63,
    description: "Visual workflow builders and no-code automation platforms",
    trending: true,
    popularTools: ["n8n", "Zapier", "Microsoft Power Automate"],
    tags: ["Visual Builder", "Drag & Drop", "Business Process"],
  },
  {
    name: "Cloud Native",
    icon: "☁️",
    count: 91,
    description: "Cloud-first workflow orchestration and serverless automation tools",
    trending: false,
    popularTools: ["AWS Step Functions", "Azure Logic Apps", "Google Cloud Workflows"],
    tags: ["Serverless", "Cloud Functions", "Event-Driven"],
  },
  {
    name: "Automation",
    icon: "🤖",
    count: 147,
    description: "Business process automation and robotic process automation tools",
    trending: false,
    popularTools: ["UiPath", "Automation Anywhere", "Blue Prism"],
    tags: ["RPA", "Business Process", "Task Automation"],
  },
  {
    name: "Real-time Processing",
    icon: "⚡",
    count: 52,
    description: "Stream processing and real-time data workflow orchestration",
    trending: true,
    popularTools: ["Apache Kafka", "Apache Storm", "Apache Flink"],
    tags: ["Stream Processing", "Event Streaming", "Real-time Analytics"],
  },
  {
    name: "CI/CD",
    icon: "🔧",
    count: 89,
    description: "Continuous integration and deployment workflow automation",
    trending: false,
    popularTools: ["Jenkins", "GitHub Actions", "GitLab CI"],
    tags: ["DevOps", "Deployment", "Build Automation"],
  },
  {
    name: "Batch Processing",
    icon: "📦",
    count: 67,
    description: "Large-scale batch job processing and scheduling systems",
    trending: false,
    popularTools: ["Apache Spark", "Hadoop", "Luigi"],
    tags: ["Big Data", "Job Scheduling", "Data Processing"],
  },
  {
    name: "Event-Driven",
    icon: "🎯",
    count: 43,
    description: "Event-driven architecture and reactive workflow systems",
    trending: true,
    popularTools: ["Apache Camel", "Spring Cloud Data Flow", "EventBridge"],
    tags: ["Event Sourcing", "Reactive Systems", "Message Queues"],
  },
]

export default function Categories() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("all")

  const filteredCategories = categories.filter((category) => {
    const matchesSearch =
      category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesFilter =
      selectedFilter === "all" ||
      (selectedFilter === "trending" && category.trending) ||
      (selectedFilter === "popular" && category.count > 80)

    return matchesSearch && matchesFilter
  })

  return (
    <>
      <Head>
        <title>All Categories - FlowHub</title>
        <meta
          name="description"
          content="Browse all workflow orchestration tool categories and find the perfect tools for your specific use case"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-pattern">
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
                  href="/"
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
                  className="flex items-center text-sm font-medium text-orange-600 transition-colors"
                >
                  Categories
                </Link>
                <Link
                  href="#"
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
                  placeholder="Search categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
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
            <Link href="/" className="text-gray-500 hover:text-orange-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-900 font-medium">Categories</span>
          </div>

          {/* Header Section */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-transparent bg-clip-text">
              Browse All{" "}
              <span className="bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                Categories
              </span>
            </h1>

            <p className="text-gray-600 text-lg mb-8 max-w-3xl">
              Explore workflow orchestration tools organized by category. Find the perfect tools for your specific use
              case, from data pipelines to microservices orchestration.
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedFilter === "all" ? "default" : "outline"}
                size="sm"
                className={`rounded-full ${selectedFilter === "all" ? "bg-gradient-to-r from-orange-500 to-pink-500" : ""}`}
                onClick={() => setSelectedFilter("all")}
              >
                All Categories
              </Button>
              <Button
                variant={selectedFilter === "trending" ? "default" : "outline"}
                size="sm"
                className={`rounded-full ${selectedFilter === "trending" ? "bg-gradient-to-r from-orange-500 to-pink-500" : ""}`}
                onClick={() => setSelectedFilter("trending")}
              >
                <TrendingUp className="h-4 w-4 mr-1" />
                Trending
              </Button>
              <Button
                variant={selectedFilter === "popular" ? "default" : "outline"}
                size="sm"
                className={`rounded-full ${selectedFilter === "popular" ? "bg-gradient-to-r from-orange-500 to-pink-500" : ""}`}
                onClick={() => setSelectedFilter("popular")}
              >
                <Users className="h-4 w-4 mr-1" />
                Popular
              </Button>
            </div>
          </section>

          {/* Categories Grid */}
          <section>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCategories.map((category, index) => (
                <CategoryCard key={index} category={category} />
              ))}
            </div>

            {filteredCategories.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">No categories found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </section>

          {/* Stats Section */}
          <section className="mt-16">
            <div className="rounded-3xl overflow-hidden border border-gray-100 bg-gradient-to-r from-orange-50 to-pink-50 shadow-lg">
              <div className="p-8 md:p-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text mb-2">
                      {categories.length}
                    </div>
                    <p className="text-gray-600">Categories</p>
                  </div>
                  <div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text mb-2">
                      {categories.reduce((sum, cat) => sum + cat.count, 0)}
                    </div>
                    <p className="text-gray-600">Total Tools</p>
                  </div>
                  <div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text mb-2">
                      {categories.filter((cat) => cat.trending).length}
                    </div>
                    <p className="text-gray-600">Trending Categories</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t bg-white relative z-10 mt-16">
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
                <p className="text-sm text-gray-500">© {new Date().getFullYear()} FlowHub. All rights reserved.</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

function CategoryCard({ category }) {
  return (
    <Link href={`/category/${category.name.toLowerCase().replace(/\s+/g, "-")}`} className="group">
      <div className="h-full rounded-xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group-hover:border-orange-200">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="text-3xl">{category.icon}</div>
              <div>
                <h3 className="font-semibold text-lg group-hover:text-orange-600 transition-colors">{category.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span>{category.count} tools</span>
                  {category.trending && (
                    <Badge className="bg-orange-100 text-orange-600 hover:bg-orange-200 border-none px-2 py-0.5 text-xs">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      Trending
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-orange-500 transition-colors" />
          </div>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{category.description}</p>

          <div className="space-y-3">
            <div>
              <p className="text-xs font-medium text-gray-500 mb-2">Popular Tools:</p>
              <div className="flex flex-wrap gap-1">
                {category.popularTools.map((tool, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="bg-gray-100 text-gray-700 hover:bg-gray-200 border-none text-xs"
                  >
                    {tool}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-gray-500 mb-2">Tags:</p>
              <div className="flex flex-wrap gap-1">
                {category.tags.map((tag, index) => (
                  <Badge key={index} className="bg-orange-100 text-orange-600 hover:bg-orange-200 border-none text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 group-hover:bg-orange-50 transition-colors">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 group-hover:text-orange-600 transition-colors">Explore {category.name}</span>
            <div className="flex items-center gap-1 text-gray-500">
              <Star className="h-3.5 w-3.5" />
              <span className="text-xs">Popular</span>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
      </div>
    </Link>
  )
}
