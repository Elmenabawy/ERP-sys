import { Table } from "@/components/ui/Table";
import { sampleClients } from "@/data/mock";

export default function ClientsPage() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Client Management</h2>
      <Table headers={["Client", "Account Manager", "Tasks"]}>
        {sampleClients.map((client) => (
          <tr key={client.id} className="border-t border-gray-100 dark:border-gray-800">
            <td className="px-4 py-3">{client.name}</td>
            <td className="px-4 py-3">{client.manager}</td>
            <td className="px-4 py-3">{client.tasks}</td>
          </tr>
        ))}
      </Table>
    </section>
  );
}
