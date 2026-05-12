import type { Event } from "@/lib/types";

export const events: Event[] = [
  {
    id: "evt-2026",
    title: "TEDxYola 2026",
    theme: "Igniting Possibilities",
    year: 2026,
    date: "2026-11-14",
    venue: "American University of Nigeria, Yola",
    city: "Yola, Adamawa",
    status: "Upcoming",
    speakerIds: ["spk-001", "spk-002", "spk-003", "spk-009", "spk-010"],
    ticketStats: {
      sold: 312,
      capacity: 500,
      checkedIn: 0,
      vip: 24,
    },
    coverImage:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80",
    description:
      "TEDxYola 2026 brings together 5 thinkers, builders, and disruptors reshaping what's possible across Nigeria and the Sahel.",
  },
  {
    id: "evt-2025",
    title: "TEDxYola 2025",
    theme: "Borrowed Futures",
    year: 2025,
    date: "2025-11-08",
    venue: "AUN Auditorium, Yola",
    city: "Yola, Adamawa",
    status: "Completed",
    speakerIds: ["spk-004", "spk-005"],
    ticketStats: {
      sold: 420,
      capacity: 450,
      checkedIn: 391,
      vip: 32,
    },
    coverImage:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
    description:
      "A look at the futures we inherit, the ones we build, and the ones we leave behind.",
  },
  {
    id: "evt-2024",
    title: "TEDxYola 2024",
    theme: "After the Question",
    year: 2024,
    date: "2024-10-26",
    venue: "AUN Auditorium, Yola",
    city: "Yola, Adamawa",
    status: "Completed",
    speakerIds: ["spk-006", "spk-007"],
    ticketStats: {
      sold: 380,
      capacity: 450,
      checkedIn: 354,
      vip: 28,
    },
    coverImage:
      "https://images.unsplash.com/photo-1559223607-a43c990c692c?w=1200&q=80",
    description:
      "What happens after curiosity? Eight speakers, one stage, and the answers we don't yet have.",
  },
  {
    id: "evt-2023",
    title: "TEDxYola 2023",
    theme: "Quiet Power",
    year: 2023,
    date: "2023-11-04",
    venue: "AUN Auditorium, Yola",
    city: "Yola, Adamawa",
    status: "Completed",
    speakerIds: ["spk-008", "spk-011"],
    ticketStats: {
      sold: 340,
      capacity: 400,
      checkedIn: 318,
      vip: 22,
    },
    coverImage:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80",
    description:
      "Stories of the people, places, and ideas that change things without making noise.",
  },
  {
    id: "evt-2022",
    title: "TEDxYola 2022",
    theme: "Begin Again",
    year: 2022,
    date: "2022-11-19",
    venue: "AUN Auditorium, Yola",
    city: "Yola, Adamawa",
    status: "Completed",
    speakerIds: ["spk-012"],
    ticketStats: {
      sold: 280,
      capacity: 350,
      checkedIn: 261,
      vip: 18,
    },
    coverImage:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&q=80",
    description:
      "The first TEDxYola back in person — a celebration of the restart we'd all been waiting for.",
  },
];

export function getEventById(id: string): Event | undefined {
  return events.find((e) => e.id === id);
}

export function getUpcomingEvent(): Event | undefined {
  return events.find((e) => e.status === "Upcoming");
}
