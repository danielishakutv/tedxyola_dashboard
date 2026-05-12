import { speakers, getSpeakerById, getSpeakersByYear } from "@/lib/mock-data/speakers";
import { events, getEventById, getUpcomingEvent } from "@/lib/mock-data/events";
import { activities } from "@/lib/mock-data/activities";
import { dashboardSummary, ticketsOverTime, speakersByYear } from "@/lib/mock-data/dashboard";

const delay = (ms = 220) => new Promise((r) => setTimeout(r, ms));

export const api = {
  async listSpeakers() {
    await delay();
    return speakers;
  },
  async getSpeaker(id: string) {
    await delay();
    return getSpeakerById(id) ?? null;
  },
  async speakersByYear(year: number) {
    await delay();
    return getSpeakersByYear(year);
  },
  async listEvents() {
    await delay();
    return events;
  },
  async getEvent(id: string) {
    await delay();
    return getEventById(id) ?? null;
  },
  async upcomingEvent() {
    await delay();
    return getUpcomingEvent() ?? null;
  },
  async recentActivity() {
    await delay();
    return activities;
  },
  async dashboard() {
    await delay();
    return {
      summary: dashboardSummary,
      ticketsOverTime,
      speakersByYear,
    };
  },
};
