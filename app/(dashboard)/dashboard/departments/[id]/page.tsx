import Link from "next/link";
import { notFound } from "next/navigation";
import { ChartsSection } from "@/components/dashboard/ChartsSection";
import { KPIStats } from "@/components/dashboard/KPIStats";
import { TasksTable } from "@/components/dashboard/TasksTable";
import { getDepartmentProductivityById } from "@/data/mock";

export default async function DepartmentProductivityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const department = getDepartmentProductivityById(id);

  if (!department) notFound();

  const completionRate = department.totalTasks ? Math.round((department.completedTasks / department.totalTasks) * 100) : 0;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{department.name} Productivity</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Google Sheets style operational view with filters, sorting, and export.</p>
        </div>
        <Link href="/dashboard" className="rounded-lg bg-gray-900 px-3 py-2 text-sm text-white dark:bg-gray-100 dark:text-gray-900">
          Back to Dashboard
        </Link>
      </div>

      <KPIStats
        items={[
          { label: "Total Tasks", value: department.totalTasks },
          { label: "Completed", value: department.completedTasks, tone: "green" },
          { label: "Pending", value: department.pendingTasks, tone: "yellow" },
          { label: "On Hold", value: department.onHoldTasks, tone: "orange" },
          { label: "Completion Rate %", value: `${completionRate}%`, tone: "default" },
        ]}
      />

      <ChartsSection tasks={department.tasks} />

      <TasksTable tasks={department.tasks} />
    </section>
  );
}
