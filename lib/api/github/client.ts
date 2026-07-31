import type { GitHubSourceConfig } from "@/lib/config/sources";
import type { GitHubTreeResponse } from "@/lib/api/github/types";

const GITHUB_API_URL = "https://api.github.com";
const GITHUB_RAW_URL = "https://raw.githubusercontent.com";
const CACHE_TAG = "github-solutions";

export class GitHubApiError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
    this.name = "GitHubApiError";
  }
}

/** Low-level GitHub transport. It has no knowledge of DSA folders or metadata. */
export class GitHubApiClient {
  constructor(private readonly source: GitHubSourceConfig) {}

  async getRepositoryTree(): Promise<GitHubTreeResponse> {
    const path = `/repos/${this.source.owner}/${this.source.repository}/git/trees/${this.source.branch}?recursive=1`;
    return this.request<GitHubTreeResponse>(`${GITHUB_API_URL}${path}`);
  }

  async getRawText(path: string): Promise<string> {
    const url = `${GITHUB_RAW_URL}/${this.source.owner}/${this.source.repository}/${this.source.branch}/${path}`;
    const response = await fetch(url, {
      headers: this.headers(),
      next: { revalidate: 900, tags: [CACHE_TAG] },
    });

    if (!response.ok) {
      throw new GitHubApiError(`Unable to retrieve ${path} from GitHub.`, response.status);
    }

    return response.text();
  }

  createRawUrl(path: string): string {
    return `${GITHUB_RAW_URL}/${this.source.owner}/${this.source.repository}/${this.source.branch}/${path}`;
  }

  private async request<T>(url: string): Promise<T> {
    const response = await fetch(url, {
      headers: this.headers(),
      next: { revalidate: 900, tags: [CACHE_TAG] },
    });

    if (!response.ok) {
      throw new GitHubApiError("Unable to retrieve the GitHub repository tree.", response.status);
    }

    return response.json() as Promise<T>;
  }

  private headers(): HeadersInit {
    return {
      Accept: "application/vnd.github+json",
      ...(this.source.token ? { Authorization: `Bearer ${this.source.token}` } : {}),
    };
  }
}
