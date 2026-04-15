const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

const stats = {
  totalOrders: 1240,
  confirmedOrders: 1018,
  cancelledOrders: 222,
  confirmationRate: 82.1,
  trend: [72, 75, 79, 81, 80, 84, 82],
};

const orders = [
  { id: "ORD-1001", customerName: "???? ????", phone: "+966501112233", amount: 240, status: "confirmed", risk: "Low" },
  { id: "ORD-1002", customerName: "???? ????", phone: "+966544556677", amount: 190, status: "pending", risk: "Medium" },
  { id: "ORD-1003", customerName: "??? ????", phone: "+966598761234", amount: 420, status: "cancelled", risk: "High" },
  { id: "ORD-1004", customerName: "??? ????", phone: "+966533778899", amount: 130, status: "confirmed", risk: "Low" },
  { id: "ORD-1005", customerName: "???? ????", phone: "+966500998877", amount: 310, status: "pending", risk: "High" },
  { id: "ORD-1006", customerName: "???? ????", phone: "+966577664455", amount: 275, status: "cancelled", risk: "High" },
];

const customers = [
  { name: "???? ????", phone: "+966501112233", totalOrders: 18, cancelledOrders: 2, confirmationRate: 88.9, risk: "Low" },
  { name: "???? ????", phone: "+966544556677", totalOrders: 12, cancelledOrders: 3, confirmationRate: 75, risk: "Medium" },
  { name: "??? ????", phone: "+966598761234", totalOrders: 9, cancelledOrders: 4, confirmationRate: 55.6, risk: "High" },
  { name: "??? ????", phone: "+966533778899", totalOrders: 14, cancelledOrders: 1, confirmationRate: 92.8, risk: "Low" },
];

const analytics = {
  revenueSaved: 46850,
  cancellationRate: 17.9,
  confirmationTrend: [68, 73, 76, 79, 81, 84, 82],
  highRiskCustomers: customers.filter((c) => c.risk === "High"),
};

const settings = {
  whatsappTemplate: "?????? {{name}}? ?????? ???? ??? {{order_id}} ???? ???? ????? (?????) ???? 30 ?????.",
  delayMinutes: 10,
  autoCancel: true,
};

export async function fetchStats() {
  await delay();
  return stats;
}

export async function fetchOrders() {
  await delay();
  return orders;
}

export async function fetchCustomers() {
  await delay();
  return customers;
}

export async function fetchAnalytics() {
  await delay();
  return analytics;
}

export async function fetchSettings() {
  await delay();
  return settings;
}
