import Link from "next/link";

import type { ExplorerFilters, ProblemExplorerResult } from "@/lib/services/problem-explorer";

type ProblemFiltersProps = {
  filters: ExplorerFilters;
  facets: ProblemExplorerResult["facets"];
};

export function ProblemFilters({ filters, facets }: ProblemFiltersProps) {
  return (
    <form className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-3 xl:grid-cols-6">
      <label className="md:col-span-2 xl:col-span-2">
        <span className="sr-only">Search problems</span>
        <input name="query" defaultValue={filters.query} placeholder="Search title, topic, pattern, or tag" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2" />
      </label>
      <Select name="platform" value={filters.platform} label="All platforms" options={["leetcode", "gfg", "codeforces"]} />
      <Select name="difficulty" value={filters.difficulty} label="All difficulties" options={["easy", "medium", "hard"]} />
      <Select name="topic" value={filters.topic} label="All topics" options={facets.topics} />
      <Select name="pattern" value={filters.pattern} label="All patterns" options={facets.patterns} />
      <Select name="sort" value={filters.sort ?? "title"} label="Sort by title" options={["title", "newest", "difficulty"]} />
      <div className="flex gap-2 xl:col-span-2">
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700" type="submit">Apply filters</button>
        <Link className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50" href="/problems">Clear</Link>
      </div>
    </form>
  );
}

function Select({ name, value, label, options }: { name: string; value?: string; label: string; options: string[] }) {
  return (
    <label>
      <span className="sr-only">{label}</span>
      <select name={name} defaultValue={value ?? ""} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none ring-blue-500 focus:ring-2">
        <option value="">{label}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}
