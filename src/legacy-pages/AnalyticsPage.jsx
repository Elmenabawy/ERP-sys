import Card from "../components/Card";
import Badge from "../components/Badge";
import LineChart from "../components/LineChart";

export default function AnalyticsPage({ data, isLoading }) {
  if (isLoading || !data.analytics) {
    return <p className="text-sm text-gray-500">???? ????? ?????????...</p>;
  }

  const { analytics } = data;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Card title="????????? ???? ?? ?????" value={`${analytics.revenueSaved.toLocaleString()} ?.?`} />
        <Card title="???? ???????" value={`${analytics.cancellationRate}%`} />
      </div>

      <Card title="????? ???????">
        <LineChart data={analytics.confirmationTrend} />
      </Card>

      <Card title="??????? ????? ???????">
        <div className="space-y-2">
          {analytics.highRiskCustomers.map((customer) => (
            <div key={customer.phone} className="flex items-center justify-between rounded-xl border border-gray-100 p-3 dark:border-gray-700">
              <div>
                <p className="font-semibold">{customer.name}</p>
                <p className="text-sm text-gray-500">{customer.phone}</p>
              </div>
              <Badge tone="highRisk">High Risk</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
