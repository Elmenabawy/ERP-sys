type KPIItem = {
  label: string;
  value: string | number;
  tone?: "default" | "green" | "yellow" | "orange";
};

export function KPIStats({ items }: { items: KPIItem[] }) {
  const toneClass = {
    default: "bg-gray-50 dark:bg-gray-800",
    green: "bg-emerald-50 dark:bg-emerald-900/20",
    yellow: "bg-yellow-50 dark:bg-yellow-900/20",
    orange: "bg-orange-50 dark:bg-orange-900/20",
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
      {items.map((item) => (
        <div key={item.label} className={`rounded-xl p-4 ${toneClass[item.tone ?? "default"]}`}>
          <p className="text-xs text-gray-500 dark:text-gray-400">{item.label}</p>
          <p className="mt-1 text-xl font-semibold text-gray-900 dark:text-gray-100">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
