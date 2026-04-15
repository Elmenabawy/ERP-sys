import { Sidebar } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";
import { requireUser } from "@/lib/auth";

export default async function DashboardShellLayout({ children }: { children: React.ReactNode }) {
  await requireUser();

  return (
    <div className="min-h-screen md:flex">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="space-y-6 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
