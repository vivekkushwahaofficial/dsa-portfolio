import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import { ProblemCard } from "@/components/problems/ProblemCard";
import { ProblemFilters } from "@/components/problems/ProblemFilters";
import { ProblemPagination } from "@/components/problems/ProblemPagination";
import { getProblemExplorer, type ExplorerFilters } from "@/lib/services/problem-explorer";
import type { ProblemDifficulty, ProblemPlatform } from "@/types/problem";

export const metadata: Metadata = { title: "Problems | DSA Platform" };

type SearchParams = Record<string, string | string[] | undefined>;

export default async function ProblemsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const filters = toExplorerFilters(await searchParams);
  const explorer = await getProblemExplorer(filters);

  return (
    <><Navbar /><main className="min-h-screen bg-slate-50"><div className="mx-auto max-w-7xl space-y-8 px-6 py-10"><header><p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Knowledge library</p><h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">Problem Explorer</h1><p className="mt-3 max-w-2xl text-slate-600">Search and revisit every solution directly from your GitHub repository.</p></header><ProblemFilters filters={filters} facets={explorer.facets} /><section aria-live="polite"><p className="mb-4 text-sm text-slate-600">{explorer.total} {explorer.total === 1 ? "problem" : "problems"} found</p>{explorer.problems.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{explorer.problems.map((problem) => <ProblemCard key={problem.id} problem={problem} />)}</div> : <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center"><h2 className="text-lg font-semibold text-slate-900">No problems match these filters</h2><p className="mt-2 text-sm text-slate-600">Try broadening the search, or add YAML frontmatter to a solution README.</p></div>}</section><ProblemPagination page={explorer.page} pageCount={explorer.pageCount} query={toPaginationQuery(filters)} /></div></main></>
  );
}

function toExplorerFilters(params: SearchParams): ExplorerFilters {
  const value = (name: string) => typeof params[name] === "string" ? params[name] : undefined;
  const platform = value("platform");
  const difficulty = value("difficulty");
  const sort = value("sort");
  return { query: value("query"), platform: isPlatform(platform) ? platform : undefined, difficulty: isDifficulty(difficulty) ? difficulty : undefined, topic: value("topic"), pattern: value("pattern"), sort: isSort(sort) ? sort : undefined, page: toPositiveInteger(value("page")) };
}

function isPlatform(value?: string): value is ProblemPlatform { return value === "leetcode" || value === "gfg" || value === "codeforces"; }
function isDifficulty(value?: string): value is ProblemDifficulty { return value === "easy" || value === "medium" || value === "hard" || value === "unknown"; }
function isSort(value?: string): value is NonNullable<ExplorerFilters["sort"]> { return value === "title" || value === "newest" || value === "difficulty"; }
function toPositiveInteger(value?: string): number | undefined { const parsed = Number(value); return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined; }

function toPaginationQuery(filters: ExplorerFilters): Record<string, string | undefined> {
  return Object.fromEntries(Object.entries(filters).map(([key, value]) => [key, value?.toString()]));
}