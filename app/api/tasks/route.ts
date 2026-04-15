import { NextResponse } from "next/server";
import { sampleTasks } from "@/data/mock";
import { getSessionUser } from "@/lib/auth";
import { canCreateTask } from "@/lib/rbac";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  return NextResponse.json(sampleTasks);
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user || !canCreateTask(user.role)) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const payload = await request.json();
  return NextResponse.json({ message: "Task created", payload }, { status: 201 });
}
