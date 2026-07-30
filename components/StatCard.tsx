type StatCardProps = {
    title: string;
    value: number | string;
};

export default function StatCard({
    title,
    value,
}: StatCardProps) {
    return (
        <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="text-sm text-gray-500">{title}</h3>

            <p className="mt-2 text-3xl font-bold">
                {value}
            </p>
        </div>
    );
}