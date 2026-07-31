import type { ProblemAsset } from "@/types/problem";

type AssetsGalleryProps = {
  assets: ProblemAsset[];
};

const PREVIEW_KINDS = new Set<ProblemAsset["kind"]>(["image", "diagram"]);

export function AssetsGallery({ assets }: AssetsGalleryProps) {
  if (!assets.length) return null;

  const previews = assets.filter((asset) => PREVIEW_KINDS.has(asset.kind) || isImagePath(asset.path));
  const documents = assets.filter((asset) => !previews.includes(asset));

  return (
    <section aria-labelledby="assets-heading" className="mt-10 border-t border-slate-200 pt-8">
      <h2 id="assets-heading" className="text-xl font-bold text-slate-900">
        Assets
      </h2>

      {previews.length > 0 && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {previews.map((asset) => (
            <figure key={asset.path} className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <a href={asset.url} target="_blank" rel="noreferrer" className="block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset.url}
                  alt={asset.name}
                  className="max-h-80 w-full object-contain"
                  loading="lazy"
                />
              </a>
              <figcaption className="border-t border-slate-200 px-3 py-2 text-xs text-slate-500">
                {asset.name}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {documents.length > 0 && (
        <ul className={`grid gap-3 ${previews.length ? "mt-4" : "mt-4"} sm:grid-cols-2`}>
          {documents.map((asset) => (
            <li key={asset.path}>
              <a
                href={asset.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm font-semibold text-blue-600 hover:border-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span>{asset.name}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function isImagePath(path: string): boolean {
  return /\.(png|jpe?g|gif|webp|svg)$/i.test(path);
}
