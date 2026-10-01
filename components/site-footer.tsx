import Link from "next/link"
import tools from "@/data/tools.json"
import { toolSlug } from "@/lib/site"

const linkClass = "text-gray-500 hover:text-orange-600 transition-colors"
const headingClass = "text-sm font-semibold bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text"

export default function SiteFooter() {
  return (
    <footer className="border-t bg-white relative z-10 mt-16">
      <div className="container py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5 mb-8">
          <div className="space-y-4 col-span-2">
            <h3 className={headingClass}>Workflow Orchestration Tools</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {tools.map((tool) => (
                <li key={tool.id}>
                  <Link href={`/tool/${toolSlug(tool.name)}`} className={linkClass}>
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className={headingClass}>Directory</h3>
            <ul className="space-y-3 text-sm">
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

        <div className="border-t pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <Link href="/" className="flex items-center gap-2">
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
                  aria-hidden="true"
                >
                  <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                  <path d="M13 5v14" />
                </svg>
              </div>
              <span className="font-medium">FlowHub</span>
            </Link>
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} FlowHub. All rights reserved. By{" "}
              <a href="https://www.workflows.guru" target="_blank" rel="noopener" className="text-orange-600 hover:text-orange-800 transition-colors">
                Workflows Guru
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
