import matter from "gray-matter";
import { z } from "zod";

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
  hasInvalidMetadata: boolean;
};

const stringList = z.union([z.string(), z.array(z.string())]).transform((value) => (
  (Array.isArray(value) ? value : [value]).map((item) => item.trim()).filter(Boolean)
));

const frontmatterSchema = z.object({
  schemaVersion: z.number().int().positive().default(1),
  id: z.string().min(1).optional(),
  platform: z.enum(["leetcode", "gfg", "codeforces"]).optional(),
  platformProblemId: z.union([z.string(), z.number()]).transform(String).optional(),
  title: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  difficulty: z.enum(["easy", "medium", "hard", "unknown"]).optional(),
  topics: stringList.optional().default([]),
  patterns: stringList.optional().default([]),
  companies: stringList.optional().default([]),
  tags: stringList.optional().default([]),
  sourceUrl: z.url().optional(),
  solution: z.string().min(1).optional(),
  complexity: z.object({
    time: z.string().min(1).optional(),
    space: z.string().min(1).optional(),
  }).optional(),
  relatedProblemIds: stringList.optional().default([]),
  createdAt: z.string().date().optional(),
  updatedAt: z.string().date().optional(),
  solvedAt: z.string().date().optional(),
});

export function parseProblemReadme(markdown: string): ParsedProblemReadme {
  const parsed = matter(markdown);
  if (!parsed.matter.trim()) {
    return {
      metadata: null,
      content: markdown,
      diagnostics: ["README has no YAML frontmatter."],
      hasInvalidMetadata: false,
    };
  }

  const validation = frontmatterSchema.safeParse(parsed.data);
  if (!validation.success) {
    return {
      metadata: null,
      content: parsed.content.trim(),
      diagnostics: validation.error.issues.map((issue) => `${issue.path.join(".") || "frontmatter"}: ${issue.message}`),
      hasInvalidMetadata: true,
    };
  }

  const metadata = validation.data;
  const missingRequiredFields = ["id", "platform", "title", "difficulty", "solution"]
    .filter((field) => !metadata[field as keyof typeof metadata]);

  return {
    content: parsed.content.trim(),
    hasInvalidMetadata: false,
    diagnostics: missingRequiredFields.map((field) => `Missing recommended field: ${field}.`),
    metadata: {
      schemaVersion: metadata.schemaVersion,
      id: metadata.id,
      platform: metadata.platform as ProblemPlatform | undefined,
      platformProblemId: metadata.platformProblemId,
      title: metadata.title,
      slug: metadata.slug,
      difficulty: metadata.difficulty as ProblemDifficulty | undefined,
      topics: metadata.topics,
      patterns: metadata.patterns,
      companies: metadata.companies,
      tags: metadata.tags,
      sourceUrl: metadata.sourceUrl,
      solution: metadata.solution,
      complexity: metadata.complexity,
      relatedProblemIds: metadata.relatedProblemIds,
      timestamps: {
        createdAt: metadata.createdAt,
        updatedAt: metadata.updatedAt,
        solvedAt: metadata.solvedAt,
      },
    },
  };
}
