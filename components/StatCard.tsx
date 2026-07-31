import { ReactNode } from "react";

type StatCardProps = {
    title: string;
    value: number | string;
    subtitle?: string;
    icon?: ReactNode;
};

export default function StatCard({
    title,
    value,
    subtitle,
    icon,
}: StatCardProps) {
    return (
        <div className="rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>

                    <h2 className="mt-2 text-4xl font-bold text-gray-900">
                        {value}
                    </h2>

                    {subtitle && (
                        <p className="mt-2 text-sm text-gray-500">
                            {subtitle}
                        </p>
                    )}
                </div>

                {icon && (
                    <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                        {icon}
                    </div>
                )}
            </div>
        </div>
    );
}