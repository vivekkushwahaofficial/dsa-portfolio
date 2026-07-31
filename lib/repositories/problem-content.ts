import type { ProblemContent, ProblemContentProvider } from "@/types/problem-content";
import type { ProblemRepository } from "@/lib/repositories/problems";

export class ProblemContentRepository {
  constructor(
    private readonly problemRepository: ProblemRepository,
    private readonly providers: ProblemContentProvider[],
  ) {}

  async findById(id: string): Promise<ProblemContent | undefined> {
    const problem = await this.problemRepository.findById(id);
    if (!problem) return undefined;

    const provider = this.providers.find((candidate) => candidate.canProvide(problem));
    if (!provider) return undefined;

    return provider.getContent(problem);
  }
}
