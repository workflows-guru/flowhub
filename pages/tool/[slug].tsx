"use client"

import { useState } from "react"
import Head from "next/head"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/router"
import {
  Search,
  Star,
  ChevronRight,
  ArrowLeft,
  ExternalLink,
  Github,
  Users,
  Code,
  BookOpen,
  Heart,
  Share2,
  TrendingUp,
  CheckCircle,
  XCircle,
  Copy,
  Eye,
  GitFork,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Mock data - in a real app, this would come from an API or database
const getToolData = (slug: string) => {
  const tools = {
    airflow: {
      name: "Apache Airflow",
      slug: "airflow",
      description:
        "Apache Airflow is an open-source platform to programmatically author, schedule, and monitor workflows. It allows you to define workflows as code, making them more maintainable, versionable, testable, and collaborative.",
      longDescription:
        "Apache Airflow is a platform created by the community to programmatically author, schedule and monitor workflows. Airflow has a rich user interface which makes it easy to visualize pipelines running in production, monitor progress, and troubleshoot issues when needed. When workflows are defined as code, they become more maintainable, versionable, testable, and collaborative.",
      image: "/placeholder.svg?height=120&width=120",
      logo: "/placeholder.svg?height=80&width=80",
      tags: ["Python", "Open Source", "Data Pipeline", "ETL", "Scheduling", "Apache"],
      stars: 28500,
      forks: 12300,
      watchers: 1200,
      contributors: 2800,
      license: "Apache 2.0",
      language: "Python",
      firstRelease: "2015-06-17",
      latestRelease: "2.8.1",
      website: "https://airflow.apache.org",
      github: "https://github.com/apache/airflow",
      documentation: "https://airflow.apache.org/docs/",
      category: "Data Pipelines",
      trending: true,
      featured: true,
      maintainer: "Apache Software Foundation",
      usedBy: ["Airbnb", "Lyft", "Twitter", "Adobe", "PayPal", "Slack"],
      features: [
        "Dynamic pipeline generation",
        "Extensible through plugins",
        "Elegant web UI",
        "Scalable execution",
        "Rich scheduling capabilities",
        "Monitoring and alerting",
      ],
      pros: [
        "Mature and stable platform",
        "Large community and ecosystem",
        "Extensive plugin library",
        "Rich web interface",
        "Python-based configuration",
        "Strong monitoring capabilities",
      ],
      cons: [
        "Steep learning curve",
        "Resource intensive",
        "Complex setup for beginners",
        "Limited real-time processing",
      ],
      alternatives: ["Prefect", "Dagster", "Luigi", "Argo Workflows"],
      installation: `# Install using pip
pip install apache-airflow

# Initialize the database
airflow db init

# Create a user
airflow users create \\
    --username admin \\
    --firstname Peter \\
    --lastname Parker \\
    --role Admin \\
    --email spiderman@superhero.org

# Start the web server
airflow webserver --port 8080

# Start the scheduler
airflow scheduler`,
      quickStart: `from datetime import datetime, timedelta
from airflow import DAG
from airflow.operators.bash import BashOperator

default_args = {
    'owner': 'airflow',
    'depends_on_past': False,
    'start_date': datetime(2023, 1, 1),
    'email_on_failure': False,
    'email_on_retry': False,
    'retries': 1,
    'retry_delay': timedelta(minutes=5),
}

dag = DAG(
    'hello_world',
    default_args=default_args,
    description='A simple tutorial DAG',
    schedule_interval=timedelta(days=1),
    catchup=False,
)

t1 = BashOperator(
    task_id='print_date',
    bash_command='date',
    dag=dag,
)

t2 = BashOperator(
    task_id='sleep',
    depends_on_past=False,
    bash_command='sleep 5',
    dag=dag,
)

t1 >> t2`,
    },
    luigi: {
      name: "Apache Luigi",
      slug: "luigi",
      description:
        "Apache Airflow is an open-source platform to programmatically author, schedule, and monitor workflows. It allows you to define workflows as code, making them more maintainable, versionable, testable, and collaborative.",
      longDescription:
        "Apache Airflow is a platform created by the community to programmatically author, schedule and monitor workflows. Airflow has a rich user interface which makes it easy to visualize pipelines running in production, monitor progress, and troubleshoot issues when needed. When workflows are defined as code, they become more maintainable, versionable, testable, and collaborative.",
      image: "/placeholder.svg?height=120&width=120",
      logo: "/placeholder.svg?height=80&width=80",
      tags: ["Python", "Open Source", "Data Pipeline", "ETL", "Scheduling", "Apache"],
      stars: 28500,
      forks: 12300,
      watchers: 1200,
      contributors: 2800,
      license: "Apache 2.0",
      language: "Python",
      firstRelease: "2015-06-17",
      latestRelease: "2.8.1",
      website: "https://airflow.apache.org",
      github: "https://github.com/apache/airflow",
      documentation: "https://airflow.apache.org/docs/",
      category: "Data Pipelines",
      trending: true,
      featured: true,
      maintainer: "Apache Software Foundation",
      usedBy: ["Airbnb", "Lyft", "Twitter", "Adobe", "PayPal", "Slack"],
      features: [
        "Dynamic pipeline generation",
        "Extensible through plugins",
        "Elegant web UI",
        "Scalable execution",
        "Rich scheduling capabilities",
        "Monitoring and alerting",
      ],
      pros: [
        "Mature and stable platform",
        "Large community and ecosystem",
        "Extensive plugin library",
        "Rich web interface",
        "Python-based configuration",
        "Strong monitoring capabilities",
      ],
      cons: [
        "Steep learning curve",
        "Resource intensive",
        "Complex setup for beginners",
        "Limited real-time processing",
      ],
      alternatives: ["Prefect", "Dagster", "Luigi", "Argo Workflows"],
      installation: `# Install using pip
pip install apache-airflow

# Initialize the database
airflow db init

# Create a user
airflow users create \\
    --username admin \\
    --firstname Peter \\
    --lastname Parker \\
    --role Admin \\
    --email spiderman@superhero.org

# Start the web server
airflow webserver --port 8080

# Start the scheduler
airflow scheduler`,
      quickStart: `from datetime import datetime, timedelta
from airflow import DAG
from airflow.operators.bash import BashOperator

default_args = {
    'owner': 'airflow',
    'depends_on_past': False,
    'start_date': datetime(2023, 1, 1),
    'email_on_failure': False,
    'email_on_retry': False,
    'retries': 1,
    'retry_delay': timedelta(minutes=5),
}

dag = DAG(
    'hello_world',
    default_args=default_args,
    description='A simple tutorial DAG',
    schedule_interval=timedelta(days=1),
    catchup=False,
)

t1 = BashOperator(
    task_id='print_date',
    bash_command='date',
    dag=dag,
)

t2 = BashOperator(
    task_id='sleep',
    depends_on_past=False,
    bash_command='sleep 5',
    dag=dag,
)

t1 >> t2`,
    },
    // Add more tools here...
  }

  return tools[slug] || null
}

export default function ToolDetail() {
  const router = useRouter()
  const { slug } = router.query
  const [activeTab, setActiveTab] = useState("overview")
  const [isBookmarked, setIsBookmarked] = useState(false)

  const tool = getToolData(slug as string)

  if (!tool) {
    return (
      <div className="min-h-screen bg-gradient-pattern flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Tool not found</h1>
          <Link href="/" className="text-orange-500 hover:text-orange-600">
            Return to home
          </Link>
        </div>
      </div>
    )
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <>
      <Head>
        <title>{tool.name} - FlowHub</title>
        <meta name="description" content={tool.description} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-pattern">
        {/* Decorative elements */}
        <div className="fixed -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-30 z-0"></div>
        <div className="fixed top-1/3 -left-24 w-72 h-72 bg-gradient-to-tr from-blue-200 to-teal-200 rounded-full blur-3xl opacity-20 z-0"></div>

        <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md">
          <div className="container flex h-16 items-center justify-between">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center space-x-2">
                <div className="relative w-8 h-8 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                    <path d="M13 5v14" />
                  </svg>
                </div>
                <span className="inline-block font-bold text-xl bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                  FlowHub
                </span>
              </Link>
              <nav className="hidden md:flex gap-6">
                <Link
                  href="/"
                  className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="#"
                  className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Browse
                </Link>
                <Link
                  href="/categories"
                  className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Categories
                </Link>
                <Link
                  href="#"
                  className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Submit
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-full max-w-sm md:max-w-md lg:max-w-lg">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Search workflow tools..."
                  className="w-full rounded-full border border-gray-200 bg-white/70 pl-10 pr-4 h-10 backdrop-blur-sm focus:border-orange-300 focus:ring focus:ring-orange-200 transition-all"
                />
              </div>
              <Button
                variant="default"
                size="sm"
                className="hidden md:flex rounded-full px-4 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Sign In
              </Button>
            </div>
          </div>
        </header>

        <main className="container py-10 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-8">
            <Link href="/" className="text-gray-500 hover:text-orange-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <Link href="/categories" className="text-gray-500 hover:text-orange-600 transition-colors">
              Categories
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <Link
              href={`/category/${tool.category.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-gray-500 hover:text-orange-600 transition-colors"
            >
              {tool.category}
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-900 font-medium">{tool.name}</span>
          </div>

          {/* Back Button */}
          <div className="flex items-center gap-3 mb-8">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.back()}
              className="flex items-center gap-2 rounded-full"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </div>

          {/* Hero Section */}
          <section className="mb-12">
            <div className="rounded-3xl overflow-hidden border border-gray-100 bg-white/50 backdrop-blur-sm shadow-xl">
              <div className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <div className="flex items-start gap-6 mb-6">
                      <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-gray-100 flex items-center justify-center shadow-md">
                        <Image
                          src={tool.logo || "/placeholder.svg"}
                          alt={tool.name}
                          width={80}
                          height={80}
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 text-transparent bg-clip-text">
                            {tool.name}
                          </h1>
                          {tool.trending && (
                            <Badge className="bg-orange-100 text-orange-600 hover:bg-orange-200 border-none">
                              <TrendingUp className="h-3.5 w-3.5 mr-1" />
                              Trending
                            </Badge>
                          )}
                          {tool.featured && (
                            <Badge className="bg-blue-100 text-blue-600 hover:bg-blue-200 border-none">
                              <Star className="h-3.5 w-3.5 mr-1" />
                              Featured
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-600 text-lg mb-4">{tool.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {tool.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="bg-gray-100 text-gray-700 hover:bg-gray-200 border-none"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <Button className="rounded-full px-6 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition-all duration-300 shadow-md hover:shadow-lg">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Visit Website
                      </Button>
                      <Button variant="outline" className="rounded-full px-6 bg-transparent">
                        <Github className="h-4 w-4 mr-2" />
                        View on GitHub
                      </Button>
                      <Button
                        variant="outline"
                        className={`rounded-full px-6 ${isBookmarked ? "bg-red-50 border-red-200 text-red-600" : ""}`}
                        onClick={() => setIsBookmarked(!isBookmarked)}
                      >
                        <Heart className={`h-4 w-4 mr-2 ${isBookmarked ? "fill-red-500 text-red-500" : ""}`} />
                        {isBookmarked ? "Bookmarked" : "Bookmark"}
                      </Button>
                      <Button variant="outline" className="rounded-full px-6 bg-transparent">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>

                  <div className="md:w-1/3">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-gray-100">
                        <div className="flex items-center justify-center mb-2">
                          <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{tool.stars.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">Stars</div>
                      </div>
                      <div className="text-center p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-gray-100">
                        <div className="flex items-center justify-center mb-2">
                          <GitFork className="h-5 w-5 text-blue-500" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{tool.forks.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">Forks</div>
                      </div>
                      <div className="text-center p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-gray-100">
                        <div className="flex items-center justify-center mb-2">
                          <Eye className="h-5 w-5 text-green-500" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{tool.watchers.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">Watchers</div>
                      </div>
                      <div className="text-center p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-gray-100">
                        <div className="flex items-center justify-center mb-2">
                          <Users className="h-5 w-5 text-purple-500" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{tool.contributors.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">Contributors</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Content Tabs */}
          <section>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5 rounded-full bg-white/70 backdrop-blur-sm border border-gray-200">
                <TabsTrigger value="overview" className="rounded-full">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="installation" className="rounded-full">
                  Installation
                </TabsTrigger>
                <TabsTrigger value="quickstart" className="rounded-full">
                  Quick Start
                </TabsTrigger>
                <TabsTrigger value="features" className="rounded-full">
                  Features
                </TabsTrigger>
                <TabsTrigger value="alternatives" className="rounded-full">
                  Alternatives
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    <Card className="border-gray-100 shadow-sm">
                      <CardHeader>
                        <CardTitle>About {tool.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 leading-relaxed">{tool.longDescription}</p>
                      </CardContent>
                    </Card>

                    <Card className="border-gray-100 shadow-sm">
                      <CardHeader>
                        <CardTitle>Key Features</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {tool.features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-3">
                              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="border-gray-100 shadow-sm">
                        <CardHeader>
                          <CardTitle className="text-green-600">Pros</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {tool.pros.map((pro, index) => (
                              <div key={index} className="flex items-start gap-3">
                                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                                <span className="text-sm text-gray-700">{pro}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-gray-100 shadow-sm">
                        <CardHeader>
                          <CardTitle className="text-red-600">Cons</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {tool.cons.map((con, index) => (
                              <div key={index} className="flex items-start gap-3">
                                <XCircle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                                <span className="text-sm text-gray-700">{con}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <Card className="border-gray-100 shadow-sm">
                      <CardHeader>
                        <CardTitle>Tool Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Language:</span>
                          <span className="font-medium">{tool.language}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">License:</span>
                          <span className="font-medium">{tool.license}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">First Release:</span>
                          <span className="font-medium">{new Date(tool.firstRelease).getFullYear()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Latest Version:</span>
                          <span className="font-medium">{tool.latestRelease}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Maintainer:</span>
                          <span className="font-medium">{tool.maintainer}</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-gray-100 shadow-sm">
                      <CardHeader>
                        <CardTitle>Used By</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {tool.usedBy.map((company) => (
                            <Badge key={company} className="bg-blue-100 text-blue-600 hover:bg-blue-200 border-none">
                              {company}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-gray-100 shadow-sm">
                      <CardHeader>
                        <CardTitle>Quick Links</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Link
                          href={tool.website}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <ExternalLink className="h-4 w-4 text-gray-500" />
                          <span>Official Website</span>
                        </Link>
                        <Link
                          href={tool.github}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <Github className="h-4 w-4 text-gray-500" />
                          <span>GitHub Repository</span>
                        </Link>
                        <Link
                          href={tool.documentation}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <BookOpen className="h-4 w-4 text-gray-500" />
                          <span>Documentation</span>
                        </Link>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="installation" className="mt-8">
                <Card className="border-gray-100 shadow-sm">
                  <CardHeader>
                    <CardTitle>Installation Guide</CardTitle>
                    <CardDescription>Follow these steps to install {tool.name} on your system.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto">
                        <code>{tool.installation}</code>
                      </pre>
                      <Button
                        variant="outline"
                        size="sm"
                        className="absolute top-4 right-4 bg-transparent"
                        onClick={() => copyToClipboard(tool.installation)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="quickstart" className="mt-8">
                <Card className="border-gray-100 shadow-sm">
                  <CardHeader>
                    <CardTitle>Quick Start Example</CardTitle>
                    <CardDescription>Get started with {tool.name} using this simple example.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto">
                        <code>{tool.quickStart}</code>
                      </pre>
                      <Button
                        variant="outline"
                        size="sm"
                        className="absolute top-4 right-4 bg-transparent"
                        onClick={() => copyToClipboard(tool.quickStart)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="features" className="mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tool.features.map((feature, index) => (
                    <Card key={index} className="border-gray-100 shadow-sm">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
                            <CheckCircle className="h-5 w-5 text-white" />
                          </div>
                          <h3 className="font-semibold">{feature}</h3>
                        </div>
                        <p className="text-gray-600 text-sm">
                          This feature provides essential functionality for workflow orchestration and management.
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="alternatives" className="mt-8">
                <Card className="border-gray-100 shadow-sm">
                  <CardHeader>
                    <CardTitle>Alternative Tools</CardTitle>
                    <CardDescription>Other workflow orchestration tools you might want to consider.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {tool.alternatives.map((alternative) => (
                        <Link
                          key={alternative}
                          href={`/tool/${alternative.toLowerCase()}`}
                          className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all"
                        >
                          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                            <Code className="h-5 w-5 text-gray-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">{alternative}</h4>
                            <p className="text-sm text-gray-600">Alternative workflow tool</p>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400 ml-auto" />
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </section>
        </main>

        <footer className="border-t bg-white relative z-10 mt-16">
          <div className="container py-12">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4 mb-8">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                  About
                </h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Our Mission
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Team
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Careers
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                  Resources
                </h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Documentation
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Guides
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Blog
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                  Community
                </h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      GitHub
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Discord
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Twitter
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                  Legal
                </h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-500 hover:text-orange-600 transition-colors">
                      Cookie Policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t pt-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-2">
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
                    >
                      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                      <path d="M13 5v14" />
                    </svg>
                  </div>
                  <span className="font-medium">FlowHub</span>
                </div>
                <p className="text-sm text-gray-500">© {new Date().getFullYear()} FlowHub. All rights reserved.</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
