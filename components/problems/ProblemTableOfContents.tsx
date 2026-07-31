import type { MarkdownHeading } from "@/lib/utils/markdown";
import { ProblemTableOfContentsPanel } from "@/components/problems/ProblemTableOfContentsPanel";

export function ProblemTableOfContents({ headings }: { headings: MarkdownHeading[] }) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-0 shadow-sm lg:p-0">
      <ProblemTableOfContentsPanel headings={headings} />
    </aside>
  );
}
