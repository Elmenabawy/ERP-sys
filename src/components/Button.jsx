export default function Button({ children, variant = "primary", ...props }) {
  const variants = {
    primary: "bg-emerald-600 text-white hover:bg-emerald-700",
    secondary: "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${variants[variant] || variants.primary}`}
      {...props}
    >
      {children}
    </button>
  );
}
