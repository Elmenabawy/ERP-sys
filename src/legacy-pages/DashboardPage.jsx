import Card from "../components/Card";
import Table from "../components/Table";
import Badge from "../components/Badge";
import LineChart from "../components/LineChart";

export default function DashboardPage({ data, isLoading }) {
  if (isLoading || !data.stats) {
    return <p className="text-sm text-gray-500">???? ????? ?????? ???? ??????...</p>;
  }

  const { stats, orders } = data;

  const recentColumns = [
    { key: "id", label: "??? ?????" },
    { key: "customerName", label: "??????" },
    { key: "amount", label: "??????" },
    { key: "status", label: "??????" },
  ];

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card title="?????? ???????" value={stats.totalOrders.toLocaleString()} />
        <Card title="??????? ???????" value={stats.confirmedOrders.toLocaleString()} />
        <Card title="??????? ???????" value={stats.cancelledOrders.toLocaleString()} />
        <Card title="???? ???????" value={`${stats.confirmationRate}%`} />
      </section>

      <section className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800">
        <h3 className="mb-4 text-lg font-bold">????? ???? ???????</h3>
        <LineChart data={stats.trend} />
      </section>

      <section>
        <h3 className="mb-3 text-lg font-bold">??? ???????</h3>
        <Table
          columns={recentColumns}
          data={orders.slice(0, 5)}
          renderRow={(order) => (
            <tr key={order.id} className="border-t border-gray-100 dark:border-gray-700">
              <td className="px-4 py-3 font-semibold">{order.id}</td>
              <td className="px-4 py-3">{order.customerName}</td>
              <td className="px-4 py-3">{order.amount} ?.?</td>
              <td className="px-4 py-3">
                <Badge tone={order.status}>{order.status}</Badge>
              </td>
            </tr>
          )}
        />
      </section>
    </div>
  );
}
