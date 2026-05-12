import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const queryKeys = {
  speakers: ["speakers"] as const,
  speaker: (id: string) => ["speakers", id] as const,
  events: ["events"] as const,
  event: (id: string) => ["events", id] as const,
  activity: ["activity"] as const,
  dashboard: ["dashboard"] as const,
};

export function useSpeakers() {
  return useQuery({ queryKey: queryKeys.speakers, queryFn: api.listSpeakers });
}

export function useSpeaker(id: string) {
  return useQuery({
    queryKey: queryKeys.speaker(id),
    queryFn: () => api.getSpeaker(id),
    enabled: !!id,
  });
}

export function useEvents() {
  return useQuery({ queryKey: queryKeys.events, queryFn: api.listEvents });
}

export function useEvent(id: string) {
  return useQuery({
    queryKey: queryKeys.event(id),
    queryFn: () => api.getEvent(id),
    enabled: !!id,
  });
}

export function useRecentActivity() {
  return useQuery({ queryKey: queryKeys.activity, queryFn: api.recentActivity });
}

export function useDashboard() {
  return useQuery({ queryKey: queryKeys.dashboard, queryFn: api.dashboard });
}
