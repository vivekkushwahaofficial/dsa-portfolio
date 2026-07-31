import type { Complexity } from "@/types/problem";

type ComplexitySectionProps = {
  complexity?: Complexity;
};

export function ComplexitySection({ complexity }: ComplexitySectionProps) {
  const time = complexity?.time?.trim();
  const space = complexity?.space?.trim();

  if (!time && !space) return null;

  return (
    <section aria-labelledby="complexity-heading" className="mt-8">
      <h2 id="complexity-heading" className="text-sm font-bold uppercase tracking-wide text-slate-500">
        Complexity
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {time && (
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">Time</p>
            <p className="mt-2 font-mono text-lg font-semibold text-slate-900">{time}</p>
          </article>
        )}
        {space && (
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Space</p>
            <p className="mt-2 font-mono text-lg font-semibold text-slate-900">{space}</p>
          </article>
        )}
      </div>
    </section>
  );
}
