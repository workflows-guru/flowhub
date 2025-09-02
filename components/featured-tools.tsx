"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ArrowRight, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function FeaturedTools() {
  const [activeIndex, setActiveIndex] = useState(0)

  const featuredTools = [
    {
      id: 1,
      name: "Apache Airflow",
      description:
        "A platform to programmatically author, schedule, and monitor workflows. Used by thousands of companies for ETL processes, ML pipelines, and data infrastructure.",
      image: "/placeholder.svg?height=120&width=120",
      tags: ["Python", "Open Source", "Data Pipeline", "ETL", "Scheduling"],
      stars: 28500,
      users: ["Airbnb", "Lyft", "Twitter", "Adobe"],
    },
    {
      id: 2,
      name: "Temporal",
      description:
        "A microservice orchestration platform which enables developers to build scalable applications without sacrificing productivity or reliability.",
      image: "/placeholder.svg?height=120&width=120",
      tags: ["Microservices", "Go", "Java", "TypeScript", "Reliability"],
      stars: 7500,
      users: ["Netflix", "Snap", "Datadog", "Uber"],
    },
    {
      id: 3,
      name: "n8n",
      description:
        "Fair-code licensed workflow automation tool with a focus on providing a self-hostable option with an intuitive UI.",
      image: "/placeholder.svg?height=120&width=120",
      tags: ["Node.js", "Low-Code", "Automation", "Self-Hosted", "API Integration"],
      stars: 32100,
      users: ["Microsoft", "Google", "Notion", "Typeform"],
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % featuredTools.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [featuredTools.length])

  return (
    <div className="relative mt-6 overflow-hidden rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
      <div className="absolute top-0 right-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-primary/20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 h-64 w-64 -translate-x-1/3 translate-y-1/3 rounded-full bg-primary/20 blur-3xl"></div>

      <div className="relative z-10 grid gap-6 p-6 md:grid-cols-[1fr_400px] lg:p-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20 dark:bg-primary/20">Featured</Badge>
            <div className="flex">
              {featuredTools.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 w-8 rounded-full transition-all ${
                    index === activeIndex ? "bg-primary" : "bg-slate-300 dark:bg-slate-700"
                  }`}
                  aria-label={`View featured tool ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <h3 className="text-2xl font-bold md:text-3xl">{featuredTools[activeIndex].name}</h3>

          <p className="text-slate-600 dark:text-slate-300 max-w-xl">{featuredTools[activeIndex].description}</p>

          <div className="flex flex-wrap gap-1.5">
            {featuredTools[activeIndex].tags.map((tag) => (
              <Badge key={tag} variant="outline" className="font-normal">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center text-amber-500">
              <Star className="h-5 w-5 fill-amber-500 mr-1" />
              <span className="font-medium">{featuredTools[activeIndex].stars.toLocaleString()}</span>
            </div>

            <Button className="gap-2 group">
              Explore Tool
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="pt-2">
            <p className="text-sm text-slate-500 dark:text-slate-400">Used by:</p>
            <p className="font-medium">{featuredTools[activeIndex].users.join(", ")}</p>
          </div>
        </div>

        <Card className="overflow-hidden border-none bg-white/50 backdrop-blur-sm dark:bg-slate-900/50">
          <CardContent className="p-6 flex items-center justify-center">
            <div className="relative h-40 w-40">
              <Image
                src={featuredTools[activeIndex].image || "/placeholder.svg"}
                alt={featuredTools[activeIndex].name}
                fill
                className="object-contain"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
