import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import { ArrowLeft, GitCompare, Check, X, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import AppHeader from "@/components/app-header"
import SiteFooter from "@/components/site-footer"
import Seo from "@/components/seo"
import { toolSlug } from "@/lib/site"
import { getToolData, ToolDetails } from "@/utils/getToolData"
import tools from "@/data/tools.json"
import comparisonData from "@/data/comparison.json"

interface ComparisonFeature {
  id: string
  functionality: string
  whyNeeded: string
  mandatory: string
  tools: Record<string, string>
}



function getStatusIcon(status: string) {
  switch (status) {
    case "yes":
      return <Check className="h-4 w-4 text-green-600" />
    case "partial":
      return <AlertTriangle className="h-4 w-4 text-yellow-600" />
    case "no":
      return <X className="h-4 w-4 text-red-600" />
    case "depends":
      return <Badge variant="outline" className="text-xs">Depends</Badge>
    case "optional":
      return <Badge variant="outline" className="text-xs">Optional</Badge>
    case "recommended":
      return <Badge variant="outline" className="text-xs">Recommended</Badge>
    default:
      return <span className="text-xs">-</span>
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case "yes":
      return "text-green-600 bg-green-50"
    case "partial":
      return "text-yellow-600 bg-yellow-50"
    case "no":
      return "text-red-600 bg-red-50"
    case "depends":
      return "text-blue-600 bg-blue-50"
    case "optional":
      return "text-gray-600 bg-gray-50"
    case "recommended":
      return "text-purple-600 bg-purple-50"
    default:
      return "text-gray-500 bg-gray-50"
  }
}

export default function ComparePage() {
  const router = useRouter()
  const [tool1, setTool1] = useState<string>("")
  const [tool2, setTool2] = useState<string>("")
  const [showComparison, setShowComparison] = useState(false)
  const [tool1Details, setTool1Details] = useState<ToolDetails | null>(null)
  const [tool2Details, setTool2Details] = useState<ToolDetails | null>(null)

  const availableTools = tools
    .filter(tool => tool.allow_compare !== false)
    .map(tool => ({
      id: tool.id,
      name: tool.name,
      slug: toolSlug(tool.name)
    }))

  const handleTool1Change = (value: string) => {
    setTool1(value)
    if (value === tool2) {
      setTool2("")
    }
    setShowComparison(false)
  }

  const handleTool2Change = (value: string) => {
    setTool2(value)
    if (value === tool1) {
      setTool1("")
    }
    setShowComparison(false)
  }

  const handleStartComparison = () => {
    if (tool1 && tool2 && tool1 !== tool2) {
      router.push(`/compare/${[tool1, tool2].sort().join("-vs-")}`)
    }
  }

  const allComparisons = availableTools.flatMap((t1, i) =>
    availableTools.slice(i + 1).map((t2) => {
      const [first, second] = [t1, t2].sort((x, y) => x.slug.localeCompare(y.slug))
      return { slug: `${first.slug}-vs-${second.slug}`, label: `${first.name} vs ${second.name}` }
    })
  )

  const getToolComparisonStatus = (feature: ComparisonFeature, toolSlug: string): "yes" | "partial" | "no" | "depends" | "optional" | "recommended" => {
    const status = feature.tools[toolSlug] || "no"
    return status as "yes" | "partial" | "no" | "depends" | "optional" | "recommended"
  }

  const filteredTools1 = availableTools.filter(tool => tool.slug !== tool2)
  const filteredTools2 = availableTools.filter(tool => tool.slug !== tool1)

  return (
    <>
      <Seo
        title="Compare Workflow Orchestration Tools Side by Side | FlowHub"
        description="Compare workflow orchestration tools like Airflow, Prefect, Dagster, Temporal and n8n side by side across 26 features to find the best fit for your needs."
        path="/compare"
      />

      <div className="min-h-screen bg-gray-50">
        <AppHeader />
        
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full">
                  <GitCompare className="h-8 w-8 text-white" />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Compare Workflow Tools
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Select two workflow orchestration tools to compare their features, capabilities, and find the best fit for your use case.
              </p>
            </div>
          </div>

          {!showComparison ? (
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle>Select Tools to Compare</CardTitle>
                <CardDescription>
                  Choose two different workflow tools to see a detailed comparison
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">First Tool</label>
                    <Select value={tool1} onValueChange={handleTool1Change}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select first tool" />
                      </SelectTrigger>
                      <SelectContent>
                        {filteredTools1.map((tool) => (
                          <SelectItem key={tool.id} value={tool.slug}>
                            {tool.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Second Tool</label>
                    <Select value={tool2} onValueChange={handleTool2Change}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select second tool" />
                      </SelectTrigger>
                      <SelectContent>
                        {filteredTools2.map((tool) => (
                          <SelectItem key={tool.id} value={tool.slug}>
                            {tool.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex justify-center pt-4">
                  <Button 
                    onClick={handleStartComparison}
                    disabled={!tool1 || !tool2 || tool1 === tool2}
                    className="px-8 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
                    <GitCompare className="h-4 w-4 mr-2" />
                    Start Comparing
                  </Button>
                </div>

                {tool1 && tool2 && tool1 === tool2 && (
                  <p className="text-sm text-red-600 text-center">
                    Please select two different tools to compare.
                  </p>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl">
                        {tool1Details?.name || tool1} vs {tool2Details?.name || tool2}
                      </CardTitle>
                      <CardDescription className="space-y-2">
                        <span className="block">
                          <Link href={`/tool/${tool1}`} className="font-semibold text-blue-600 hover:text-blue-800">
                            {tool1Details?.name || tool1}
                          </Link>
                          {tool1Details?.description ? `: ${tool1Details.description}` : null}
                        </span>
                        <span className="block">
                          <Link href={`/tool/${tool2}`} className="font-semibold text-blue-600 hover:text-blue-800">
                            {tool2Details?.name || tool2}
                          </Link>
                          {tool2Details?.description ? `: ${tool2Details.description}` : null}
                        </span>
                      </CardDescription>
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setShowComparison(false)
                        router.push('/compare', undefined, { shallow: true })
                      }}
                    >
                      Change Tools
                    </Button>
                  </div>
                </CardHeader>
              </Card>

              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Functionality
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Why it's needed
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Mandatory<span className="text-blue-600 ml-1">*</span>
                        </th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {tool1Details?.name || tool1}
                        </th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {tool2Details?.name || tool2}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {comparisonData.features.map((feature, index) => {
                        const tool1Status = getToolComparisonStatus(feature, tool1)
                        const tool2Status = getToolComparisonStatus(feature, tool2)

                        return (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {feature.functionality}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                              {feature.whyNeeded}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                              {feature.mandatory}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-center">
                              <div className={`inline-flex items-center justify-center p-2 rounded-full ${getStatusColor(tool1Status)}`}>
                                {getStatusIcon(tool1Status)}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-center">
                              <div className={`inline-flex items-center justify-center p-2 rounded-full ${getStatusColor(tool2Status)}`}>
                                {getStatusIcon(tool2Status)}
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-center">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setShowComparison(false)
                    router.push('/compare', undefined, { shallow: true })
                  }}
                  className="mr-4"
                >
                  Compare Different Tools
                </Button>
                <Link href="/submit">
                  <Button>
                    Submit a New Tool
                  </Button>
                </Link>
              </div>

              <div className="text-center mt-8 pt-6 border-t border-gray-200 space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-2xl mx-auto">
                  <p className="text-sm text-blue-800">
                    <span className="font-semibold text-blue-600">*</span> To be considered a full-fledged/complete workflow orchestration tool, the tool must implement features marked as mandatory according to our assessment.
                  </p>
                </div>
                
                <p className="text-sm text-gray-600">
                  If you notice any inaccuracies in this comparison or have feedback, please contact us at{" "}
                  <a 
                    href="mailto:contact@workflows.guru" 
                    className="text-blue-600 hover:text-blue-800 font-medium underline"
                  >
                    contact@workflows.guru
                  </a>
                </p>
              </div>
            </div>
          )}

          <section className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">All workflow tool comparisons</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {allComparisons.map((c) => (
                <li key={c.slug}>
                  <Link href={`/compare/${c.slug}`} className="text-sm text-blue-600 hover:text-blue-800">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <SiteFooter />
      </div>
    </>
  )
}
