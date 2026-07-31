import Link from "next/link";

import type { Problem } from "@/types/problem";
import { difficultyStyles } from "@/lib/constants/difficulty";
import { getProblemHref } from "@/lib/services/problem-relations";
import { formatPlatformLabel } from "@/lib/utils/format";

type ProblemLinkCardProps = {
  problem: Problem;
};

export function ProblemLinkCard({ problem }: ProblemLinkCardProps) {
  return (
    <Link
      href={getProblemHref(problem)}
      className="block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
    >
      <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
        {formatPlatformLabel(problem.platform)} ·{" "}
        <span className={`rounded-full px-2 py-0.5 capitalize ${difficultyStyles[problem.difficulty]}`}>
          {problem.difficulty}
        </span>
      </span>
      <span className="mt-2 block font-semibold text-slate-900">{problem.title}</span>
    </Link>
  );
}
