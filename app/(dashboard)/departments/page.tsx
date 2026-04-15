import { Badge } from "@/components/ui/Badge";
import { DEPARTMENTS } from "@/types";
import { sampleUsers } from "@/data/mock";

export default function DepartmentsPage() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Department Management</h2>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {DEPARTMENTS.map((department) => {
          const members = sampleUsers.filter((user) => user.department === department);
          const heads = members.filter((m) => m.role === "HEAD");
          const leaders = members.filter((m) => m.role === "TEAM_LEADER");
          const agents = members.filter((m) => m.role === "AGENT");

          return (
            <div key={department} className="rounded-xl bg-white p-4 shadow-sm dark:bg-gray-900">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">{department}</h3>
                <Badge color="blue">{members.length} members</Badge>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="mb-1 font-medium text-gray-700 dark:text-gray-300">Head of Department</p>
                  <p className="text-gray-600 dark:text-gray-400">{heads.map((u) => u.name).join(", ") || "Not assigned"}</p>
                </div>
                <div>
                  <p className="mb-1 font-medium text-gray-700 dark:text-gray-300">Team Leaders</p>
                  <p className="text-gray-600 dark:text-gray-400">{leaders.map((u) => u.name).join(", ") || "Not assigned"}</p>
                </div>
                <div>
                  <p className="mb-1 font-medium text-gray-700 dark:text-gray-300">Agents/Employees</p>
                  <p className="text-gray-600 dark:text-gray-400">{agents.map((u) => u.name).join(", ") || "Not assigned"}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
