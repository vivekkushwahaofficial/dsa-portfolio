import Link from "next/link";

import type { Problem } from "@/types/problem";

export function ProblemDetailHeader({ problem, readingMinutes }: { problem: Problem; readingMinutes: number }) {
  return <header className="space-y-5"><nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-500"><Link href="/problems" className="hover:text-blue-600">Problems</Link><span aria-hidden="true">/</span><span>{problem.platform}</span>{problem.topics[0] && <><span aria-hidden="true">/</span><span>{problem.topics[0]}</span></>}</nav><div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">{problem.platform}</span><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700">{problem.difficulty}</span><span className="text-sm text-slate-500">{readingMinutes} min read</span></div><h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">{problem.title}</h1><div className="flex flex-wrap gap-2">{[...problem.topics, ...problem.patterns, ...problem.tags].map((tag) => <span key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">{tag}</span>)}</div></header>;
}
