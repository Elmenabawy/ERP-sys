import { NextResponse } from "next/server";
import { sampleClients } from "@/data/mock";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  return NextResponse.json(sampleClients);
}
