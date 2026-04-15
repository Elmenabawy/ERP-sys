import { Card } from "@/components/ui/Card";
import { TaskChart } from "@/components/dashboard/TaskChart";
import { DepartmentCard } from "@/components/dashboard/DepartmentCard";
import { dashboardStats, departmentProductivity, taskStatusData } from "@/data/mock";
import { requireUser } from "@/lib/auth";

export default async function DashboardPage() {
  const user = await requireUser();
  const isAdmin = user.role === "ADMIN";

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-emerald-900 dark:border-emerald-900/40 dark:bg-emerald-900/20 dark:text-emerald-200">
        <p className="text-sm">
          Welcome to <span className="font-semibold">Alfa</span>. Signed in as{" "}
          <span className="font-semibold">{user.role}</span>
          {user.department ? ` - ${user.department}` : ""}.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <Card key={stat.label} title={stat.label} value={stat.value} />
        ))}
      </div>

      <TaskChart data={taskStatusData} />

      {isAdmin ? (
        <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-gray-900">
          <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">Department Productivity (Admin View)</h3>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {departmentProductivity.map((department) => (
              <DepartmentCard key={department.id} department={department} />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
