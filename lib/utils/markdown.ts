export type MarkdownHeading = {
  depth: 2 | 3;
  text: string;
  id: string;
};

export function extractHeadings(markdown: string): MarkdownHeading[] {
  return [...markdown.matchAll(/^(##|###)\s+(.+)$/gm)].map((match) => {
    const text = match[2].replace(/[`*_~]/g, "").replace(/\[(.*?)\]\(.*?\)/g, "$1").trim();
    return { depth: match[1].length as 2 | 3, text, id: slugify(text) };
  });
}

export function calculateReadingMinutes(markdown: string): number {
  const words = markdown.replace(/[`*_#>\[\]()]/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
