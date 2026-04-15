import { loginAction } from "@/actions/auth";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form action={loginAction} className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-900">
        <h1 className="text-2xl font-bold">Login</h1>
        <p className="text-sm text-gray-500">Use any valid email and 6+ chars password for demo login.</p>

        <div>
          <label className="mb-1 block text-sm font-medium">Email</label>
          <input name="email" type="email" required className="w-full rounded-xl border border-gray-300 px-3 py-2" />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Password</label>
          <input name="password" type="password" required className="w-full rounded-xl border border-gray-300 px-3 py-2" />
        </div>

        <Button type="submit">Sign in</Button>
      </form>
    </main>
  );
}
