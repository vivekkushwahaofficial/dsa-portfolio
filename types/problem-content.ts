import type { Problem } from "@/types/problem";

export type ProblemContent = {
  problem: Problem;
  markdown: string;
  solution?: string;
  fetchedAt: string;
};

export interface ProblemContentProvider {
  readonly name: string;
  canProvide(problem: Problem): boolean;
  getContent(problem: Problem): Promise<ProblemContent>;
}
