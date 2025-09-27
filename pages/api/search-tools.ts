import type { NextApiRequest, NextApiResponse } from 'next'
import { searchToolsDetails } from '@/utils/toolsDetails'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const q = (req.query.q as string) || ''
    if (!q.trim()) {
      return res.status(200).json([])
    }
    const results = await searchToolsDetails(q)
    return res.status(200).json(results)
  } catch (err) {
    console.error('Error in /api/search-tools:', err)
    return res.status(500).json({ error: 'Internal Server Error' })
  }
}
