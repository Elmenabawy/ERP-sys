import type { ReactNode } from "react";

export function Button({ children, type = "button" }: { children: ReactNode; type?: "button" | "submit" }) {
  return (
    <button type={type} className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">
      {children}
    </button>
  );
}
