import type { Problem } from "@/types/problem";
import type { ProblemProvider, ProviderDiagnostic } from "@/types/provider";

export type ProblemFilters = {
  platform?: Problem["platform"];
  difficulty?: Problem["difficulty"];
  topic?: string;
  pattern?: string;
  company?: string;
  tag?: string;
};

export type ProblemCatalog = {
  problems: Problem[];
  diagnostics: ProviderDiagnostic[];
};

/**
 * Aggregates providers behind one read model. Provider order is precedence:
 * source-specific fields from an earlier provider win on duplicate IDs.
 */
export class ProblemRepository {
  constructor(private readonly providers: ProblemProvider[]) {}

  async getCatalog(): Promise<ProblemCatalog> {
    const settled = await Promise.allSettled(this.providers.map((provider) => provider.listProblems()));
    const problemsById = new Map<string, Problem>();
    const diagnostics: ProviderDiagnostic[] = [];

    settled.forEach((result, index) => {
      if (result.status === "rejected") {
        diagnostics.push({
          severity: "error",
          message: `${this.providers[index].name} failed: ${toErrorMessage(result.reason)}`,
        });
        return;
      }

      diagnostics.push(...result.value.diagnostics);
      result.value.problems.forEach((problem) => {
        const existing = problemsById.get(problem.id);
        if (existing) {
          diagnostics.push({
            severity: "warning",
            message: `Duplicate problem ID ${problem.id}; retained ${existing.source.provider} as the canonical source.`,
          });
          return;
        }
        problemsById.set(problem.id, problem);
      });
    });

    return {
      problems: [...problemsById.values()].sort((left, right) => left.title.localeCompare(right.title)),
      diagnostics,
    };
  }

  async findById(id: string): Promise<Problem | undefined> {
    const { problems } = await this.getCatalog();
    return problems.find((problem) => problem.id === id);
  }

  async findBySlug(slug: string): Promise<Problem | undefined> {
    const { problems } = await this.getCatalog();
    return problems.find((problem) => problem.slug === slug);
  }

  async findMany(filters: ProblemFilters = {}): Promise<Problem[]> {
    const { problems } = await this.getCatalog();
    return problems.filter((problem) => matchesFilters(problem, filters));
  }
}

function matchesFilters(problem: Problem, filters: ProblemFilters): boolean {
  return (
    (!filters.platform || problem.platform === filters.platform)
    && (!filters.difficulty || problem.difficulty === filters.difficulty)
    && (!filters.topic || includesIgnoreCase(problem.topics, filters.topic))
    && (!filters.pattern || includesIgnoreCase(problem.patterns, filters.pattern))
    && (!filters.company || includesIgnoreCase(problem.companies, filters.company))
    && (!filters.tag || includesIgnoreCase(problem.tags, filters.tag))
  );
}

function includesIgnoreCase(values: string[], value: string): boolean {
  return values.some((item) => item.localeCompare(value, undefined, { sensitivity: "accent" }) === 0);
}

function toErrorMessage(reason: unknown): string {
  return reason instanceof Error ? reason.message : "Unknown provider failure";
}


