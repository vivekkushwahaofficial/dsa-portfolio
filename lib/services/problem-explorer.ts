import { problemCatalogService } from "@/lib/services/problem-catalog";
import type { Problem, ProblemDifficulty, ProblemPlatform } from "@/types/problem";

export type ExplorerFilters = {
  query?: string;
  platform?: ProblemPlatform;
  difficulty?: ProblemDifficulty;
  topic?: string;
  pattern?: string;
  sort?: "title" | "newest" | "difficulty";
  page?: number;
};

export type ProblemExplorerResult = {
  problems: Problem[];
  total: number;
  page: number;
  pageCount: number;
  filters: ExplorerFilters;
  facets: {
    topics: string[];
    patterns: string[];
  };
};

const PAGE_SIZE = 12;

export async function getProblemExplorer(filters: ExplorerFilters = {}): Promise<ProblemExplorerResult> {
  const catalog = await problemCatalogService.getCatalog();
  const filtered = catalog.problems
    .filter((problem) => matchesExplorerFilters(problem, filters))
    .sort(createSorter(filters.sort));

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(Math.max(filters.page ?? 1, 1), pageCount);
  const start = (page - 1) * PAGE_SIZE;

  return {
    problems: filtered.slice(start, start + PAGE_SIZE),
    total: filtered.length,
    page,
    pageCount,
    filters,
    facets: {
      topics: getFacet(catalog.problems, "topics"),
      patterns: getFacet(catalog.problems, "patterns"),
    },
  };
}

function matchesExplorerFilters(problem: Problem, filters: ExplorerFilters): boolean {
  const query = filters.query?.trim().toLocaleLowerCase();
  const searchable = [problem.title, problem.platform, ...problem.topics, ...problem.patterns, ...problem.tags]
    .join(" ")
    .toLocaleLowerCase();

  return (
    (!query || searchable.includes(query))
    && (!filters.platform || problem.platform === filters.platform)
    && (!filters.difficulty || problem.difficulty === filters.difficulty)
    && (!filters.topic || includesIgnoreCase(problem.topics, filters.topic))
    && (!filters.pattern || includesIgnoreCase(problem.patterns, filters.pattern))
  );
}

function createSorter(sort: ExplorerFilters["sort"]): (left: Problem, right: Problem) => number {
  if (sort === "newest") {
    return (left, right) => (right.timestamps.solvedAt ?? "").localeCompare(left.timestamps.solvedAt ?? "");
  }
  if (sort === "difficulty") {
    const ranks: Record<ProblemDifficulty, number> = { easy: 1, medium: 2, hard: 3, unknown: 4 };
    return (left, right) => ranks[left.difficulty] - ranks[right.difficulty] || left.title.localeCompare(right.title);
  }
  return (left, right) => left.title.localeCompare(right.title);
}

function getFacet(problems: Problem[], field: "topics" | "patterns"): string[] {
  return [...new Set(problems.flatMap((problem) => problem[field]))].sort((left, right) => left.localeCompare(right));
}

function includesIgnoreCase(values: string[], value: string): boolean {
  return values.some((item) => item.localeCompare(value, undefined, { sensitivity: "accent" }) === 0);
}
