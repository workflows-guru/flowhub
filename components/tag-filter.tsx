"use client"

import { useState } from "react"
import { Check, ChevronDown, Filter } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const tags = [
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "go", label: "Go" },
  { value: "node-js", label: "Node.js" },
  { value: "kubernetes", label: "Kubernetes" },
  { value: "open-source", label: "Open Source" },
  { value: "cloud", label: "Cloud" },
  { value: "data-pipeline", label: "Data Pipeline" },
  { value: "etl", label: "ETL" },
  { value: "ml", label: "ML" },
  { value: "microservices", label: "Microservices" },
  { value: "container", label: "Container" },
  { value: "low-code", label: "Low-Code" },
  { value: "batch-processing", label: "Batch Processing" },
  { value: "automation", label: "Automation" },
]

export default function TagFilter() {
  const [open, setOpen] = useState(false)
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const toggleTag = (value: string) => {
    setSelectedTags((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]))
  }

  const clearTags = () => setSelectedTags([])

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="gap-1 border-gray-200 bg-white hover:bg-gray-50 rounded-full">
            <Filter className="h-4 w-4 mr-1 text-orange-500" />
            Filter by tags
            <ChevronDown className="h-4 w-4 opacity-50 ml-1" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[240px] p-0 rounded-xl border-gray-200 shadow-lg" align="end">
          <Command>
            <CommandInput placeholder="Search tags..." className="rounded-t-xl" />
            <CommandList className="max-h-[300px]">
              <CommandEmpty>No tags found.</CommandEmpty>
              <CommandGroup>
                {tags.map((tag) => (
                  <CommandItem
                    key={tag.value}
                    onSelect={() => toggleTag(tag.value)}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <div
                      className={`flex h-4 w-4 items-center justify-center rounded-sm ${
                        selectedTags.includes(tag.value)
                          ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white"
                          : "border border-gray-200"
                      }`}
                    >
                      {selectedTags.includes(tag.value) && <Check className="h-3 w-3" />}
                    </div>
                    <span>{tag.label}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {selectedTags.length > 0 && (
        <>
          <div className="flex flex-wrap gap-1">
            {selectedTags.map((tagValue) => (
              <Badge
                key={tagValue}
                className="bg-orange-100 text-orange-600 hover:bg-orange-200 border-none gap-1 px-2 py-1 rounded-full"
              >
                {tags.find((t) => t.value === tagValue)?.label}
                <button
                  className="ml-1 rounded-full outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2"
                  onClick={() => toggleTag(tagValue)}
                >
                  <span className="sr-only">Remove</span>
                  <span className="text-xs">✕</span>
                </button>
              </Badge>
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs text-orange-600 hover:text-orange-700 hover:bg-orange-50"
            onClick={clearTags}
          >
            Clear
          </Button>
        </>
      )}
    </div>
  )
}
