import Link from "next/link"
import AppHeader from "@/components/app-header"
import SiteFooter from "@/components/site-footer"
import Seo from "@/components/seo"

export default function Mission() {
  return (
    <>
      <Seo
        title="Our Mission | FlowHub"
        description="FlowHub helps engineers discover and compare workflow orchestration tools for data pipelines, ML and automation with neutral, developer-first guidance."
        path="/mission"
      />

      <div className="min-h-screen bg-gradient-pattern">
        <AppHeader />
        <main className="container py-12">
          <section className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 text-transparent bg-clip-text">
              Our Mission
            </h1>
            <p className="text-gray-700">
              FlowHub helps engineers discover and compare workflow orchestration tools for data, ML, and automation.
              We strive for accuracy, neutrality, and developer-first guidance.
            </p>
            <p className="text-gray-700">
              We curate objective metadata, practical comparisons, and links to official resources so you can choose the
              right tool faster and with confidence.
            </p>
            <p className="text-gray-700">
              Start by browsing tools by{" "}
              <Link href="/categories" className="text-orange-600 hover:text-orange-800 underline">category</Link>, or put two
              engines head to head with our{" "}
              <Link href="/compare" className="text-orange-600 hover:text-orange-800 underline">side-by-side comparisons</Link>.
              Maintain a tool that is missing?{" "}
              <Link href="/submit" className="text-orange-600 hover:text-orange-800 underline">Submit it</Link> to the directory.
            </p>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  )
}
