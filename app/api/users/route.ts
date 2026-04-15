import { NextResponse } from "next/server";
import { sampleUsers } from "@/data/mock";
import { getSessionUser } from "@/lib/auth";
import { canManageUsers } from "@/lib/rbac";

export async function GET() {
  const user = await getSessionUser();
  if (!user || !canManageUsers(user.role)) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json(sampleUsers);
}
