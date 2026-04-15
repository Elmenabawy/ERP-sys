"use client";

type DataPoint = { name: string; count: number };

export function TaskChart({ data }: { data: DataPoint[] }) {
  const maxValue = Math.max(...data.map((item) => item.count), 1);

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-gray-900">
      <h3 className="mb-4 text-lg font-semibold">Completed vs Pending</h3>
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.name}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span>{item.name}</span>
              <span className="font-semibold">{item.count}</span>
            </div>
            <div className="h-3 rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                className="h-3 rounded-full bg-emerald-600"
                style={{ width: `${Math.max((item.count / maxValue) * 100, 8)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
