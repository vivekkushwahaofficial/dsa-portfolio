import type { Metadata } from "next";

import type { Problem } from "@/types/problem";
import { formatPlatformLabel } from "@/lib/utils/format";

const SITE_NAME = "DSA Platform";

export function buildProblemDetailMetadata(problem: Problem, excerpt?: string): Metadata {
  const description = buildDescription(problem, excerpt);
  const canonicalPath = `/problems/${encodeURIComponent(problem.slug)}`;

  return {
    title: `${problem.title} | ${SITE_NAME}`,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: problem.title,
      description,
      type: "article",
      siteName: SITE_NAME,
    },
  };
}

export function buildProblemNotFoundMetadata(): Metadata {
  return {
    title: `Problem not found | ${SITE_NAME}`,
    description: "The requested problem could not be found in the catalog.",
  };
}

function buildDescription(problem: Problem, excerpt?: string): string {
  const platform = formatPlatformLabel(problem.platform);
  const difficulty = problem.difficulty === "unknown" ? undefined : problem.difficulty;
  const topics = problem.topics.slice(0, 3).join(", ");
  const summary = excerpt?.replace(/\s+/g, " ").trim().slice(0, 160);

  const parts = [
    summary,
    `${problem.title} on ${platform}.`,
    difficulty ? `Difficulty: ${difficulty}.` : undefined,
    topics ? `Topics: ${topics}.` : undefined,
  ].filter(Boolean);

  return parts.join(" ").slice(0, 320);
}
