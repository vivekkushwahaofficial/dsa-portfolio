import type { Problem } from "@/types/problem";

type ProblemDetailActionsProps = {
  problem: Problem;
  className?: string;
};

export function ProblemDetailActions({ problem, className = "" }: ProblemDetailActionsProps) {
  const githubUrl = problem.source.solutionPath
    ? `https://github.com/${problem.source.repository}/blob/${problem.source.branch}/${problem.source.solutionPath}`
    : undefined;

  if (!problem.sourceUrl && !githubUrl) return null;

  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      {problem.sourceUrl && (
        <a
          href={problem.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          Open original problem ↗
        </a>
      )}
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 hover:border-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          View on GitHub ↗
        </a>
      )}
    </div>
  );
}
