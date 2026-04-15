import { useEffect, useMemo, useState } from "react";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import OrdersPage from "./pages/OrdersPage";
import CustomersPage from "./pages/CustomersPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import SettingsPage from "./pages/SettingsPage";
import { fetchAnalytics, fetchCustomers, fetchOrders, fetchSettings, fetchStats } from "./services/api";
import { useDarkMode } from "./hooks/useDarkMode";

const PAGE_MAP = {
  dashboard: DashboardPage,
  orders: OrdersPage,
  customers: CustomersPage,
  analytics: AnalyticsPage,
  settings: SettingsPage,
};

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [data, setData] = useState({
    stats: null,
    orders: [],
    customers: [],
    analytics: null,
    settings: null,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [darkMode, setDarkMode] = useDarkMode();

  useEffect(() => {
    let mounted = true;

    async function loadData() {
      setIsLoading(true);
      const [stats, orders, customers, analytics, settings] = await Promise.all([
        fetchStats(),
        fetchOrders(),
        fetchCustomers(),
        fetchAnalytics(),
        fetchSettings(),
      ]);

      if (mounted) {
        setData({ stats, orders, customers, analytics, settings });
        setIsLoading(false);
      }
    }

    loadData();
    return () => {
      mounted = false;
    };
  }, []);

  const CurrentPage = useMemo(() => PAGE_MAP[activePage] || DashboardPage, [activePage]);

  return (
    <DashboardLayout
      activePage={activePage}
      onNavigate={setActivePage}
      merchantName="???? ??????"
      subscription="Pro Plan"
      darkMode={darkMode}
      onToggleDarkMode={() => setDarkMode((prev) => !prev)}
    >
      <CurrentPage data={data} isLoading={isLoading} />
    </DashboardLayout>
  );
}
