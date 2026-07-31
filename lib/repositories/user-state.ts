import type { ProblemUserState } from "@/types/problem";

/**
 * GitHub owns solution content; user state is intentionally persisted elsewhere.
 * A local-storage implementation can satisfy this now and a database later.
 */
export interface UserStateRepository {
  get(problemId: string): Promise<ProblemUserState | undefined>;
  save(problemId: string, state: ProblemUserState): Promise<void>;
}
