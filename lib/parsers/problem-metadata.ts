import matter from "gray-matter";

import type { Complexity, ProblemDifficulty, ProblemPlatform, ProblemTimestamps } from "@/types/problem";

export type ProblemMetadata = {
  schemaVersion: number;
  id?: string;
  platform?: ProblemPlatform;
  platformProblemId?: string;
  title?: string;
  slug?: string;
  difficulty?: ProblemDifficulty;
  topics: string[];
  patterns: string[];
  companies: string[];
  tags: string[];
  sourceUrl?: string;
  solution?: string;
  complexity?: Complexity;
  relatedProblemIds: string[];
  timestamps: ProblemTimestamps;
};

export type ParsedProblemReadme = {
  metadata: ProblemMetadata | null;
  content: string;
  diagnostics: string[];
};

const platforms = new Set<ProblemPlatform>(["leetcode", "gfg", "codeforces"]);
const difficulties = new Set<ProblemDifficulty>(["easy", "medium", "hard", "unknown"]);

export function parseProblemReadme(markdown: string): ParsedProblemReadme {
  const parsed = matter(markdown);
  if (!parsed.matter.trim()) {
    return { metadata: null, content: markdown, diagnostics: ["README has no YAML frontmatter."] };
  }

  const data = parsed.data as Record<string, unknown>;
  const diagnostics: string[] = [];
  const platform = parsePlatform(data.platform, diagnostics);
  const difficulty = parseDifficulty(data.difficulty, diagnostics);

  return {
    content: parsed.content.trim(),
    diagnostics,
    metadata: {
      schemaVersion: parseNumber(data.schemaVersion, 1),
      id: parseString(data.id),
      platform,
      platformProblemId: parseString(data.platformProblemId),
      title: parseString(data.title),
      slug: parseString(data.slug),
      difficulty,
      topics: parseStrings(data.topics),
      patterns: parseStrings(data.patterns),
      companies: parseStrings(data.companies),
      tags: parseStrings(data.tags),
      sourceUrl: parseString(data.sourceUrl),
      solution: parseString(data.solution),
      complexity: parseComplexity(data.complexity),
      relatedProblemIds: parseStrings(data.relatedProblemIds),
      timestamps: parseTimestamps(data),
    },
  };
}

function parsePlatform(value: unknown, diagnostics: string[]): ProblemPlatform | undefined {
  const normalized = parseString(value)?.toLowerCase() as ProblemPlatform | undefined;
  if (normalized && !platforms.has(normalized)) {
    diagnostics.push(`Unsupported platform: ${normalized}.`);
    return undefined;
  }
  return normalized;
}

function parseDifficulty(value: unknown, diagnostics: string[]): ProblemDifficulty | undefined {
  const normalized = parseString(value)?.toLowerCase() as ProblemDifficulty | undefined;
  if (normalized && !difficulties.has(normalized)) {
    diagnostics.push(`Unsupported difficulty: ${normalized}.`);
    return undefined;
  }
  return normalized;
}

function parseComplexity(value: unknown): Complexity | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const complexity = value as Record<string, unknown>;
  const time = parseString(complexity.time);
  const space = parseString(complexity.space);
  return time || space ? { time, space } : undefined;
}

function parseTimestamps(data: Record<string, unknown>): ProblemTimestamps {
  return {
    createdAt: parseString(data.createdAt),
    updatedAt: parseString(data.updatedAt),
    solvedAt: parseString(data.solvedAt),
  };
}

function parseStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string").map((item) => item.trim()).filter(Boolean);
}

function parseString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function parseNumber(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
