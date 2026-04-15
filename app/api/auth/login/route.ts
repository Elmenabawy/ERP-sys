import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authCookieName, signSessionToken } from "@/lib/auth";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const token = await signSessionToken({
    id: "api-admin",
    name: "API Admin",
    email: parsed.data.email,
    role: "ADMIN",
    department: "Operations",
  });

  const cookieStore = await cookies();
  cookieStore.set(authCookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  return NextResponse.json({ message: "Logged in" });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const shouldLogout = url.searchParams.get("logout") === "1";
  if (shouldLogout) {
    const cookieStore = await cookies();
    cookieStore.delete(authCookieName);
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.json({ message: "Use POST to login" });
}
