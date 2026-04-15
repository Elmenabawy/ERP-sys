import Badge from "../components/Badge";
import Table from "../components/Table";

export default function CustomersPage({ data, isLoading }) {
  if (isLoading) {
    return <p className="text-sm text-gray-500">???? ????? ?????? ???????...</p>;
  }

  const columns = [
    { key: "name", label: "Customer Name" },
    { key: "phone", label: "Phone" },
    { key: "totalOrders", label: "Total Orders" },
    { key: "cancelledOrders", label: "Cancelled Orders" },
    { key: "confirmationRate", label: "Confirmation Rate" },
    { key: "risk", label: "Risk" },
  ];

  return (
    <Table
      columns={columns}
      data={data.customers}
      renderRow={(customer) => (
        <tr key={customer.phone} className="border-t border-gray-100 dark:border-gray-700">
          <td className="px-4 py-3 font-semibold">{customer.name}</td>
          <td className="px-4 py-3">{customer.phone}</td>
          <td className="px-4 py-3">{customer.totalOrders}</td>
          <td className="px-4 py-3">{customer.cancelledOrders}</td>
          <td className="px-4 py-3">{customer.confirmationRate}%</td>
          <td className="px-4 py-3">
            <Badge tone={customer.risk === "High" ? "highRisk" : customer.risk === "Medium" ? "mediumRisk" : "lowRisk"}>
              {customer.risk}
            </Badge>
          </td>
        </tr>
      )}
    />
  );
}
