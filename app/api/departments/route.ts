import { NextResponse } from "next/server";
import { DEPARTMENTS } from "@/types";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  return NextResponse.json(DEPARTMENTS);
}
