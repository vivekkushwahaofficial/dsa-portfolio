export type GitHubTreeEntry = {
  path: string;
  mode: string;
  type: "blob" | "tree" | "commit";
  sha: string;
  size?: number;
};

export type GitHubTreeResponse = {
  tree: GitHubTreeEntry[];
  truncated: boolean;
};
