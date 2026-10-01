"use client"

import { useState } from "react"
import { Check, ChevronDown, Filter, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

// These tags should match the ones used in tools.json
const tags = [
  { value: "Python", label: "Python" },
  { value: "Java", label: "Java" },
  { value: "Go", label: "Go" },
  { value: "Node.js", label: "Node.js" },
  { value: "Kubernetes", label: "Kubernetes" },
  { value: "Open Source", label: "Open Source" },
  { value: "Cloud", label: "Cloud" },
  { value: "Data Pipeline", label: "Data Pipeline" },
  { value: "ETL", label: "ETL" },
  { value: "ML", label: "ML" },
  { value: "Microservices", label: "Microservices" },
  { value: "Container", label: "Container" },
  { value: "Low-Code", label: "Low-Code" },
  { value: "Batch Processing", label: "Batch Processing" },
  { value: "Automation", label: "Automation" },
  { value: "CI/CD", label: "CI/CD" },
  { value: "Serverless", label: "Serverless" },
  { value: "AI Agents", label: "AI Agents" },
]

interface TagFilterProps {
  selectedTags: string[]
  onTagToggle: (tag: string) => void
  onClearTags: () => void
}

export default function TagFilter({ selectedTags, onTagToggle, onClearTags }: TagFilterProps) {
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredTags = tags.filter(tag => 
    tag.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tag.value.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleTagClick = (tagValue: string) => {
    onTagToggle(tagValue)
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="gap-1 border-gray-200 bg-white hover:bg-gray-50 rounded-full">
            <Filter className="h-4 w-4 mr-1 text-orange-500" />
            Filter by tags
            {selectedTags.length > 0 && (
              <span className="ml-1 bg-orange-100 text-orange-800 text-xs font-medium px-2 py-0.5 rounded-full">
                {selectedTags.length}
              </span>
            )}
            <ChevronDown className="h-4 w-4 opacity-50 ml-1" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[240px] p-0 rounded-xl border-gray-200 shadow-lg" align="end" sideOffset={8}>
          <div className="p-2">
            <input
              type="text"
              placeholder="Search tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 text-sm border rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div className="max-h-[200px] overflow-y-auto">
            {filteredTags.length === 0 ? (
              <div className="px-4 py-2 text-sm text-gray-500">No tags found</div>
            ) : (
              <div className="space-y-1 px-2 pb-2">
                {filteredTags.map((tag) => {
                  const isSelected = selectedTags.includes(tag.value)
                  return (
                    <div
                      key={tag.value}
                      onClick={() => handleTagClick(tag.value)}
                      className="flex items-center p-2 rounded-md hover:bg-gray-100 cursor-pointer"
                    >
                      <div className={`flex items-center justify-center h-4 w-4 rounded border mr-2 ${
                        isSelected ? 'bg-orange-500 border-orange-500' : 'border-gray-300'
                      }`}>
                        {isSelected && <Check className="h-3 w-3 text-white" />}
                      </div>
                      <span className="text-sm">{tag.label}</span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
          {selectedTags.length > 0 && (
            <div className="border-t border-gray-100 p-2">
              <button
                onClick={(e) => {
                  e.preventDefault()
                  onClearTags()
                  setSearchQuery("")
                }}
                className="w-full text-left px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-md flex items-center"
              >
                <X className="h-4 w-4 mr-2" />
                Clear all filters
              </button>
            </div>
          )}
        </PopoverContent>
      </Popover>

      {selectedTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {selectedTags.map((tagValue) => {
            const tag = tags.find(t => t.value === tagValue)
            if (!tag) return null
            return (
              <div
                key={tag.value}
                className="flex items-center gap-1 bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100 px-2 py-1 rounded-full text-sm"
              >
                {tag.label}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onTagToggle(tag.value)
                  }}
                  className="ml-1 rounded-full hover:bg-orange-200 p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
