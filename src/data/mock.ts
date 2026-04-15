import type { DepartmentName } from "@/types";

export const dashboardStats = [
  { label: "Total Tasks", value: 248 },
  { label: "Completed", value: 181 },
  { label: "Pending", value: 67 },
  { label: "Productivity", value: "83%" },
];

export const taskStatusData = [
  { name: "Pending", count: 67 },
  { name: "In Progress", count: 41 },
  { name: "Completed", count: 181 },
];

export const departmentTaskData: { department: DepartmentName; tasks: number }[] = [
  { department: "Tele Sales", tasks: 12 },
  { department: "Sales", tasks: 21 },
  { department: "CRO", tasks: 16 },
  { department: "Graphic Design", tasks: 29 },
  { department: "Social Media", tasks: 25 },
  { department: "SEO", tasks: 19 },
  { department: "Media Buying", tasks: 17 },
  { department: "Account Management", tasks: 31 },
  { department: "Influencers", tasks: 10 },
  { department: "Operations", tasks: 23 },
  { department: "IT", tasks: 21 },
  { department: "HR", tasks: 24 },
];

export const sampleTasks = [
  {
    id: "TASK-001",
    title: "Brand identity refresh",
    clientName: "Acme Store",
    assignedDepartment: "Graphic Design",
    assignedUser: "Laila Hassan",
    status: "IN_PROGRESS",
    priority: "HIGH",
    deadline: "2026-04-15",
  },
  {
    id: "TASK-002",
    title: "SEO technical audit",
    clientName: "Zid Fashion",
    assignedDepartment: "SEO",
    assignedUser: "Mansour Ali",
    status: "PENDING",
    priority: "MEDIUM",
    deadline: "2026-04-20",
  },
];

export const sampleUsers = [
  { id: "U1", name: "Amina Noor", email: "amina@agency.com", role: "HEAD", department: "Sales" },
  { id: "U2", name: "Karim Adel", email: "karim@agency.com", role: "TEAM_LEADER", department: "Social Media" },
  { id: "U3", name: "Huda Sami", email: "huda@agency.com", role: "AGENT", department: "Graphic Design" },
  { id: "U4", name: "Mariam Nader", email: "mariam@agency.com", role: "HEAD", department: "Graphic Design" },
  { id: "U5", name: "Youssef Sami", email: "youssef@agency.com", role: "TEAM_LEADER", department: "Sales" },
  { id: "U6", name: "Dina Rami", email: "dina@agency.com", role: "AGENT", department: "Sales" },
  { id: "U7", name: "Salma Hamdy", email: "salma@agency.com", role: "HEAD", department: "SEO" },
  { id: "U8", name: "Tarek Fathy", email: "tarek@agency.com", role: "TEAM_LEADER", department: "SEO" },
  { id: "U9", name: "Nouran Ali", email: "nouran@agency.com", role: "AGENT", department: "SEO" },
];

export const productivityByDepartment = [
  { department: "Sales", completed: 31, pending: 8, productivity: 79 },
  { department: "Graphic Design", completed: 28, pending: 11, productivity: 72 },
  { department: "Social Media", completed: 22, pending: 6, productivity: 78 },
  { department: "SEO", completed: 24, pending: 9, productivity: 73 },
  { department: "Account Management", completed: 30, pending: 10, productivity: 75 },
];

export const sampleClients = [
  { id: "C1", name: "Acme Store", manager: "Nour Ahmed", tasks: 16 },
  { id: "C2", name: "Royal Beauty", manager: "Rana Emad", tasks: 11 },
];

export type DepartmentId =
  | "tele-sales"
  | "sales"
  | "cro"
  | "graphic-design"
  | "social-media"
  | "seo"
  | "media-buying"
  | "account-management"
  | "influencers"
  | "operations"
  | "it"
  | "hr";

export type DepartmentTask = {
  id: string;
  taskName: string;
  client: string;
  assignedTo: string;
  status: "Pending" | "In Progress" | "Completed" | "Hold";
  priority: "Low" | "Medium" | "High";
  deadline: string;
  createdAt: string;
};

export type DepartmentProductivity = {
  id: DepartmentId;
  name: string;
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  onHoldTasks: number;
  tasks: DepartmentTask[];
};

const departmentTasks: Record<DepartmentId, DepartmentTask[]> = {
  "tele-sales": [
    { id: "TS-1", taskName: "Follow-up campaign leads", client: "Acme Store", assignedTo: "Dina Rami", status: "Pending", priority: "High", deadline: "2026-04-12", createdAt: "2026-04-01" },
    { id: "TS-2", taskName: "Daily call quality audit", client: "Royal Beauty", assignedTo: "Youssef Sami", status: "Completed", priority: "Medium", deadline: "2026-04-09", createdAt: "2026-03-29" },
  ],
  sales: [
    { id: "SA-1", taskName: "Close Q2 deal pipeline", client: "Alfa Pharma", assignedTo: "Amina Noor", status: "In Progress", priority: "High", deadline: "2026-04-18", createdAt: "2026-04-02" },
    { id: "SA-2", taskName: "Upsell premium package", client: "Acme Store", assignedTo: "Youssef Sami", status: "Completed", priority: "Medium", deadline: "2026-04-10", createdAt: "2026-03-28" },
    { id: "SA-3", taskName: "Enterprise outreach", client: "Zid Fashion", assignedTo: "Dina Rami", status: "Hold", priority: "Low", deadline: "2026-04-22", createdAt: "2026-04-03" },
  ],
  cro: [
    { id: "CR-1", taskName: "Landing page A/B test", client: "Royal Beauty", assignedTo: "Nouran Ali", status: "Pending", priority: "High", deadline: "2026-04-16", createdAt: "2026-04-01" },
    { id: "CR-2", taskName: "Checkout flow analysis", client: "Acme Store", assignedTo: "Mansour Ali", status: "Completed", priority: "Medium", deadline: "2026-04-11", createdAt: "2026-03-30" },
  ],
  "graphic-design": [
    { id: "GD-1", taskName: "Instagram carousel design", client: "Royal Beauty", assignedTo: "Huda Sami", status: "Completed", priority: "High", deadline: "2026-04-08", createdAt: "2026-03-27" },
    { id: "GD-2", taskName: "Brand guideline revamp", client: "Acme Store", assignedTo: "Mariam Nader", status: "In Progress", priority: "High", deadline: "2026-04-19", createdAt: "2026-04-02" },
    { id: "GD-3", taskName: "Ad static pack", client: "Zid Fashion", assignedTo: "Huda Sami", status: "Pending", priority: "Medium", deadline: "2026-04-15", createdAt: "2026-04-01" },
  ],
  "social-media": [
    { id: "SM-1", taskName: "Weekly content calendar", client: "Acme Store", assignedTo: "Karim Adel", status: "Completed", priority: "Medium", deadline: "2026-04-07", createdAt: "2026-03-26" },
    { id: "SM-2", taskName: "Influencer launch post", client: "Royal Beauty", assignedTo: "Karim Adel", status: "Pending", priority: "High", deadline: "2026-04-14", createdAt: "2026-04-01" },
  ],
  seo: [
    { id: "SE-1", taskName: "Technical SEO audit", client: "Zid Fashion", assignedTo: "Tarek Fathy", status: "In Progress", priority: "High", deadline: "2026-04-20", createdAt: "2026-04-03" },
    { id: "SE-2", taskName: "Keyword cluster update", client: "Acme Store", assignedTo: "Nouran Ali", status: "Completed", priority: "Medium", deadline: "2026-04-10", createdAt: "2026-03-29" },
    { id: "SE-3", taskName: "Backlink outreach", client: "Royal Beauty", assignedTo: "Salma Hamdy", status: "Hold", priority: "Low", deadline: "2026-04-23", createdAt: "2026-04-04" },
  ],
  "media-buying": [
    { id: "MB-1", taskName: "Meta ads optimization", client: "Acme Store", assignedTo: "Mansour Ali", status: "Pending", priority: "High", deadline: "2026-04-17", createdAt: "2026-04-03" },
    { id: "MB-2", taskName: "TikTok budget pacing", client: "Royal Beauty", assignedTo: "Karim Adel", status: "Completed", priority: "Medium", deadline: "2026-04-09", createdAt: "2026-03-28" },
  ],
  "account-management": [
    { id: "AM-1", taskName: "Monthly performance review", client: "Acme Store", assignedTo: "Nour Ahmed", status: "Completed", priority: "High", deadline: "2026-04-08", createdAt: "2026-03-27" },
    { id: "AM-2", taskName: "Client strategy sync", client: "Zid Fashion", assignedTo: "Rana Emad", status: "In Progress", priority: "Medium", deadline: "2026-04-13", createdAt: "2026-04-01" },
  ],
  influencers: [
    { id: "IN-1", taskName: "Creator shortlist", client: "Royal Beauty", assignedTo: "Salma Hamdy", status: "Pending", priority: "Medium", deadline: "2026-04-18", createdAt: "2026-04-02" },
    { id: "IN-2", taskName: "Campaign deliverables", client: "Acme Store", assignedTo: "Nouran Ali", status: "Completed", priority: "High", deadline: "2026-04-11", createdAt: "2026-03-30" },
  ],
  operations: [
    { id: "OP-1", taskName: "SLA compliance review", client: "Internal", assignedTo: "Admin Ops", status: "Completed", priority: "Medium", deadline: "2026-04-08", createdAt: "2026-03-29" },
    { id: "OP-2", taskName: "Resource allocation", client: "Internal", assignedTo: "Admin Ops", status: "Pending", priority: "High", deadline: "2026-04-14", createdAt: "2026-04-02" },
  ],
  it: [
    { id: "IT-1", taskName: "CRM integration support", client: "Internal", assignedTo: "IT Team", status: "In Progress", priority: "High", deadline: "2026-04-16", createdAt: "2026-04-01" },
    { id: "IT-2", taskName: "Access policy audit", client: "Internal", assignedTo: "IT Team", status: "Completed", priority: "Medium", deadline: "2026-04-10", createdAt: "2026-03-30" },
  ],
  hr: [
    { id: "HR-1", taskName: "Quarterly training plan", client: "Internal", assignedTo: "HR Team", status: "Pending", priority: "Medium", deadline: "2026-04-19", createdAt: "2026-04-04" },
    { id: "HR-2", taskName: "Performance cycle rollout", client: "Internal", assignedTo: "HR Team", status: "Completed", priority: "High", deadline: "2026-04-12", createdAt: "2026-04-01" },
  ],
};

const idToName: Record<DepartmentId, string> = {
  "tele-sales": "Tele Sales",
  sales: "Sales",
  cro: "CRO",
  "graphic-design": "Graphic Design",
  "social-media": "Social Media",
  seo: "SEO",
  "media-buying": "Media Buying",
  "account-management": "Account Management",
  influencers: "Influencers",
  operations: "Operations",
  it: "IT",
  hr: "HR",
};

export const departmentProductivity: DepartmentProductivity[] = (Object.keys(idToName) as DepartmentId[]).map((id) => {
  const tasks = departmentTasks[id];
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  const pendingTasks = tasks.filter((t) => t.status === "Pending" || t.status === "In Progress").length;
  const onHoldTasks = tasks.filter((t) => t.status === "Hold").length;

  return {
    id,
    name: idToName[id],
    totalTasks: tasks.length,
    completedTasks,
    pendingTasks,
    onHoldTasks,
    tasks,
  };
});

export function getDepartmentProductivityById(id: string) {
  return departmentProductivity.find((department) => department.id === id);
}
