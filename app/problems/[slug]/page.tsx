import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Navbar from "@/components/Navbar";
import { ProblemAdjacentNavigation } from "@/components/problems/ProblemAdjacentNavigation";
import { ProblemDetailHeader } from "@/components/problems/ProblemDetailHeader";
import { ProblemTableOfContents } from "@/components/problems/ProblemTableOfContents";
import { RelatedProblems } from "@/components/problems/RelatedProblems";
import { MarkdownRenderer } from "@/components/problems/MarkdownRenderer";
import { problemCatalogService } from "@/lib/services/problem-catalog";
import { calculateReadingMinutes, extractHeadings } from "@/lib/utils/markdown";

type DetailParams = { slug: string };

export async function generateMetadata({ params }: { params: Promise<DetailParams> }): Promise<Metadata> {
  const { slug } = await params;
  const content = await loadContent(decodeURIComponent(slug));
  return content ? { title: `${content.problem.title} | DSA Platform`, description: `Study ${content.problem.title} and its solution.` } : { title: "Problem not found | DSA Platform" };
}

export default async function ProblemDetailPage({ params }: { params: Promise<DetailParams> }) {
  const { slug } = await params;
  const content = await loadContent(decodeURIComponent(slug));
  if (!content) notFound();

  const { problem } = content;
  const catalog = await problemCatalogService.getCatalog();
  const orderedProblems = [...catalog.problems].sort((left, right) => left.title.localeCompare(right.title));
  const index = orderedProblems.findIndex((candidate) => candidate.id === problem.id);
  const related = problem.relatedProblemIds.map((relatedId) => catalog.problems.find((candidate) => candidate.id === relatedId)).filter((candidate): candidate is NonNullable<typeof candidate> => Boolean(candidate));
  const headings = extractHeadings(content.markdown);
  const readingMinutes = calculateReadingMinutes(content.markdown);
  const solutionMarkdown = content.solution ? `\`\`\`java\n${content.solution}\n\`\`\`` : undefined;

  return <><Navbar /><main className="min-h-screen bg-slate-50"><div className="mx-auto max-w-7xl px-6 py-10"><ProblemDetailHeader problem={problem} readingMinutes={readingMinutes} /><div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]"><article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><MarkdownRenderer markdown={content.markdown} />{problem.assets.length > 0 && <section className="mt-10 border-t border-slate-200 pt-8"><h2 className="text-xl font-bold text-slate-900">Assets</h2><div className="mt-4 grid gap-4 sm:grid-cols-2">{problem.assets.map((asset) => asset.kind === "image" ? <figure key={asset.path}><img src={asset.url} alt={asset.name} className="rounded-xl border border-slate-200" /><figcaption className="mt-2 text-xs text-slate-500">{asset.name}</figcaption></figure> : <a key={asset.path} href={asset.url} target="_blank" rel="noreferrer" className="rounded-xl border border-slate-200 p-4 text-sm font-semibold text-blue-600 hover:border-blue-300">Open {asset.name}</a>)}</div></section>}{solutionMarkdown && <section className="mt-10 border-t border-slate-200 pt-8"><h2 className="mb-4 text-xl font-bold text-slate-900">Java solution</h2><MarkdownRenderer markdown={solutionMarkdown} /></section>}</article><aside className="space-y-4 lg:sticky lg:top-24 lg:h-fit"><ProblemTableOfContents headings={headings} />{problem.sourceUrl && <a href={problem.sourceUrl} target="_blank" rel="noreferrer" className="block rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700">Open original problem ↗</a>}{problem.source.solutionPath && <a href={`https://github.com/${problem.source.repository}/blob/${problem.source.branch}/${problem.source.solutionPath}`} target="_blank" rel="noreferrer" className="block rounded-xl border border-slate-300 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 hover:border-blue-300">View on GitHub ↗</a>}</aside></div><div className="mt-10 space-y-8"><RelatedProblems problems={related} /><ProblemAdjacentNavigation previous={index > 0 ? orderedProblems[index - 1] : undefined} next={index >= 0 ? orderedProblems[index + 1] : undefined} /></div></div></main></>;
}

async function loadContent(identifier: string) {
  return (await problemCatalogService.findContentById(identifier)) ?? (await problemCatalogService.findContentBySlug(identifier));
}