import type { NextApiRequest, NextApiResponse } from "next"
import { getServerSession } from "next-auth"
import { authOptions } from "./auth/[...nextauth]"
import { supabaseAdmin } from "@/lib/supabaseAdmin"

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  try {
    const session = await getServerSession(req, res, authOptions)
    if (!session?.user?.email) {
      return res.status(401).json({ error: "Unauthorized" })
    }

    const body = req.body || {}
    // Expect the same fields you keep in submit.tsx formData
    const payload = {
      tool_name: body.toolName ?? "",
      short_description: body.shortDescription ?? "",
      long_description: body.longDescription ?? "",
      category: body.category ?? "",
      tags: body.tags ?? [],
      website: body.website ?? "",
      github: body.github ?? "",
      documentation: body.documentation ?? "",
      language: body.language ?? "",
      license: body.license ?? "",
      first_release: body.firstRelease ?? null,
      latest_version: body.latestVersion ?? "",
      features: body.features ?? [],
      use_cases: body.useCases ?? [],
      companies: body.companies ?? [],
      submitter_name: body.submitterName ?? "",
      submitter_email: body.submitterEmail || session.user.email, // prefer session email if not provided
      submitter_role: body.submitterRole ?? "",
      relationship: body.relationship ?? "",
      // Files are not handled here; if needed, store storage URLs from a separate upload flow
      logo: body.logo ?? null,
      screenshots: body.screenshots ?? [],
      agree_to_terms: !!body.agreeToTerms,
      agree_to_review: !!body.agreeToReview,
      created_by: session.user.email,
    }

    const { data, error } = await supabaseAdmin
      .from("tools_submissions")
      .insert([payload])
      .select("id")
      .single()

    if (error) {
      console.error("Supabase insert error:", error)
      return res.status(500).json({ error: "Failed to save submission" })
    }

    return res.status(201).json({ id: data?.id })
  } catch (e) {
    console.error("submit-tool error:", e)
    return res.status(500).json({ error: "Internal Server Error" })
  }
}