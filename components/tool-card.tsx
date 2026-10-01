import Image from "next/image"
import Link from "next/link"
import { Star, TrendingUp, ArrowRight } from "lucide-react"
import { toolSlug } from "@/lib/site"

interface ToolCardProps {
  name: string
  description: string
  tags: string[]
  stars: number | string
  image: string
  trending?: boolean
  featured?: boolean
}

export default function ToolCard({ name, description, tags, stars, image, trending = false, featured = false }: ToolCardProps) {
  const slug = toolSlug(name)
  const starCount = Number(stars)

  return (
    <Link
      href={`/tool/${slug}`}
      className="group relative flex h-full flex-col rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-lg"
    >
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-white p-1.5">
          <Image src={image || "/placeholder.svg"} alt={`${name} logo`} width={40} height={40} className="h-full w-full object-contain" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-gray-900 transition-colors group-hover:text-orange-600">{name}</h3>
          <div className="mt-0.5 flex items-center gap-1 text-sm text-gray-500">
            {Number.isFinite(starCount) && starCount > 0 ? (
              <>
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span>{starCount.toLocaleString()}</span>
              </>
            ) : (
              <span>Managed service</span>
            )}
          </div>
        </div>
        {(featured || trending) && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-xs font-medium text-orange-700">
            {featured ? <Star className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}
            {featured ? "Featured" : "Trending"}
          </span>
        )}
      </div>

      <p className="mb-4 line-clamp-3 text-sm leading-6 text-gray-600">{description}</p>

      <div className="mt-auto flex flex-wrap gap-1.5">
        {tags.slice(0, 3).map((tag) => (
          <span key={tag} className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 text-sm font-medium text-gray-700">
        <span className="transition-colors group-hover:text-orange-600">View details</span>
        <ArrowRight className="h-4 w-4 text-gray-400 transition-all group-hover:translate-x-0.5 group-hover:text-orange-500" />
      </div>
    </Link>
  )
}
