import Link from "next/link";

import type { Problem } from "@/types/problem";

export function RelatedProblems({ problems }: { problems: Problem[] }) {
  if (!problems.length) return null;
  return <section className="space-y-4 border-t border-slate-200 pt-8"><h2 className="text-xl font-bold text-slate-900">Related problems</h2><div className="grid gap-3 sm:grid-cols-2">{problems.map((problem) => <Link key={problem.id} href={`/problems/${encodeURIComponent(problem.id)}`} className="rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-300 hover:shadow-sm"><span className="text-xs font-semibold uppercase tracking-wide text-blue-600">{problem.platform} · {problem.difficulty}</span><span className="mt-2 block font-semibold text-slate-900">{problem.title}</span></Link>)}</div></section>;
}
