"use client";

import { useMemo, useState } from "react";
import type { DepartmentTask } from "@/data/mock";
import { FiltersBar } from "./FiltersBar";

type SortKey = "taskName" | "client" | "assignedTo" | "status" | "priority" | "deadline";

export function TasksTable({ tasks }: { tasks: DepartmentTask[] }) {
  const [status, setStatus] = useState("All");
  const [employee, setEmployee] = useState("All");
  const [priority, setPriority] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey>("deadline");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [activeTab, setActiveTab] = useState<"overview" | "tasks" | "team">("overview");

  const employees = useMemo(() => Array.from(new Set(tasks.map((t) => t.assignedTo))), [tasks]);

  const filteredTasks = useMemo(() => {
    const byFilter = tasks.filter((task) => {
      const okStatus = status === "All" || task.status === status;
      const okEmployee = employee === "All" || task.assignedTo === employee;
      const okPriority = priority === "All" || task.priority === priority;
      return okStatus && okEmployee && okPriority;
    });

    return byFilter.sort((a, b) => {
      const va = String(a[sortKey]);
      const vb = String(b[sortKey]);
      const compare = va.localeCompare(vb);
      return sortDir === "asc" ? compare : -compare;
    });
  }, [tasks, status, employee, priority, sortKey, sortDir]);

  function onSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(key);
    setSortDir("asc");
  }

  function exportCsv() {
    const header = ["Task Name", "Client", "Assigned To", "Status", "Priority", "Deadline"];
    const rows = filteredTasks.map((task) => [task.taskName, task.client, task.assignedTo, task.status, task.priority, task.deadline]);
    const csv = [header, ...rows].map((row) => row.map((v) => `"${String(v).replaceAll("\"", "\"\"")}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "department-tasks.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => setActiveTab("overview")} className={`rounded-lg px-3 py-1.5 text-sm ${activeTab === "overview" ? "bg-emerald-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>Overview</button>
        <button onClick={() => setActiveTab("tasks")} className={`rounded-lg px-3 py-1.5 text-sm ${activeTab === "tasks" ? "bg-emerald-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>Tasks</button>
        <button onClick={() => setActiveTab("team")} className={`rounded-lg px-3 py-1.5 text-sm ${activeTab === "team" ? "bg-emerald-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>Team Performance</button>
        <button onClick={exportCsv} className="ml-auto rounded-lg bg-gray-900 px-3 py-1.5 text-sm text-white dark:bg-gray-100 dark:text-gray-900">Export CSV</button>
      </div>

      {activeTab !== "team" ? (
        <>
          <FiltersBar
            status={status}
            employee={employee}
            priority={priority}
            employees={employees}
            onStatusChange={setStatus}
            onEmployeeChange={setEmployee}
            onPriorityChange={setPriority}
          />

          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
            <div className="max-h-[460px] overflow-auto">
              <table className="min-w-full border-collapse text-left text-sm">
                <thead className="sticky top-0 z-10 bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="cursor-pointer border-b border-gray-200 px-4 py-3" onClick={() => onSort("taskName")}>Task Name</th>
                    <th className="cursor-pointer border-b border-gray-200 px-4 py-3" onClick={() => onSort("client")}>Client</th>
                    <th className="cursor-pointer border-b border-gray-200 px-4 py-3" onClick={() => onSort("assignedTo")}>Assigned To</th>
                    <th className="cursor-pointer border-b border-gray-200 px-4 py-3" onClick={() => onSort("status")}>Status</th>
                    <th className="cursor-pointer border-b border-gray-200 px-4 py-3" onClick={() => onSort("priority")}>Priority</th>
                    <th className="cursor-pointer border-b border-gray-200 px-4 py-3" onClick={() => onSort("deadline")}>Deadline</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTasks.map((task) => (
                    <tr key={task.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                      <td className="border-b border-gray-100 px-4 py-2">{task.taskName}</td>
                      <td className="border-b border-gray-100 px-4 py-2">{task.client}</td>
                      <td className="border-b border-gray-100 px-4 py-2">{task.assignedTo}</td>
                      <td className="border-b border-gray-100 px-4 py-2">{task.status}</td>
                      <td className="border-b border-gray-100 px-4 py-2">{task.priority}</td>
                      <td className="border-b border-gray-100 px-4 py-2">{task.deadline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-gray-900">
          <p className="text-sm text-gray-500">Team Performance tab is ready for per-member KPIs and SLA scoring.</p>
        </div>
      )}
    </section>
  );
}
