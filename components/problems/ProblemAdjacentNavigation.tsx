import Link from "next/link";

import type { Problem } from "@/types/problem";

export function ProblemAdjacentNavigation({ previous, next }: { previous?: Problem; next?: Problem }) {
  return <nav aria-label="Adjacent problems" className="grid gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2"><div>{previous && <Link href={`/problems/${encodeURIComponent(previous.id)}`} className="group block rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-300"><span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Previous problem</span><span className="mt-2 block font-semibold text-slate-900 group-hover:text-blue-600">← {previous.title}</span></Link>}</div><div>{next && <Link href={`/problems/${encodeURIComponent(next.id)}`} className="group block rounded-xl border border-slate-200 bg-white p-4 text-right hover:border-blue-300"><span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Next problem</span><span className="mt-2 block font-semibold text-slate-900 group-hover:text-blue-600">{next.title} →</span></Link>}</div></nav>;
}
