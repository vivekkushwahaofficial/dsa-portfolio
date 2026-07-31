type ProblemPaginationProps = { page: number; pageCount: number; query: Record<string, string | undefined> };

export function ProblemPagination({ page, pageCount, query }: ProblemPaginationProps) {
  if (pageCount <= 1) return null;
  const hrefFor = (targetPage: number) => {
    const params = new URLSearchParams(Object.entries({ ...query, page: String(targetPage) }).filter((entry): entry is [string, string] => Boolean(entry[1])));
    return `/problems?${params.toString()}`;
  };
  return <nav aria-label="Pagination" className="flex items-center justify-between text-sm"><a className="rounded-lg border border-slate-300 px-3 py-2 disabled:opacity-50" href={page > 1 ? hrefFor(page - 1) : undefined}>Previous</a><span className="text-slate-600">Page {page} of {pageCount}</span><a className="rounded-lg border border-slate-300 px-3 py-2" href={page < pageCount ? hrefFor(page + 1) : undefined}>Next</a></nav>;
}
