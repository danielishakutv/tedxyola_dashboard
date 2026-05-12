import type { ChartPoint } from "@/lib/types";

export const ticketsOverTime: ChartPoint[] = [
  { label: "Feb", value: 18 },
  { label: "Mar", value: 42 },
  { label: "Apr", value: 96 },
  { label: "May", value: 156 },
  { label: "Jun", value: 0 },
  { label: "Jul", value: 0 },
];

export const speakersByYear: ChartPoint[] = [
  { label: "2022", value: 6 },
  { label: "2023", value: 8 },
  { label: "2024", value: 8 },
  { label: "2025", value: 9 },
  { label: "2026", value: 5 },
];

export const dashboardSummary = {
  totalSpeakers: 12,
  upcomingEvents: 1,
  ticketsSold: 312,
  ticketCapacity: 500,
  checkedIn: 0,
  sponsors: 7,
  vendors: 14,
  mediaAssets: 248,
};
