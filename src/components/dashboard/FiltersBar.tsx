"use client";

import type { DepartmentTask } from "@/data/mock";

type Props = {
  status: string;
  employee: string;
  priority: string;
  employees: string[];
  onStatusChange: (value: string) => void;
  onEmployeeChange: (value: string) => void;
  onPriorityChange: (value: string) => void;
};

const statusOptions: DepartmentTask["status"][] = ["Pending", "In Progress", "Completed", "Hold"];
const priorityOptions: DepartmentTask["priority"][] = ["Low", "Medium", "High"];

export function FiltersBar({
  status,
  employee,
  priority,
  employees,
  onStatusChange,
  onEmployeeChange,
  onPriorityChange,
}: Props) {
  return (
    <div className="grid gap-3 rounded-xl bg-white p-3 shadow-sm dark:bg-gray-900 md:grid-cols-3">
      <select value={status} onChange={(e) => onStatusChange(e.target.value)} className="rounded-lg border border-gray-200 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800">
        <option value="All">All Statuses</option>
        {statusOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <select value={employee} onChange={(e) => onEmployeeChange(e.target.value)} className="rounded-lg border border-gray-200 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800">
        <option value="All">All Employees</option>
        {employees.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <select value={priority} onChange={(e) => onPriorityChange(e.target.value)} className="rounded-lg border border-gray-200 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800">
        <option value="All">All Priorities</option>
        {priorityOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
