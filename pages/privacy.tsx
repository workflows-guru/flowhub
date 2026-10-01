import AppHeader from "@/components/app-header"
import SiteFooter from "@/components/site-footer"
import Seo from "@/components/seo"

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy | FlowHub"
        description="Read the FlowHub privacy policy: what data we collect to operate this workflow orchestration tools directory, how we use it, and how to contact us."
        path="/privacy"
      />

      <div className="min-h-screen bg-gradient-pattern">
        <AppHeader />
        <main className="container py-12">
          <section className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 text-transparent bg-clip-text">
              Privacy Policy
            </h1>
            <p className="text-gray-700">
              We collect only the data necessary to operate this website (e.g., basic analytics). We do not sell your
              personal information.
            </p>
            <p className="text-gray-700">
              If you sign in to submit tools, we store your email for submission review and moderation purposes.
            </p>
            <p className="text-gray-700">
              For any privacy inquiries, contact us via this email: contact@workflows.guru.
            </p>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  )
}
