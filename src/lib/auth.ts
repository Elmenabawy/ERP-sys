import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { AppRole } from "@/types";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "dev-insecure-secret");
const COOKIE_NAME = "agency_token";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: AppRole;
  department?: string;
};

export async function signSessionToken(payload: SessionUser) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(JWT_SECRET);
}

export async function verifySessionToken(token: string) {
  const { payload } = await jwtVerify(token, JWT_SECRET);
  return payload as unknown as SessionUser;
}

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    return await verifySessionToken(token);
  } catch {
    return null;
  }
}

export async function requireUser() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  return user;
}

export function hasRole(userRole: AppRole, allowedRoles: AppRole[]) {
  return allowedRoles.includes(userRole);
}

export const authCookieName = COOKIE_NAME;
