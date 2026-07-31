import path from "node:path";

import { GitHubApiClient } from "@/lib/api/github/client";
import type { GitHubTreeEntry } from "@/lib/api/github/types";
import type { GitHubSourceConfig } from "@/lib/config/sources";
import { parseProblemReadme } from "@/lib/parsers/problem-frontmatter";
import type { ProblemContent, ProblemContentProvider } from "@/types/problem-content";
import type { Problem, ProblemAsset, ProblemPlatform } from "@/types/problem";
import type { ProblemProvider, ProviderDiagnostic, ProviderResult } from "@/types/provider";

const README_FILE = "README.md";
const PLATFORM_DIRECTORY_MAP: Record<string, ProblemPlatform> = {
  leetcode: "leetcode",
  geeksforgeeks: "gfg",
  gfg: "gfg",
  codeforces: "codeforces",
};

/**
 * Converts the solution repository into normalized Problems. GitHub access and
 * README parsing are delegated to lower layers so this class stays domain-only.
 */
export class GitHubSolutionsProvider implements ProblemProvider, ProblemContentProvider {
  readonly name = "github-solutions";

  constructor(
    private readonly client: GitHubApiClient,
    private readonly source: GitHubSourceConfig,
  ) {}

  canProvide(problem: Problem): boolean {
    return problem.source.provider === "github" && Boolean(problem.source.readmePath);
  }

  async getContent(problem: Problem): Promise<ProblemContent> {
    if (!problem.source.readmePath) throw new Error(`No README path is configured for ${problem.id}.`);
    const rawReadme = await this.client.getRawText(problem.source.readmePath);
    const parsed = parseProblemReadme(rawReadme);
    if (parsed.hasInvalidMetadata) throw new Error(`Invalid YAML frontmatter in ${problem.source.readmePath}.`);

    const solution = problem.source.solutionPath
      ? await this.client.getRawText(problem.source.solutionPath)
      : undefined;

    return { problem, markdown: parsed.content, solution, fetchedAt: new Date().toISOString() };
  }

  async listProblems(): Promise<ProviderResult> {
    const tree = await this.client.getRepositoryTree();
    const diagnostics: ProviderDiagnostic[] = [];

    if (tree.truncated) {
      diagnostics.push({
        severity: "error",
        message: "GitHub returned a truncated repository tree; problem indexing may be incomplete.",
      });
    }

    const readmes = tree.tree.filter((entry) => isProblemReadme(entry));
    const results = await mapWithConcurrency(
      readmes,
      8,
      (entry) => this.toProblem(entry, tree.tree),
    );

    const problems: Problem[] = [];
    for (const result of results) {
      diagnostics.push(...result.diagnostics);
      if (result.problem) problems.push(result.problem);
    }

    return { problems, diagnostics };
  }

  private async toProblem(
    readme: GitHubTreeEntry,
    entries: GitHubTreeEntry[],
  ): Promise<{ problem?: Problem; diagnostics: ProviderDiagnostic[] }> {
    const diagnostics: ProviderDiagnostic[] = [];
    const directory = path.posix.dirname(readme.path);

    try {
      const markdown = await this.client.getRawText(readme.path);
      const parsed = parseProblemReadme(markdown);
      diagnostics.push(
        ...parsed.diagnostics.map((message) => ({ severity: "warning" as const, path: readme.path, message })),
      );

      if (parsed.hasInvalidMetadata) {
        diagnostics.push({
          severity: "error",
          path: readme.path,
          message: "Skipped problem because its YAML frontmatter is invalid.",
        });
        return { diagnostics };
      }

      const inferredPlatform = inferPlatform(directory);
      if (!parsed.metadata && directory.split("/").length < 3) {
        return { diagnostics };
      }
      const platform = parsed.metadata?.platform ?? inferredPlatform;
      const title = parsed.metadata?.title ?? inferTitle(directory);

      if (!platform || !title) {
        diagnostics.push({
          severity: "warning",
          path: readme.path,
          message: "Skipped README because a platform or problem title could not be determined.",
        });
        return { diagnostics };
      }

      const solutionPath = findSolutionPath(directory, entries, parsed.metadata?.solution);
      const slug = parsed.metadata?.slug ?? toSlug(title);
      const id = parsed.metadata?.id ?? `${platform}:${parsed.metadata?.platformProblemId ?? slug}`;

      return {
        diagnostics,
        problem: {
          id,
          schemaVersion: parsed.metadata?.schemaVersion,
          platform,
          platformProblemId: parsed.metadata?.platformProblemId,
          slug,
          title,
          difficulty: parsed.metadata?.difficulty ?? "unknown",
          topics: parsed.metadata?.topics ?? [],
          patterns: parsed.metadata?.patterns ?? [],
          companies: parsed.metadata?.companies ?? [],
          tags: parsed.metadata?.tags ?? [],
          sourceUrl: parsed.metadata?.sourceUrl,
          explanation: parsed.content || undefined,
          complexity: parsed.metadata?.complexity,
          assets: findAssets(directory, entries, this.client),
          relatedProblemIds: parsed.metadata?.relatedProblemIds ?? [],
          timestamps: parsed.metadata?.timestamps ?? {},
          source: {
            provider: "github",
            repository: `${this.source.owner}/${this.source.repository}`,
            branch: this.source.branch,
            directory,
            readmePath: readme.path,
            solutionPath,
            solutionLanguage: solutionPath?.endsWith(".java") ? "java" : undefined,
          },
          metadataStatus: hasCompleteMetadata(parsed.metadata, solutionPath) ? "complete" : "incomplete",
        },
      };
    } catch (error) {
      diagnostics.push({
        severity: "error",
        path: readme.path,
        message: error instanceof Error ? error.message : "Unable to parse problem README.",
      });
      return { diagnostics };
    }
  }
}

function isProblemReadme(entry: GitHubTreeEntry): boolean {
  return entry.type === "blob" && entry.path !== README_FILE && entry.path.endsWith(`/${README_FILE}`);
}

function inferPlatform(directory: string): ProblemPlatform | undefined {
  const rootDirectory = directory.split("/")[0]?.toLowerCase();
  return rootDirectory ? PLATFORM_DIRECTORY_MAP[rootDirectory] : undefined;
}

function inferTitle(directory: string): string | undefined {
  const candidate = directory.split("/").at(-1)?.replace(/[-_]+/g, " ").trim();
  return candidate || undefined;
}

function findSolutionPath(directory: string, entries: GitHubTreeEntry[], declaredPath?: string): string | undefined {
  if (declaredPath) return path.posix.join(directory, declaredPath);

  return entries.find((entry) => (
    entry.type === "blob"
    && path.posix.dirname(entry.path) === directory
    && entry.path.toLowerCase().endsWith(".java")
  ))?.path;
}

function findAssets(directory: string, entries: GitHubTreeEntry[], client: GitHubApiClient): ProblemAsset[] {
  const assetsDirectory = `${directory}/assets/`;
  return entries
    .filter((entry) => entry.type === "blob" && entry.path.startsWith(assetsDirectory))
    .map((entry) => ({
      name: path.posix.basename(entry.path),
      path: entry.path,
      url: client.createRawUrl(entry.path),
      kind: getAssetKind(entry.path),
    }));
}

function getAssetKind(assetPath: string): ProblemAsset["kind"] {
  const extension = path.posix.extname(assetPath).toLowerCase();
  if ([".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"].includes(extension)) return "image";
  if ([".drawio", ".mermaid"].includes(extension)) return "diagram";
  if ([".pdf", ".md"].includes(extension)) return "document";
  return "other";
}

function hasCompleteMetadata(
  metadata: ReturnType<typeof parseProblemReadme>["metadata"],
  solutionPath?: string,
): boolean {
  return Boolean(metadata?.id && metadata.platform && metadata.title && metadata.difficulty && solutionPath);
}

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function mapWithConcurrency<T, Result>(
  values: T[],
  concurrency: number,
  mapper: (value: T) => Promise<Result>,
): Promise<Result[]> {
  const results: Result[] = [];
  let nextIndex = 0;

  async function worker(): Promise<void> {
    while (nextIndex < values.length) {
      const index = nextIndex++;
      results[index] = await mapper(values[index]);
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, values.length) }, worker));
  return results;
}
