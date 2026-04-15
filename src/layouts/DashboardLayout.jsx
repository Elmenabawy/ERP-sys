import Button from "../components/Button";

const navItems = [
  { key: "dashboard", label: "???? ??????" },
  { key: "orders", label: "???????" },
  { key: "customers", label: "???????" },
  { key: "analytics", label: "?????????" },
  { key: "settings", label: "?????????" },
];

export default function DashboardLayout({
  activePage,
  onNavigate,
  merchantName,
  subscription,
  darkMode,
  onToggleDarkMode,
  children,
}) {
  return (
    <div dir="rtl" className="min-h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <div className="flex min-h-screen flex-col md:flex-row">
        <aside className="w-full bg-white p-4 shadow-sm dark:bg-gray-800 md:w-72">
          <div className="mb-6 rounded-xl bg-emerald-600 p-4 text-white">
            <p className="text-sm">WhatsApp + COD</p>
            <h2 className="text-lg font-bold">Merchant Suite</h2>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => onNavigate(item.key)}
                className={`w-full rounded-xl px-4 py-2 text-right text-sm font-semibold transition ${
                  activePage === item.key
                    ? "bg-emerald-600 text-white"
                    : "text-gray-700 hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="flex-1">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-800 md:px-6">
            <div>
              <h1 className="font-bold">{merchantName}</h1>
              <span className="mt-1 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                {subscription}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" onClick={onToggleDarkMode}>
                {darkMode ? "????? ??????" : "????? ??????"}
              </Button>
              <Button variant="danger">????? ??????</Button>
            </div>
          </header>

          <main className="p-4 md:p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
