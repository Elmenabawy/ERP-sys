import Link from "next/link";
import type { DepartmentProductivity } from "@/data/mock";

export function DepartmentCard({ department }: { department: DepartmentProductivity }) {
  return (
    <Link
      href={`/dashboard/departments/${department.id}`}
      className="block rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
    >
      <h4 className="font-semibold text-gray-900 dark:text-gray-100">{department.name}</h4>
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
        <div className="rounded-lg bg-gray-50 p-2 dark:bg-gray-800">
          <p className="text-gray-500 dark:text-gray-400">Total</p>
          <p className="font-semibold">{department.totalTasks}</p>
        </div>
        <div className="rounded-lg bg-yellow-50 p-2 dark:bg-yellow-900/20">
          <p className="text-yellow-700 dark:text-yellow-300">Pending</p>
          <p className="font-semibold">{department.pendingTasks}</p>
        </div>
        <div className="rounded-lg bg-emerald-50 p-2 dark:bg-emerald-900/20">
          <p className="text-emerald-700 dark:text-emerald-300">Completed</p>
          <p className="font-semibold">{department.completedTasks}</p>
        </div>
        <div className="rounded-lg bg-orange-50 p-2 dark:bg-orange-900/20">
          <p className="text-orange-700 dark:text-orange-300">On Hold</p>
          <p className="font-semibold">{department.onHoldTasks}</p>
        </div>
      </div>
    </Link>
  );
}
