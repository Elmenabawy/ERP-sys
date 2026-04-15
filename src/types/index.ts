export const ROLES = ["ADMIN", "HEAD", "TEAM_LEADER", "AGENT"] as const;
export type AppRole = (typeof ROLES)[number];

export const DEPARTMENTS = [
  "Tele Sales",
  "Sales",
  "CRO",
  "Graphic Design",
  "Social Media",
  "SEO",
  "Media Buying",
  "Account Management",
  "Influencers",
  "Operations",
  "IT",
  "HR",
] as const;

export type DepartmentName = (typeof DEPARTMENTS)[number];
