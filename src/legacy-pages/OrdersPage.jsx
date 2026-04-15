import { useMemo, useState } from "react";
import Badge from "../components/Badge";
import Table from "../components/Table";

const statusOptions = ["all", "confirmed", "cancelled", "pending"];

export default function OrdersPage({ data, isLoading }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const filteredOrders = useMemo(() => {
    return data.orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.customerName.toLowerCase().includes(search.toLowerCase()) ||
        order.phone.includes(search);
      const matchesStatus = status === "all" || order.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [data.orders, search, status]);

  if (isLoading) {
    return <p className="text-sm text-gray-500">???? ????? ?????? ???????...</p>;
  }

  const columns = [
    { key: "id", label: "Order ID" },
    { key: "customerName", label: "Customer Name" },
    { key: "phone", label: "Phone" },
    { key: "amount", label: "Amount" },
    { key: "status", label: "Status" },
    { key: "risk", label: "Risk Score" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="??? ??????? ????? ?? ??????"
          className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm outline-none focus:border-emerald-500 dark:border-gray-700 dark:bg-gray-800"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm outline-none focus:border-emerald-500 dark:border-gray-700 dark:bg-gray-800"
        >
          {statusOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <Table
        columns={columns}
        data={filteredOrders}
        renderRow={(order) => (
          <tr key={order.id} className="border-t border-gray-100 dark:border-gray-700">
            <td className="px-4 py-3 font-semibold">{order.id}</td>
            <td className="px-4 py-3">{order.customerName}</td>
            <td className="px-4 py-3">{order.phone}</td>
            <td className="px-4 py-3">{order.amount} ?.?</td>
            <td className="px-4 py-3">
              <Badge tone={order.status}>{order.status}</Badge>
            </td>
            <td className="px-4 py-3">
              <Badge
                tone={order.risk === "High" ? "highRisk" : order.risk === "Medium" ? "mediumRisk" : "lowRisk"}
              >
                {order.risk}
              </Badge>
            </td>
          </tr>
        )}
      />
    </div>
  );
}
