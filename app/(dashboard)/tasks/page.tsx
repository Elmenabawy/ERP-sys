import { Badge } from "@/components/ui/Badge";
import { Table } from "@/components/ui/Table";
import { sampleTasks } from "@/data/mock";

export default function TasksPage() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Task Board</h2>
      <div className="grid gap-3 md:grid-cols-3">
        <input placeholder="Search by title or client" className="rounded-xl border border-gray-300 px-3 py-2" />
        <select className="rounded-xl border border-gray-300 px-3 py-2">
          <option>All Departments</option>
          <option>Graphic Design</option>
          <option>Social Media</option>
        </select>
        <select className="rounded-xl border border-gray-300 px-3 py-2">
          <option>All Statuses</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>

      <Table headers={["Title", "Client", "Department", "Assignee", "Status", "Priority", "Deadline"]}>
        {sampleTasks.map((task) => (
          <tr key={task.id} className="border-t border-gray-100 dark:border-gray-800">
            <td className="px-4 py-3 font-medium">{task.title}</td>
            <td className="px-4 py-3">{task.clientName}</td>
            <td className="px-4 py-3">{task.assignedDepartment}</td>
            <td className="px-4 py-3">{task.assignedUser}</td>
            <td className="px-4 py-3">
              <Badge color={task.status === "COMPLETED" ? "green" : task.status === "IN_PROGRESS" ? "blue" : "yellow"}>
                {task.status}
              </Badge>
            </td>
            <td className="px-4 py-3">{task.priority}</td>
            <td className="px-4 py-3">{task.deadline}</td>
          </tr>
        ))}
      </Table>
    </section>
  );
}
