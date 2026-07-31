import { GitHubApiClient } from "@/lib/api/github/client";
import { githubSolutionsSource } from "@/lib/config/sources";
import { GitHubSolutionsProvider } from "@/lib/providers/github/github-solutions";
import { ProblemRepository, type ProblemFilters } from "@/lib/repositories/problems";
import { ProblemContentRepository } from "@/lib/repositories/problem-content";

const githubClient = new GitHubApiClient(githubSolutionsSource);
const githubProvider = new GitHubSolutionsProvider(githubClient, githubSolutionsSource);
const problemRepository = new ProblemRepository([githubProvider]);
const problemContentRepository = new ProblemContentRepository(problemRepository, [githubProvider]);

/** UI-facing application service. Additional providers are composed here later. */
export const problemCatalogService = {
  getCatalog: () => problemRepository.getCatalog(),
  findById: (id: string) => problemRepository.findById(id),
  findBySlug: (slug: string) => problemRepository.findBySlug(slug),
  getSolution: async (problem: import("@/types/problem").Problem) => {
    if (problem.source.provider !== "github" || !problem.source.solutionPath) return undefined;
    try { return await githubClient.getRawText(problem.source.solutionPath); } catch { return undefined; }
  },
  findMany: (filters?: ProblemFilters) => problemRepository.findMany(filters),
  findContentById: (id: string) => problemContentRepository.findById(id),
  findContentBySlug: async (slug: string) => {
    const problem = await problemRepository.findBySlug(slug);
    return problem ? problemContentRepository.findById(problem.id) : undefined;
  },
};

