import type { Problem } from "@/types/problem";
import { difficultyLabels, difficultyStyles } from "@/lib/constants/difficulty";
import { formatDate, formatPlatformLabel } from "@/lib/utils/format";

type ProblemMetadataSectionProps = {
  problem: Problem;
};

export function ProblemMetadataSection({ problem }: ProblemMetadataSectionProps) {
  const solvedDate = formatDate(problem.timestamps.solvedAt);
  const showSchemaVersion = process.env.NODE_ENV === "development" && problem.schemaVersion;

  return (
    <section
      aria-labelledby="metadata-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h2 id="metadata-heading" className="text-sm font-bold uppercase tracking-wide text-slate-500">
        Metadata
      </h2>

      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        <MetadataItem label="Platform" value={formatPlatformLabel(problem.platform)} />
        {problem.platformProblemId && (
          <MetadataItem label="Problem ID" value={problem.platformProblemId} mono />
        )}
        {solvedDate && <MetadataItem label="Solved" value={solvedDate} />}
        <MetadataItem label="Difficulty">
          <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${difficultyStyles[problem.difficulty]}`}
          >
            {difficultyLabels[problem.difficulty]}
          </span>
        </MetadataItem>
        <MetadataItem label="Status">
          <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
              problem.metadataStatus === "complete"
                ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                : "bg-amber-50 text-amber-700 ring-amber-200"
            }`}
          >
            {problem.metadataStatus === "complete" ? "Complete" : "Incomplete"}
          </span>
        </MetadataItem>
        {showSchemaVersion && (
          <MetadataItem label="Schema version" value={`v${problem.schemaVersion}`} mono />
        )}
      </dl>

      <TagGroup label="Topics" items={problem.topics} />
      <TagGroup label="Patterns" items={problem.patterns} />
      <TagGroup label="Tags" items={problem.tags} />
    </section>
  );
}

function MetadataItem({
  label,
  value,
  mono,
  children,
}: {
  label: string;
  value?: string;
  mono?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className={`mt-1 text-sm text-slate-900 ${mono ? "font-mono" : ""}`}>
        {children ?? value}
      </dd>
    </div>
  );
}

function TagGroup({ label, items }: { label: string; items: string[] }) {
  if (!items.length) return null;

  return (
    <div className="mt-4 border-t border-slate-100 pt-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
