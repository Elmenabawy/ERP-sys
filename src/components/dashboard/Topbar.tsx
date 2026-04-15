import Link from "next/link";
import { authCookieName } from "@/lib/auth";
import { cookies } from "next/headers";

export async function Topbar() {
  const cookieStore = await cookies();
  const isLoggedIn = Boolean(cookieStore.get(authCookieName)?.value);

  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-900">
      <div>
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Alfa Agency Management</h1>
        <p className="text-xs text-gray-500 dark:text-gray-400">Role-aware performance workspace</p>
      </div>
      <nav className="flex items-center gap-3 text-sm">
        {isLoggedIn ? (
          <Link className="rounded-lg bg-gray-100 px-3 py-1.5 hover:bg-gray-200 dark:bg-gray-800" href="/api/auth/login?logout=1">
            Logout
          </Link>
        ) : (
          <Link className="rounded-lg bg-emerald-600 px-3 py-1.5 text-white hover:bg-emerald-700" href="/login">
            Login
          </Link>
        )}
      </nav>
    </header>
  );
}
