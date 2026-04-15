export default function Badge({ children, tone = "default" }) {
  const tones = {
    default: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200",
    confirmed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    cancelled: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
    pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
    highRisk: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
    mediumRisk: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
    lowRisk: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
  };

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone] || tones.default}`}>
      {children}
    </span>
  );
}
