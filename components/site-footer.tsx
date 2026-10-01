import Link from "next/link"
import tools from "@/data/tools.json"
import { toolSlug } from "@/lib/site"

const linkClass = "text-gray-500 hover:text-orange-600 transition-colors"
const headingClass = "text-sm font-semibold text-gray-900"

export default function SiteFooter() {
  const sortedTools = [...tools].sort((a, b) => a.name.localeCompare(b.name))

  return (
    <footer className="relative z-10 mt-20 border-t border-gray-200 bg-white">
      <div className="container py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-pink-500 shadow-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                  <path d="M13 5v14" />
                </svg>
              </div>
              <span className="text-lg font-semibold text-gray-900">FlowHub</span>
            </Link>
            <p className="max-w-xs text-sm leading-6 text-gray-500">
              An independent directory of workflow orchestration engines, with feature-by-feature comparisons to help you
              pick the right tool.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className={headingClass}>Directory</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className={linkClass}>
                  All Tools
                </Link>
              </li>
              <li>
                <Link href="/categories" className={linkClass}>
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/compare" className={linkClass}>
                  Compare Tools
                </Link>
              </li>
              <li>
                <Link href="/submit" className={linkClass}>
                  Submit a Tool
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className={headingClass}>About</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/mission" className={linkClass}>
                  Our Mission
                </Link>
              </li>
              <li>
                <Link href="/privacy" className={linkClass}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a href="https://www.workflows.guru/tutorials" className={linkClass}>
                  Guides
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className={headingClass}>Community</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="https://github.com/workflows-guru" className={linkClass} rel="noopener">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://bsky.app/profile/workflows.guru" className={linkClass} rel="noopener">
                  Bluesky
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-100 pt-10">
          <h3 className={`${headingClass} mb-4`}>Workflow orchestration tools</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {sortedTools.map((tool) => (
              <li key={tool.id} className="truncate">
                <Link href={`/tool/${toolSlug(tool.name)}`} className={linkClass}>
                  {tool.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-gray-100 pt-8 text-sm text-gray-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} FlowHub. All rights reserved.</p>
          <p>
            Made by{" "}
            <a href="https://www.workflows.guru" target="_blank" rel="noopener" className="text-gray-700 hover:text-orange-600 transition-colors">
              Workflows Guru
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
