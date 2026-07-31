import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { getLeetCodeStats } from "@/lib/github";
import StatCard from "@/components/StatCard";
import { getLeetCodeLiveStats } from "@/lib/leetcode";
import DifficultyChart from "@/components/DifficultyChart";

import {
  Trophy,
  Code2,
  BookOpen,
  Flame,
} from "lucide-react";

export default async function Home() {
  const dashboard = await getLeetCodeStats();
  const liveStats = await getLeetCodeLiveStats("vivekkushwahaofficial");

  console.log(liveStats);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100">
        <div className="mx-auto max-w-7xl space-y-10 p-8">
          <Hero />

          <section className="space-y-2">
            <h2 className="flex items-center gap-2 text-3xl font-bold text-gray-800">
              📊 Overview
            </h2>

            <p className="text-gray-600">
              A quick summary of my DSA journey across LeetCode and GeeksforGeeks.
            </p>

            <div className="mt-4 h-1 w-24 rounded-full bg-blue-600"></div>
          </section>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Solved"
              value={liveStats.totalSolved + 2}
              subtitle="Across all platforms"
              icon={<Trophy size={28} />}
            />

            <StatCard
              title="LeetCode"
              value={liveStats.totalSolved}
              subtitle="Problems solved"
              icon={<Code2 size={28} />}
            />

            <StatCard
              title="GeeksforGeeks"
              value={2}
              subtitle="Problems solved"
              icon={<BookOpen size={28} />}
            />

            <StatCard
              title="Easy"
              value={liveStats.easy}
              subtitle="Difficulty level"
              icon={<Flame size={28} />}
            />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <DifficultyChart
            easy={liveStats.easy}
            medium={liveStats.medium}
            hard={liveStats.hard}
          />

          <div className="rounded-2xl bg-white p-6 shadow-md">
            <h2 className="mb-6 text-xl font-bold">
              Recent Activity
            </h2>

            <ul className="space-y-4 text-gray-700">
              <li>✅ Two Sum</li>
              <li>✅ Valid Parentheses</li>
              <li>✅ Merge Sorted Array</li>
              <li>✅ Best Time to Buy Stock</li>
            </ul>
          </div>
        </div>
      </main >
    </>
  );
}