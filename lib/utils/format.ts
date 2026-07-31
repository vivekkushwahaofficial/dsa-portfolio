export function formatDate(value?: string): string | undefined {
  if (!value) return undefined;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function formatPlatformLabel(platform: string): string {
  if (platform === "gfg") return "GeeksforGeeks";
  if (platform === "codeforces") return "Codeforces";
  return "LeetCode";
}
