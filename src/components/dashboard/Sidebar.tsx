"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/tasks", label: "Tasks" },
  { href: "/users", label: "Users" },
  { href: "/departments", label: "Departments" },
  { href: "/clients", label: "Clients" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full border-r border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900 md:w-64">
      <p className="mb-4 rounded-xl bg-emerald-600 p-3 text-sm font-semibold text-white">Alfa Agency Control</p>
      <nav className="space-y-2">
        {navItems.map((item) => (
          // Active page gets stronger visual treatment for better orientation.
          <Link
            key={item.href}
            href={item.href}
            className={`block rounded-lg px-3 py-2 text-sm font-medium transition ${
              pathname === item.href
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
