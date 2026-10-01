import path from 'path';
import fs from 'fs/promises';

export type Tool = {
  id: number;
  name: string;
  description: string;
  tags: string[];
  stars: number;
  image: string;
  featured: boolean;
  trending: boolean;
  category: string;
};

export async function getTools(): Promise<Tool[]> {
  try {
    const filePath = path.join(process.cwd(), 'data', 'tools.json');
    const jsonData = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(jsonData) as Tool[];
  } catch (error) {
    console.error('Error reading tools data:', error);
    return [];
  }
}

export async function getToolsByCategory(categorySlug: string): Promise<Tool[]> {
  const tools = await getTools();
  return tools.filter(tool => tool.category === categorySlug);
}

export async function getTrendingTools(limit: number = 3): Promise<Tool[]> {
  const tools = await getTools();
  return tools
    .filter(tool => tool.trending)
    .sort((a, b) => (Number(b.stars) || 0) - (Number(a.stars) || 0))
    .slice(0, limit);
}
