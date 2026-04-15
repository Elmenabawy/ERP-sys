"use client";

import type { DepartmentTask } from "@/data/mock";

export function ChartsSection({ tasks }: { tasks: DepartmentTask[] }) {
  const counts = {
    Pending: tasks.filter((t) => t.status === "Pending").length,
    "In Progress": tasks.filter((t) => t.status === "In Progress").length,
    Completed: tasks.filter((t) => t.status === "Completed").length,
    Hold: tasks.filter((t) => t.status === "Hold").length,
  };

  const total = tasks.length || 1;
  const pieStyle = {
    background: `conic-gradient(
      #f59e0b 0 ${(counts.Pending / total) * 100}%,
      #3b82f6 ${(counts.Pending / total) * 100}% ${((counts.Pending + counts["In Progress"]) / total) * 100}%,
      #10b981 ${((counts.Pending + counts["In Progress"]) / total) * 100}% ${((counts.Pending + counts["In Progress"] + counts.Completed) / total) * 100}%,
      #f97316 ${((counts.Pending + counts["In Progress"] + counts.Completed) / total) * 100}% 100%
    )`,
  };

  const timelineBuckets = tasks.reduce<Record<string, number>>((acc, task) => {
    const key = task.createdAt;
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});
  const timeline = Object.entries(timelineBuckets).sort(([a], [b]) => a.localeCompare(b));
  const maxCount = Math.max(...timeline.map(([, value]) => value), 1);

  return (
    <section className="grid gap-4 xl:grid-cols-2">
      <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-gray-900">
        <h3 className="mb-4 font-semibold">Tasks by Status</h3>
        <div className="flex items-center gap-6">
          <div className="h-36 w-36 rounded-full" style={pieStyle} />
          <div className="space-y-1 text-sm">
            <p><span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-500" /> Pending: {counts.Pending}</p>
            <p><span className="inline-block h-2.5 w-2.5 rounded-full bg-blue-500" /> In Progress: {counts["In Progress"]}</p>
            <p><span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" /> Completed: {counts.Completed}</p>
            <p><span className="inline-block h-2.5 w-2.5 rounded-full bg-orange-500" /> Hold: {counts.Hold}</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-gray-900">
        <h3 className="mb-4 font-semibold">Tasks Over Time</h3>
        <div className="space-y-2">
          {timeline.map(([date, value]) => (
            <div key={date}>
              <div className="mb-1 flex items-center justify-between text-xs text-gray-500">
                <span>{date}</span>
                <span>{value}</span>
              </div>
              <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-800">
                <div className="h-2 rounded-full bg-emerald-600" style={{ width: `${(value / maxCount) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
