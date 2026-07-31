export async function getLeetCodeStats() {
    const res = await fetch(
        "https://raw.githubusercontent.com/vivekkushwahaofficial/leetcode-solutions/main/stats/dashboard.json",
        {
            cache: "no-store",
        }
    );

    if (!res.ok) {
        throw new Error("Failed to fetch LeetCode stats");
    }

    return res.json();
}