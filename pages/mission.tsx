import Head from "next/head"
import AppHeader from "@/components/app-header"

export default function Mission() {
  return (
    <>
      <Head>
        <title>Our Mission - FlowHub</title>
        <meta name="description" content="FlowHub’s mission and principles." />
      </Head>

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
          </section>
        </main>
      </div>
    </>
  )
}
