import tools from "@/data/tools_details.json"

export type ToolsMap = typeof tools
export type ToolDetails = ToolsMap[keyof ToolsMap]

export function getToolData(): ToolsMap {
  return tools
}

export function getToolBySlug(slug: string): ToolDetails | null {
  const map = getToolData() as Record<string, ToolDetails | undefined>
  return map[slug] ?? null
}
