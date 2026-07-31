export const problemPlatforms = ["leetcode", "gfg", "codeforces"] as const;

export type ProblemPlatform = (typeof problemPlatforms)[number];
export type ProblemDifficulty = "easy" | "medium" | "hard" | "unknown";
export type RevisionStatus = "not-started" | "learning" | "needs-review" | "mastered";

export type ProblemAsset = {
  name: string;
  path: string;
  url: string;
  kind: "image" | "diagram" | "document" | "other";
};

export type Complexity = {
  time?: string;
  space?: string;
};

export type ProblemTimestamps = {
  createdAt?: string;
  updatedAt?: string;
  solvedAt?: string;
};

/**
 * User-owned state deliberately lives separately from GitHub metadata. It is
 * optional here so a future authenticated store can enrich a Problem safely.
 */
export type ProblemUserState = {
  isFavorite: boolean;
  revisionStatus: RevisionStatus;
  notes?: string;
  bookmarkedAt?: string;
  lastReviewedAt?: string;
};

export type ProblemSource = {
  provider: "github" | "leetcode" | "gfg" | "codeforces";
  repository?: string;
  branch?: string;
  directory?: string;
  readmePath?: string;
  solutionPath?: string;
  solutionLanguage?: string;
};

export type Problem = {
  id: string;
  schemaVersion?: number;
  platform: ProblemPlatform;
  platformProblemId?: string;
  slug: string;
  title: string;
  difficulty: ProblemDifficulty;
  topics: string[];
  patterns: string[];
  companies: string[];
  tags: string[];
  sourceUrl?: string;
  explanation?: string;
  complexity?: Complexity;
  assets: ProblemAsset[];
  relatedProblemIds: string[];
  timestamps: ProblemTimestamps;
  source: ProblemSource;
  metadataStatus: "complete" | "incomplete";
  userState?: ProblemUserState;
};
