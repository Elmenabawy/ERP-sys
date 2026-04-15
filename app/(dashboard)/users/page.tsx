import { Table } from "@/components/ui/Table";
import { sampleUsers } from "@/data/mock";

export default function UsersPage() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">User Management</h2>
      <Table headers={["Name", "Email", "Role", "Department"]}>
        {sampleUsers.map((user) => (
          <tr key={user.id} className="border-t border-gray-100 dark:border-gray-800">
            <td className="px-4 py-3">{user.name}</td>
            <td className="px-4 py-3">{user.email}</td>
            <td className="px-4 py-3">{user.role}</td>
            <td className="px-4 py-3">{user.department}</td>
          </tr>
        ))}
      </Table>
    </section>
  );
}
