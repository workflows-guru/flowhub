"use client"

import { useState } from "react"
import Head from "next/head"
import Link from "next/link"
import { useRouter } from "next/router"
import {
  Search,
  ChevronRight,
  ArrowLeft,
  Plus,
  X,
  CheckCircle,
  Info,
  Github,
  ExternalLink,
  BookOpen,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useSession, signIn, signOut } from "next-auth/react"

const categories = [
  "Data Pipelines",
  "Microservices",
  "Machine Learning",
  "ETL Tools",
  "Kubernetes",
  "Low-Code",
  "Cloud Native",
  "Automation",
  "Real-time Processing",
  "CI/CD",
  "Batch Processing",
  "Event-Driven",
]

const languages = [
  "Python",
  "Java",
  "JavaScript",
  "TypeScript",
  "Go",
  "Rust",
  "C++",
  "C#",
  "Ruby",
  "PHP",
  "Scala",
  "Kotlin",
  "Swift",
  "Other",
]

const licenses = [
  "MIT",
  "Apache 2.0",
  "GPL v3",
  "BSD 3-Clause",
  "BSD 2-Clause",
  "LGPL",
  "Mozilla Public License 2.0",
  "Eclipse Public License",
  "Proprietary",
  "Other",
]

export default function Submit() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    // Basic Information
    toolName: "",
    shortDescription: "",
    longDescription: "",
    category: "",
    tags: [],

    // Links and Resources
    website: "",
    github: "",
    documentation: "",

    // Technical Details
    language: "",
    license: "",
    firstRelease: "",
    latestVersion: "",

    // Features and Details
    features: [""],
    useCases: [""],
    companies: [""],

    // Submitter Information
    submitterName: "",
    submitterEmail: "",
    submitterRole: "",
    relationship: "",

    // Additional
    logo: null,
    screenshots: [],
    agreeToTerms: false,
    agreeToReview: false,
  })

  const [newTag, setNewTag] = useState("")
  const [errors, setErrors] = useState({})

  const updateFormData = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }))
    }
  }

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      updateFormData("tags", [...formData.tags, newTag.trim()])
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove) => {
    updateFormData(
      "tags",
      formData.tags.filter((tag) => tag !== tagToRemove),
    )
  }

  const addArrayItem = (field) => {
    updateFormData(field, [...formData[field], ""])
  }

  const updateArrayItem = (field, index, value) => {
    const newArray = [...formData[field]]
    newArray[index] = value
    updateFormData(field, newArray)
  }

  const removeArrayItem = (field, index) => {
    updateFormData(
      field,
      formData[field].filter((_, i) => i !== index),
    )
  }

  const validateStep = (step) => {
    const newErrors = {}

    if (step === 1) {
      if (!formData.toolName.trim()) newErrors.toolName = "Tool name is required"
      if (!formData.shortDescription.trim()) newErrors.shortDescription = "Short description is required"
      if (!formData.longDescription.trim()) newErrors.longDescription = "Detailed description is required"
      if (!formData.category) newErrors.category = "Category is required"
      if (formData.tags.length === 0) newErrors.tags = "At least one tag is required"
    }

    if (step === 2) {
      if (!formData.website.trim()) newErrors.website = "Website URL is required"
      if (!formData.github.trim()) newErrors.github = "GitHub repository is required"
      if (!formData.documentation.trim()) newErrors.documentation = "Documentation URL is required"
    }

    if (step === 3) {
      if (!formData.language) newErrors.language = "Primary language is required"
      if (!formData.license) newErrors.license = "License is required"
      if (!formData.latestVersion.trim()) newErrors.latestVersion = "Latest version is required"
    }

    if (step === 4) {
      if (!formData.submitterName.trim()) newErrors.submitterName = "Your name is required"
      if (!formData.submitterEmail.trim()) newErrors.submitterEmail = "Your email is required"
      if (!formData.relationship) newErrors.relationship = "Relationship to tool is required"
      if (!formData.agreeToTerms) newErrors.agreeToTerms = "You must agree to the terms"
      if (!formData.agreeToReview) newErrors.agreeToReview = "You must agree to the review process"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4))
    }
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const handleSubmit = async () => {
    if (!validateStep(4)) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setSubmitSuccess(true)
  }

  // If not authenticated, show sign-in prompt
  if (status !== "loading" && !session) {
    return (
      <>
        <Head>
          <title>Sign In - FlowHub</title>
          <meta name="description" content="Sign in to FlowHub to submit a tool" />
          <link rel="icon" href="/favicon.ico" />
        </Head>

        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 text-transparent bg-clip-text">
              Sign in to continue
            </h1>
            <p className="text-gray-600">You need to sign in before submitting a tool.</p>
            <div>

              <Button
                className="rounded-full px-6 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition-all duration-300 shadow-md hover:shadow-lg"
                onClick={() => signIn("google", { callbackUrl: "/submit" })}
              >
                Sign in with Google
              </Button>

            </div>
          </div>
        </div>
      </>
    )
  }

  if (status === "loading") {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (submitSuccess) {
    return (
      <>
        <Head>
          <title>Submission Successful - FlowHub</title>
          <meta name="description" content="Your tool submission has been received successfully" />
          <link rel="icon" href="/favicon.ico" />
        </Head>

        <div className="min-h-screen">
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
              </div>
            </div>
          </header>

          <main className="container py-20 relative z-10">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="h-10 w-10 text-white" />
              </div>

              <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 text-transparent bg-clip-text">
                Submission Successful!
              </h1>

              <p className="text-gray-600 text-lg mb-8">
                Thank you for submitting <strong>{formData.toolName}</strong> to FlowHub. Our team will review your
                submission and get back to you within 3-5 business days.
              </p>

              <div className="bg-white/50 backdrop-blur-sm rounded-xl border border-gray-100 p-6 mb-8">
                <h3 className="font-semibold mb-4">What happens next?</h3>
                <div className="space-y-3 text-left">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-orange-600 text-sm font-medium">1</span>
                    </div>
                    <p className="text-gray-600">Our team will review your submission for completeness and accuracy</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-orange-600 text-sm font-medium">2</span>
                    </div>
                    <p className="text-gray-600">We may reach out for additional information or clarification</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-orange-600 text-sm font-medium">3</span>
                    </div>
                    <p className="text-gray-600">Once approved, your tool will be published on FlowHub</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => router.push("/")}
                  className="rounded-full px-6 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition-all duration-300"
                >
                  Back to Home
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSubmitSuccess(false)
                    setCurrentStep(1)
                    setFormData({
                      toolName: "",
                      shortDescription: "",
                      longDescription: "",
                      category: "",
                      tags: [],
                      website: "",
                      github: "",
                      documentation: "",
                      language: "",
                      license: "",
                      firstRelease: "",
                      latestVersion: "",
                      features: [""],
                      useCases: [""],
                      companies: [""],
                      submitterName: "",
                      submitterEmail: "",
                      submitterRole: "",
                      relationship: "",
                      logo: null,
                      screenshots: [],
                      agreeToTerms: false,
                      agreeToReview: false,
                    })
                  }}
                  className="rounded-full px-6"
                >
                  Submit Another Tool
                </Button>
              </div>
            </div>
          </main>
        </div>
      </>
    )
  }

  return (
    <>
      <Head>
        <title>Submit a Tool - FlowHub</title>
        <meta name="description" content="Submit your workflow orchestration tool to be featured on FlowHub" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen">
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
                  href="/submit"
                  className="flex items-center text-sm font-medium text-orange-600 transition-colors"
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

              {status === "authenticated" ? (
                <div className="hidden md:flex items-center gap-3">
                  <span className="text-sm text-gray-700">{session?.user?.email}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full"
                    onClick={() => signOut({ callbackUrl: "/" })}
                  >
                    Sign out
                  </Button>
                </div>
              ) : (
                <Button
                  variant="default"
                  size="sm"
                  className="hidden md:flex rounded-full px-4 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition-all duration-300 shadow-md hover:shadow-lg"
                  onClick={() => signIn("google", { callbackUrl: "/submit" })}
                >
                  Sign In with Google
                </Button>
              )}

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
            <span className="text-gray-900 font-medium">Submit Tool</span>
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

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-transparent bg-clip-text">
              Submit Your{" "}
              <span className="bg-gradient-to-r from-orange-600 to-pink-600 text-transparent bg-clip-text">
                Workflow Tool
              </span>
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Share your workflow orchestration tool with the community. Help developers discover and evaluate the best
              tools for their projects.
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex items-center justify-between">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all ${step <= currentStep
                      ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white"
                      : "bg-gray-200 text-gray-500"
                      }`}
                  >
                    {step}
                  </div>
                  {step < 4 && (
                    <div
                      className={`w-full h-1 mx-4 transition-all ${step < currentStep ? "bg-gradient-to-r from-orange-500 to-pink-500" : "bg-gray-200"
                        }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-sm">
              <span className={currentStep >= 1 ? "text-orange-600 font-medium" : "text-gray-500"}>Basic Info</span>
              <span className={currentStep >= 2 ? "text-orange-600 font-medium" : "text-gray-500"}>
                Links & Resources
              </span>
              <span className={currentStep >= 3 ? "text-orange-600 font-medium" : "text-gray-500"}>
                Technical Details
              </span>
              <span className={currentStep >= 4 ? "text-orange-600 font-medium" : "text-gray-500"}>
                Review & Submit
              </span>
            </div>
          </div>

          {/* Form */}
          <div className="max-w-4xl mx-auto">
            <Card className="border-gray-100 shadow-lg">
              <CardContent className="p-8">
                {/* Step 1: Basic Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Basic Information</h2>
                      <p className="text-gray-600">Tell us about your workflow orchestration tool</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <Label htmlFor="toolName">Tool Name *</Label>
                        <Input
                          id="toolName"
                          value={formData.toolName}
                          onChange={(e) => updateFormData("toolName", e.target.value)}
                          placeholder="e.g., Apache Airflow"
                          className={errors.toolName ? "border-red-300" : ""}
                        />
                        {errors.toolName && <p className="text-red-500 text-sm mt-1">{errors.toolName}</p>}
                      </div>

                      <div className="md:col-span-2">
                        <Label htmlFor="shortDescription">Short Description *</Label>
                        <Input
                          id="shortDescription"
                          value={formData.shortDescription}
                          onChange={(e) => updateFormData("shortDescription", e.target.value)}
                          placeholder="Brief one-line description of your tool"
                          className={errors.shortDescription ? "border-red-300" : ""}
                        />
                        {errors.shortDescription && (
                          <p className="text-red-500 text-sm mt-1">{errors.shortDescription}</p>
                        )}
                      </div>

                      <div className="md:col-span-2">
                        <Label htmlFor="longDescription">Detailed Description *</Label>
                        <Textarea
                          id="longDescription"
                          value={formData.longDescription}
                          onChange={(e) => updateFormData("longDescription", e.target.value)}
                          placeholder="Provide a comprehensive description of your tool, its purpose, and key capabilities"
                          rows={4}
                          className={errors.longDescription ? "border-red-300" : ""}
                        />
                        {errors.longDescription && (
                          <p className="text-red-500 text-sm mt-1">{errors.longDescription}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="category">Category *</Label>
                        <Select value={formData.category} onValueChange={(value) => updateFormData("category", value)}>
                          <SelectTrigger className={errors.category ? "border-red-300" : ""}>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
                      </div>

                      <div>
                        <Label>Tags *</Label>
                        <div className="flex gap-2 mb-2">
                          <Input
                            value={newTag}
                            onChange={(e) => setNewTag(e.target.value)}
                            placeholder="Add a tag"
                            onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                          />
                          <Button type="button" onClick={addTag} variant="outline" size="sm">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {formData.tags.map((tag) => (
                            <Badge key={tag} className="bg-orange-100 text-orange-600 hover:bg-orange-200 border-none">
                              {tag}
                              <button
                                type="button"
                                onClick={() => removeTag(tag)}
                                className="ml-2 hover:text-orange-800"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </Badge>
                          ))}
                        </div>
                        {errors.tags && <p className="text-red-500 text-sm mt-1">{errors.tags}</p>}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Links and Resources */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Links & Resources</h2>
                      <p className="text-gray-600">Provide links to your tool's online presence</p>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <Label htmlFor="website">Official Website *</Label>
                        <div className="relative">
                          <ExternalLink className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="website"
                            value={formData.website}
                            onChange={(e) => updateFormData("website", e.target.value)}
                            placeholder="https://your-tool.com"
                            className={`pl-10 ${errors.website ? "border-red-300" : ""}`}
                          />
                        </div>
                        {errors.website && <p className="text-red-500 text-sm mt-1">{errors.website}</p>}
                      </div>

                      <div>
                        <Label htmlFor="github">GitHub Repository *</Label>
                        <div className="relative">
                          <Github className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="github"
                            value={formData.github}
                            onChange={(e) => updateFormData("github", e.target.value)}
                            placeholder="https://github.com/username/repo"
                            className={`pl-10 ${errors.github ? "border-red-300" : ""}`}
                          />
                        </div>
                        {errors.github && <p className="text-red-500 text-sm mt-1">{errors.github}</p>}
                      </div>

                      <div>
                        <Label htmlFor="documentation">Documentation *</Label>
                        <div className="relative">
                          <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="documentation"
                            value={formData.documentation}
                            onChange={(e) => updateFormData("documentation", e.target.value)}
                            placeholder="https://docs.your-tool.com"
                            className={`pl-10 ${errors.documentation ? "border-red-300" : ""}`}
                          />
                        </div>
                        {errors.documentation && <p className="text-red-500 text-sm mt-1">{errors.documentation}</p>}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Technical Details */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Technical Details</h2>
                      <p className="text-gray-600">Technical information about your tool</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="language">Primary Language *</Label>
                        <Select value={formData.language} onValueChange={(value) => updateFormData("language", value)}>
                          <SelectTrigger className={errors.language ? "border-red-300" : ""}>
                            <SelectValue placeholder="Select primary language" />
                          </SelectTrigger>
                          <SelectContent>
                            {languages.map((language) => (
                              <SelectItem key={language} value={language}>
                                {language}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.language && <p className="text-red-500 text-sm mt-1">{errors.language}</p>}
                      </div>

                      <div>
                        <Label htmlFor="license">License *</Label>
                        <Select value={formData.license} onValueChange={(value) => updateFormData("license", value)}>
                          <SelectTrigger className={errors.license ? "border-red-300" : ""}>
                            <SelectValue placeholder="Select license" />
                          </SelectTrigger>
                          <SelectContent>
                            {licenses.map((license) => (
                              <SelectItem key={license} value={license}>
                                {license}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.license && <p className="text-red-500 text-sm mt-1">{errors.license}</p>}
                      </div>

                      <div>
                        <Label htmlFor="firstRelease">First Release Date</Label>
                        <Input
                          id="firstRelease"
                          type="date"
                          value={formData.firstRelease}
                          onChange={(e) => updateFormData("firstRelease", e.target.value)}
                        />
                      </div>

                      <div>
                        <Label htmlFor="latestVersion">Latest Version *</Label>
                        <Input
                          id="latestVersion"
                          value={formData.latestVersion}
                          onChange={(e) => updateFormData("latestVersion", e.target.value)}
                          placeholder="e.g., v2.8.1"
                          className={errors.latestVersion ? "border-red-300" : ""}
                        />
                        {errors.latestVersion && <p className="text-red-500 text-sm mt-1">{errors.latestVersion}</p>}
                      </div>
                    </div>

                    <div>
                      <Label>Key Features</Label>
                      <p className="text-sm text-gray-600 mb-3">List the main features of your tool</p>
                      {formData.features.map((feature, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                          <Input
                            value={feature}
                            onChange={(e) => updateArrayItem("features", index, e.target.value)}
                            placeholder="e.g., Dynamic pipeline generation"
                          />
                          {formData.features.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeArrayItem("features", index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => addArrayItem("features")}
                        className="mt-2"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Feature
                      </Button>
                    </div>

                    <div>
                      <Label>Use Cases</Label>
                      <p className="text-sm text-gray-600 mb-3">What are the main use cases for your tool?</p>
                      {formData.useCases.map((useCase, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                          <Input
                            value={useCase}
                            onChange={(e) => updateArrayItem("useCases", index, e.target.value)}
                            placeholder="e.g., ETL data processing"
                          />
                          {formData.useCases.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeArrayItem("useCases", index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => addArrayItem("useCases")}
                        className="mt-2"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Use Case
                      </Button>
                    </div>

                    <div>
                      <Label>Companies Using This Tool</Label>
                      <p className="text-sm text-gray-600 mb-3">Notable companies or organizations using your tool</p>
                      {formData.companies.map((company, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                          <Input
                            value={company}
                            onChange={(e) => updateArrayItem("companies", index, e.target.value)}
                            placeholder="e.g., Netflix"
                          />
                          {formData.companies.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeArrayItem("companies", index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => addArrayItem("companies")}
                        className="mt-2"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Company
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 4: Review and Submit */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Review & Submit</h2>
                      <p className="text-gray-600">Review your submission and provide your contact information</p>
                    </div>

                    {/* Submitter Information */}
                    <Card className="border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-lg">Your Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="submitterName">Your Name *</Label>
                            <Input
                              id="submitterName"
                              value={formData.submitterName}
                              onChange={(e) => updateFormData("submitterName", e.target.value)}
                              placeholder="John Doe"
                              className={errors.submitterName ? "border-red-300" : ""}
                            />
                            {errors.submitterName && (
                              <p className="text-red-500 text-sm mt-1">{errors.submitterName}</p>
                            )}
                          </div>

                          <div>
                            <Label htmlFor="submitterEmail">Your Email *</Label>
                            <Input
                              id="submitterEmail"
                              type="email"
                              value={formData.submitterEmail}
                              onChange={(e) => updateFormData("submitterEmail", e.target.value)}
                              placeholder="john@example.com"
                              className={errors.submitterEmail ? "border-red-300" : ""}
                            />
                            {errors.submitterEmail && (
                              <p className="text-red-500 text-sm mt-1">{errors.submitterEmail}</p>
                            )}
                          </div>

                          <div>
                            <Label htmlFor="submitterRole">Your Role</Label>
                            <Input
                              id="submitterRole"
                              value={formData.submitterRole}
                              onChange={(e) => updateFormData("submitterRole", e.target.value)}
                              placeholder="e.g., Lead Developer, Product Manager"
                            />
                          </div>

                          <div>
                            <Label htmlFor="relationship">Relationship to Tool *</Label>
                            <Select
                              value={formData.relationship}
                              onValueChange={(value) => updateFormData("relationship", value)}
                            >
                              <SelectTrigger className={errors.relationship ? "border-red-300" : ""}>
                                <SelectValue placeholder="Select relationship" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="creator">Creator/Maintainer</SelectItem>
                                <SelectItem value="contributor">Contributor</SelectItem>
                                <SelectItem value="user">User/Advocate</SelectItem>
                                <SelectItem value="company">Company Representative</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            {errors.relationship && <p className="text-red-500 text-sm mt-1">{errors.relationship}</p>}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Submission Summary */}
                    <Card className="border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-lg">Submission Summary</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Tool Name:</span>
                            <p className="text-gray-600">{formData.toolName || "Not provided"}</p>
                          </div>
                          <div>
                            <span className="font-medium">Category:</span>
                            <p className="text-gray-600">{formData.category || "Not selected"}</p>
                          </div>
                          <div>
                            <span className="font-medium">Language:</span>
                            <p className="text-gray-600">{formData.language || "Not selected"}</p>
                          </div>
                          <div>
                            <span className="font-medium">License:</span>
                            <p className="text-gray-600">{formData.license || "Not selected"}</p>
                          </div>
                        </div>
                        <div>
                          <span className="font-medium">Tags:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {formData.tags.length > 0 ? (
                              formData.tags.map((tag) => (
                                <Badge key={tag} className="bg-gray-100 text-gray-700 border-none text-xs">
                                  {tag}
                                </Badge>
                              ))
                            ) : (
                              <p className="text-gray-600 text-sm">No tags added</p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Terms and Conditions */}
                    <div className="space-y-4">
                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="agreeToTerms"
                          checked={formData.agreeToTerms}
                          onCheckedChange={(checked) => updateFormData("agreeToTerms", checked)}
                        />
                        <Label htmlFor="agreeToTerms" className="text-sm leading-relaxed">
                          I agree to the{" "}
                          <Link href="#" className="text-orange-600 hover:underline">
                            Terms of Service
                          </Link>{" "}
                          and{" "}
                          <Link href="#" className="text-orange-600 hover:underline">
                            Privacy Policy
                          </Link>
                          . I confirm that I have the right to submit this tool information.
                        </Label>
                      </div>
                      {errors.agreeToTerms && <p className="text-red-500 text-sm">{errors.agreeToTerms}</p>}

                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="agreeToReview"
                          checked={formData.agreeToReview}
                          onCheckedChange={(checked) => updateFormData("agreeToReview", checked)}
                        />
                        <Label htmlFor="agreeToReview" className="text-sm leading-relaxed">
                          I understand that my submission will be reviewed by the FlowHub team and may be edited for
                          clarity and consistency before publication.
                        </Label>
                      </div>
                      {errors.agreeToReview && <p className="text-red-500 text-sm">{errors.agreeToReview}</p>}
                    </div>

                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertDescription>
                        Your submission will be reviewed within 3-5 business days. We may contact you for additional
                        information or clarification.
                      </AlertDescription>
                    </Alert>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-8 border-t">
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className="rounded-full px-6 bg-transparent"
                  >
                    Previous
                  </Button>

                  {currentStep < 4 ? (
                    <Button
                      onClick={nextStep}
                      className="rounded-full px-6 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition-all duration-300"
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="rounded-full px-6 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition-all duration-300"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Tool"}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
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
