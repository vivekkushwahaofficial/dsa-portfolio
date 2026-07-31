import Navbar from "@/components/Navbar";

export default function ProblemsLoading() {
  return <><Navbar /><main className="min-h-screen bg-slate-50"><div className="mx-auto max-w-7xl space-y-8 px-6 py-10"><div className="h-28 animate-pulse rounded-2xl bg-slate-200" /><div className="h-20 animate-pulse rounded-2xl bg-slate-200" /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }, (_, index) => <div key={index} className="h-48 animate-pulse rounded-2xl bg-slate-200" />)}</div></div></main></>;
}
