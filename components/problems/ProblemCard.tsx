import Link from "next/link";

import type { Problem } from "@/types/problem";

const difficultyStyles = {
  easy: "bg-emerald-50 text-emerald-700",
  medium: "bg-amber-50 text-amber-700",
  hard: "bg-rose-50 text-rose-700",
  unknown: "bg-slate-100 text-slate-600",
};

export function ProblemCard({ problem }: { problem: Problem }) {
  return (
    <article className="flex min-h-48 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">{problem.platform}</p>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${difficultyStyles[problem.difficulty]}`}>{problem.difficulty}</span>
      </div>
      <h2 className="mt-3 text-lg font-bold text-slate-900"><Link href={`/problems/${encodeURIComponent(problem.id)}`} className="hover:text-blue-600">{problem.title}</Link></h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {[...problem.topics, ...problem.patterns].slice(0, 4).map((item) => <span key={item} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">{item}</span>)}
      </div>
      <div className="mt-auto pt-5 text-sm font-semibold text-blue-600"><Link href={`/problems/${problem.slug}`} className="hover:text-blue-800">Open problem &rarr;</Link></div>
    </article>
  );
}


