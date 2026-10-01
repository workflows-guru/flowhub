import Link from "next/link"
import Image from "next/image"
import { ChevronRight } from "lucide-react"
import { getAllCategories, type DetailedCategory } from "@/utils/categories"
import { getTools } from "@/utils/tools"
import { toolSlug } from "@/lib/site"
import AppHeader from "@/components/app-header"
import Seo from "@/components/seo"
import SiteFooter from "@/components/site-footer"

type CategoryWithTools = DetailedCategory & {
  topTools: Array<{ name: string; slug: string; image: string }>
}

export default function Categories({ categories }: { categories: CategoryWithTools[] }) {
  const active = categories.filter((c) => c.count > 0)
  const upcoming = categories.filter((c) => c.count === 0)
  const totalTools = active.reduce((sum, c) => sum + c.count, 0)

  return (
    <>
      <Seo
        title="Workflow Orchestration Tool Categories | FlowHub"
        description="Browse workflow orchestration tools by category: data pipelines, machine learning, microservices, low-code, CI/CD and more."
        path="/categories"
      />

      <div className="min-h-screen bg-gradient-pattern">
        <AppHeader />

        <main className="container relative z-10 pt-8 pb-4 md:pt-10">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm">
            <Link href="/" className="text-gray-500 transition-colors hover:text-orange-600">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
            <span className="font-medium text-gray-900">Categories</span>
          </nav>

          <section className="mb-10 max-w-3xl">
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
              Browse by{" "}
              <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">category</span>
            </h1>
            <p className="text-lg leading-8 text-gray-600">
              {totalTools} workflow orchestration tools organized into {active.length} categories, from data pipelines and
              machine learning to microservices and CI/CD.
            </p>
          </section>

          <section className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {active.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </section>

          {upcoming.length > 0 && (
            <section className="mt-14">
              <h2 className="mb-1 text-lg font-semibold text-gray-900">Coming soon</h2>
              <p className="mb-5 text-sm text-gray-600">
                Categories we are still filling.{" "}
                <Link href="/submit" className="font-medium text-orange-600 hover:text-orange-700">
                  Suggest a tool
                </Link>
                .
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {upcoming.map((category) => (
                  <div key={category.slug} className="flex items-center gap-3 rounded-xl border border-dashed border-gray-200 bg-white/60 px-4 py-3">
                    <span className="text-xl" aria-hidden="true">
                      {category.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-gray-700">{category.name}</p>
                      <p className="truncate text-xs text-gray-500">{category.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>

        <SiteFooter />
      </div>
    </>
  )
}

export async function getStaticProps() {
  const [categories, tools] = await Promise.all([getAllCategories(), getTools()])
  const withTools = categories
    .map((category) => ({
      ...category,
      topTools: tools
        .filter((tool) => tool.category === category.slug)
        .sort((a, b) => (Number(b.stars) || 0) - (Number(a.stars) || 0))
        .slice(0, 4)
        .map((tool) => ({ name: tool.name, slug: toolSlug(tool.name), image: tool.image })),
    }))
    .sort((a, b) => b.count - a.count)

  return { props: { categories: withTools } }
}

function CategoryCard({ category }: { category: CategoryWithTools }) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-lg"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-2xl" aria-hidden="true">
            {category.icon}
          </span>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 transition-colors group-hover:text-orange-600">{category.name}</h2>
            <p className="text-sm text-gray-500">
              {category.count} {category.count === 1 ? "tool" : "tools"}
            </p>
          </div>
        </div>
        <ChevronRight className="mt-1 h-5 w-5 text-gray-300 transition-colors group-hover:text-orange-500" />
      </div>

      <p className="mb-5 text-sm leading-6 text-gray-600">{category.description}</p>

      <div className="mt-auto border-t border-gray-100 pt-4">
        <p className="mb-2.5 text-xs font-medium uppercase tracking-wider text-gray-500">Top tools</p>
        <div className="flex flex-wrap gap-2">
          {category.topTools.map((tool) => (
            <span key={tool.slug} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-100 bg-gray-50 px-2 py-1 text-xs font-medium text-gray-700">
              <Image src={tool.image || "/placeholder.svg"} alt="" width={14} height={14} className="h-3.5 w-3.5 object-contain" />
              {tool.name}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
