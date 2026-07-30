import StatCard from "@/components/StatCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="mb-8 text-4xl font-bold">
        DSA Portfolio Dashboard
      </h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        <StatCard title="Total Solved" value={96} />
        <StatCard title="LeetCode" value={94} />
        <StatCard title="GeeksforGeeks" value={2} />
        <StatCard title="Easy" value={53} />
      </div>
    </main>
  );
}