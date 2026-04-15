export default function Card({ title, value, subtitle, children }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800">
      {title ? <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p> : null}
      {value ? <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">{value}</h3> : null}
      {subtitle ? <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{subtitle}</p> : null}
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}
