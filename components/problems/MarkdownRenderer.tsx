import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";

import { slugify } from "@/lib/utils/markdown";

export function MarkdownRenderer({ markdown }: { markdown: string }) {
  return (
    <div className="prose prose-slate max-w-none prose-headings:scroll-mt-24 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl prose-img:border prose-img:border-slate-200">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          h2: ({ children }) => <h2 id={slugify(String(children))}>{children}</h2>,
          h3: ({ children }) => <h3 id={slugify(String(children))}>{children}</h3>,
          a: ({ href, children }) => <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel={href?.startsWith("http") ? "noreferrer" : undefined}>{children}</a>,
          blockquote: ({ children }) => <blockquote className="rounded-r-xl border-l-4 border-blue-400 bg-blue-50 not-italic text-slate-700">{children}</blockquote>,
          pre: ({ children }) => <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-6">{children}</pre>,
          code: ({ className, children, ...props }) => <code className={className ?? "rounded bg-slate-100 px-1.5 py-0.5 text-sm"} {...props}>{children}</code>,
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
