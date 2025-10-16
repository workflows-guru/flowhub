"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Star, TrendingUp, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ToolCardProps {
  name: string
  description: string
  tags: string[]
  stars: number
  image: string
  trending?: boolean
  featured?: boolean
}

export default function ToolCard({ name, description, tags, stars, image, trending = false, featured = false }: ToolCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  // Convert name to slug for URL
  const slug = name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")

  return (
    <div
      className="group relative rounded-xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {trending && (
        <div className="absolute top-3 right-3 z-10">
          <Badge className="bg-orange-100 text-orange-600 hover:bg-orange-200 border-none px-2 py-0.5 rounded-full">
            <TrendingUp className="h-3 w-3 mr-1" />
            Trending
          </Badge>
        </div>
      )}

      {featured && (
        <div className="absolute top-3 right-3 z-10">
          <Badge className="bg-orange-100 text-orange-600 hover:bg-orange-200 border-none px-2 py-0.5 rounded-full">
            <Star className="h-3 w-3 mr-1" />
            Featured
          </Badge>
        </div>
      )}

      <div className="p-5 flex-1">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-gray-100 flex items-center justify-center">
            <Image src={image || "/placeholder.svg"} alt={name} width={48} height={48} className="object-cover" />
          </div>
          <div>
            <h3 className="font-semibold text-lg group-hover:text-orange-600 transition-colors">{name}</h3>
            <div className="flex items-center text-amber-500 text-sm">
              <Star className="h-3.5 w-3.5 fill-amber-500 mr-1" />
              <span>{stars.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-600 line-clamp-3 min-h-[4.5rem] mb-4">{description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-gray-100 text-gray-700 hover:bg-gray-200 border-none text-xs font-normal"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex border-t border-gray-100">
        <Link
          href={`/tool/${slug}`}
          className="flex-1 py-3 text-center text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-colors flex items-center justify-center"
        >
          Details
        </Link>
        <div className="w-px bg-gray-100" />
        <Link
          href={`/tool/${slug}`}
          className="flex-1 py-3 text-center text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-colors flex items-center justify-center gap-1.5"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <Link href={`/tool/${slug}`} target="_blank">
          <span>Visit</span>
          </Link>
        </Link>
      </div>

      <div
        className={`absolute inset-0 bg-gradient-to-tr from-orange-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}
      ></div>
    </div>
  )
}
