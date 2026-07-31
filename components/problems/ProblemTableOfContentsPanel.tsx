"use client";

import { useState } from "react";

import type { MarkdownHeading } from "@/lib/utils/markdown";

type ProblemTableOfContentsPanelProps = {
  headings: MarkdownHeading[];
};

export function ProblemTableOfContentsPanel({ headings }: ProblemTableOfContentsPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!headings.length) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm lg:border-0 lg:bg-transparent lg:shadow-none">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="problem-toc-panel"
        className="flex w-full items-center justify-between px-5 py-4 text-left lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <span className="text-sm font-bold uppercase tracking-wide text-slate-500">On this page</span>
        <span aria-hidden="true" className="text-slate-400">{isOpen ? "−" : "+"}</span>
      </button>

      <nav
        id="problem-toc-panel"
        aria-label="Table of contents"
        className={`${isOpen ? "block" : "hidden"} border-t border-slate-200 px-5 pb-5 lg:block lg:border-0 lg:p-0`}
      >
        <h2 className="mb-3 hidden text-sm font-bold uppercase tracking-wide text-slate-500 lg:block">
          On this page
        </h2>
        <ul className="space-y-2">
          {headings.map((heading) => (
            <li key={`${heading.id}-${heading.text}`}>
              <a
                href={`#${heading.id}`}
                className={`block text-sm text-slate-600 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  heading.depth === 3 ? "pl-4" : "font-medium"
                }`}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
