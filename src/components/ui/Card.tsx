import type { ReactNode } from "react";

export function Card({ title, value, children }: { title: string; value?: string | number; children?: ReactNode }) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-gray-900">
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      {value !== undefined ? <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-gray-100">{value}</p> : null}
      {children}
    </div>
  );
}
