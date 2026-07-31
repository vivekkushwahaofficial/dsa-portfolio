"use client";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

type DifficultyChartProps = {
    easy: number;
    medium: number;
    hard: number;
};

export default function DifficultyChart({
    easy,
    medium,
    hard,
}: DifficultyChartProps) {
    const data = [
        {
            difficulty: "Easy",
            solved: easy,
        },
        {
            difficulty: "Medium",
            solved: medium,
        },
        {
            difficulty: "Hard",
            solved: hard,
        },
    ];

    return (
        <div className="rounded-2xl bg-white p-6 shadow-md">
            <h2 className="mb-6 text-xl font-bold">
                Difficulty Distribution
            </h2>

            <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis dataKey="difficulty" />

                        <YAxis />

                        <Tooltip />

                        <Bar
                            dataKey="solved"
                            fill="#2563eb"
                            radius={[8, 8, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}