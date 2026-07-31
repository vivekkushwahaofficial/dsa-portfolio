export type GitHubSourceConfig = {
  owner: string;
  repository: string;
  branch: string;
  token?: string;
};

export const githubSolutionsSource: GitHubSourceConfig = {
  owner: process.env.GITHUB_SOLUTIONS_OWNER ?? "vivekkushwahaofficial",
  repository: process.env.GITHUB_SOLUTIONS_REPOSITORY ?? "leetcode-solutions",
  branch: process.env.GITHUB_SOLUTIONS_BRANCH ?? "main",
  token: process.env.GITHUB_TOKEN,
};
