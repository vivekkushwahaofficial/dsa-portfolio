"use client";

export default function ProblemsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="grid min-h-screen place-items-center bg-slate-50 px-6"><section className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm"><h1 className="text-xl font-bold text-slate-900">Unable to load the problem library</h1><p className="mt-3 text-sm text-slate-600">GitHub may be temporarily unavailable. Your source repository has not been changed.</p><button onClick={reset} className="mt-6 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">Try again</button></section></main>;
}
