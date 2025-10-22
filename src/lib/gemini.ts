// lib/gemini.ts
import geminiData from "../data/gemini-full.json";

/**
 * Type definition for a single Gemini-style resource.
 */
export interface Resource {
  id: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  content: string;
}

/**
 * Get all Gemini mock resources.
 */
export function getAllResources(): Resource[] {
  return geminiData as Resource[];
}

/**
 * Get a single resource by ID.
 */
export function getResourceById(id: string): Resource | undefined {
  return (geminiData as Resource[]).find((r) => r.id === id);
}

/**
 * Perform a simple search across titles, summaries, and tags.
 */
export function searchResources(query: string): Resource[] {
  const lowerQuery = query.toLowerCase();
  return (geminiData as Resource[]).filter(
    (item) =>
      item.title.toLowerCase().includes(lowerQuery) ||
      item.summary.toLowerCase().includes(lowerQuery) ||
      item.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
}
