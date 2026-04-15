import type { AppRole } from "@/types";

export function canManageUsers(role: AppRole) {
  return role === "ADMIN" || role === "HEAD";
}

export function canCreateTask(role: AppRole) {
  return role !== "AGENT";
}

export function canViewAnalytics(role: AppRole) {
  return role === "ADMIN" || role === "HEAD" || role === "TEAM_LEADER";
}
