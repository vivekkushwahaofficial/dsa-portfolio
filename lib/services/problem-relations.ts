import type { Problem } from "@/types/problem";

const DEFAULT_LIMIT = 4;

export type ProblemRelationGroups = {
  related: Problem[];
  samePattern: Problem[];
  sameTopic: Problem[];
};

export function buildProblemRelations(
  problem: Problem,
  catalog: Problem[],
  limit = DEFAULT_LIMIT,
): ProblemRelationGroups {
  const related = problem.relatedProblemIds
    .map((id) => catalog.find((candidate) => candidate.id === id))
    .filter((candidate): candidate is Problem => Boolean(candidate))
    .slice(0, limit);

  const relatedIds = new Set(related.map((item) => item.id));
  const others = catalog.filter((candidate) => candidate.id !== problem.id);

  return {
    related,
    samePattern: pickBySharedValues(problem, others, "patterns", relatedIds, limit),
    sameTopic: pickBySharedValues(problem, others, "topics", relatedIds, limit),
  };
}

function pickBySharedValues(
  problem: Problem,
  catalog: Problem[],
  field: "patterns" | "topics",
  excludeIds: Set<string>,
  limit: number,
): Problem[] {
  const values = new Set(problem[field].map(normalizeValue));
  if (!values.size) return [];

  return catalog
    .filter((candidate) => {
      if (excludeIds.has(candidate.id)) return false;
      return candidate[field].some((item) => values.has(normalizeValue(item)));
    })
    .sort((left, right) => left.title.localeCompare(right.title))
    .slice(0, limit);
}

function normalizeValue(value: string): string {
  return value.trim().toLocaleLowerCase();
}

export function getProblemHref(problem: Problem): string {
  return `/problems/${encodeURIComponent(problem.slug)}`;
}
