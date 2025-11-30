
# FlowHub — Workflow Orchestration Tools Repository

Discover and compare the best workflow orchestration tools for data pipelines, automation, and agentic AI use cases. This Next.js web app lets you browse tools by category, search across rich metadata, view detailed pages, and submit new tools for review.

## Features

- **Home and search**
  Browse featured/trending tools, filter by tags, and search across rich fields.
- **Categories**
  Explore tools grouped by domain (Data Pipelines, Low-Code, Kubernetes, etc.).
- **Tool details**
  Rich pages with descriptions, features, pros/cons, install and quick start snippets, and links.
- **Submission**
  Authenticated users can submit new tools via a multi-step form; submissions are saved to Supabase.

## Tech Stack

- **Framework**: Next.js (Pages Router primarily; some App Router scaffolding exists)
- **Language**: TypeScript + React 19
- **UI**: TailwindCSS, shadcn/ui, Radix UI, lucide-react
- **Auth**: next-auth with Google provider (JWT)
- **Data**: Local JSON (data/) for catalog; Supabase for new submissions
- **Deployment**: Optimized for Vercel (image optimization currently disabled)


## Data Model

- **data/tools.json** (array for listing)
  - id, name, description, tags[], stars, image, featured, trending, category
- **data/tools_details.json** (object keyed by slug for details)
  - slug, name, description, longDescription, logo/image, tags[]
  - stars, forks, watchers, contributors
  - license, language, firstRelease, latestRelease, category
  - website, github, documentation
  - features[], pros[], cons[], alternatives[], installation, quickStart

## Data Flow

- **Home (pages/index.tsx)**
  - Loads `getTools()` to render cards.
  - Debounced search calls `/api/search-tools?q=…`, which uses [searchToolsDetails()](cci:1://file:///Users/abdesslemamri/workflow-tools/utils/toolsDetails.ts:48:0-70:1) to scan rich fields and maps to card shape.
- **Categories (pages/categories/[slug].tsx)**
  - [getServerSideProps](cci:1://file:///Users/abdesslemamri/workflow-tools/pages/categories/%5Bslug%5D.tsx:377:0-395:1) uses `getAllCategories()` + `getToolsByCategory(slug)` to render a filtered listing.
- **Tool detail (pages/tool/[slug].tsx)**
  - [getToolBySlug(slug)](cci:1://file:///Users/abdesslemamri/workflow-tools/utils/getToolData.ts:9:0-12:1) returns the rich details used across tabs.
- **Submission (pages/submit.tsx)**
  - Auth-gated multi-step form; POSTs to `/api/submit-tool`.
  - API validates session, builds a payload, and inserts into Supabase table `tools_submissions`.

## API Endpoints

- `GET /api/search-tools?q=...`
  - Returns matches from [tools_details.json](cci:7://file:///Users/abdesslemamri/workflow-tools/data/tools_details.json:0:0-0:0) across fields: name, description, longDescription, tags, features, pros, cons.
- `POST /api/submit-tool`
  - Requires authenticated session (Google). Persists submission in Supabase using a service role key on the server.

## Authentication

- **next-auth** with Google provider.
- Session strategy: JWT.
- Sign-in page: redirects to `/submit` for login prompt and flow.

Required environment variables:

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `NEXTAUTH_SECRET`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Store them in [.env.local](cci:7://file:///Users/abdesslemamri/workflow-tools/.env.local:0:0-0:0) (local dev) and your deployment provider.

## Local Development

- Prerequisites: Node 18+
- Install dependencies:
  - `npm install`
- Configure env vars in [.env.local](cci:7://file:///Users/abdesslemamri/workflow-tools/.env.local:0:0-0:0) (see above).
- Start dev server:
  - `npm run dev`
- Open http://localhost:3000

## Deployment Notes

- Vercel-friendly. Ensure env vars are configured in the deployment environment.
- Current Next.js config:
  - `eslint.ignoreDuringBuilds = true`
  - `typescript.ignoreBuildErrors = true`
  - `images.unoptimized = true`
- Consider tightening these for production.

## Recommendations / Improvements

- **Router unification**
  Choose Pages Router (current source of truth) or plan a migration to App Router.
- **Data normalization**
  Standardize category slugs vs display names to avoid casing/slug mismatches.
- **Search API shape**
  Ensure the endpoint returns consistent card schema (image/logo fields) to simplify UI.
- **Validation & security**
  Validate submission payloads on the server (e.g., zod) and add rate limiting if public.
- **Quality gates**
  Re-enable ESLint/TypeScript build checks in CI for better safety.
- **Package manager**
  Both [package-lock.json](cci:7://file:///Users/abdesslemamri/workflow-tools/package-lock.json:0:0-0:0) and [pnpm-lock.yaml](cci:7://file:///Users/abdesslemamri/workflow-tools/pnpm-lock.yaml:0:0-0:0) exist. Standardize on one.
- **Images**
  Re-enable Next Image optimization with appropriate remote patterns if needed.

## License

This repository may include third-party logos/names for identification. Add your chosen license (e.g., MIT) if applicable.
