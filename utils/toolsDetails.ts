import path from 'path';
import fs from 'fs/promises';

export type DetailedTool = {
  slug: string;
  name: string;
  description: string;
  longDescription?: string;
  image?: string;
  logo?: string;
  tags: string[];
  stars?: number;
  forks?: number;
  watchers?: number;
  contributors?: number;
  license?: string;
  language?: string;
  firstRelease?: string;
  latestRelease?: string;
  website?: string;
  github?: string;
  documentation?: string;
  category?: string;
  trending?: boolean;
  featured?: boolean;
  maintainer?: string;
  usedBy?: string[];
  features?: string[];
  pros?: string[];
  cons?: string[];
  alternatives?: string[];
  installation?: string;
  quickStart?: string;
};

export async function getToolsDetails(): Promise<DetailedTool[]> {
  try {
    const filePath = path.join(process.cwd(), 'data', 'tools_details.json');
    const jsonData = await fs.readFile(filePath, 'utf-8');
    const raw = JSON.parse(jsonData) as Record<string, Omit<DetailedTool, 'slug'>>;
    // Convert object keyed by slug to array with slug field
    return Object.entries(raw).map(([slug, value]) => ({ slug, ...value }));
  } catch (error) {
    console.error('Error reading detailed tools data:', error);
    return [];
  }
}

/**
 * Search tools_details.json for a query across selected fields.
 * Fields searched: name, description, longDescription, tags, features, pros, cons.
 * Matching is case-insensitive and substring-based.
 */
export async function searchToolsDetails(query: string): Promise<DetailedTool[]> {
  const q = (query || '').trim().toLowerCase();
  if (!q) return [];

  const tools = await getToolsDetails();

  const matches = (t: DetailedTool) => {
    const parts: string[] = [];
    parts.push(t.name || '', t.description || '', t.longDescription || '');
    if (t.tags) parts.push(...t.tags);
    if (t.features) parts.push(...t.features);
    if (t.pros) parts.push(...t.pros);
    if (t.cons) parts.push(...t.cons);
    return parts.join(' \n ').toLowerCase().includes(q);
  };

  return tools.filter(matches);
}
