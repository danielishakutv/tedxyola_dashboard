export type SpeakerStatus = "Invited" | "Confirmed" | "Completed";

export type Speaker = {
  id: string;
  fullName: string;
  photo: string;
  bio: string;
  profession: string;
  company: string;
  talkTitle: string;
  talkDescription: string;
  tedxYear: number;
  social: {
    twitter?: string;
    linkedin?: string;
    website?: string;
    instagram?: string;
  };
  email: string;
  phone: string;
  talkVideoUrl?: string;
  status: SpeakerStatus;
  tags: string[];
};

export type EventStatus = "Draft" | "Upcoming" | "Live" | "Completed";

export type Event = {
  id: string;
  title: string;
  theme: string;
  year: number;
  date: string;
  venue: string;
  city: string;
  status: EventStatus;
  speakerIds: string[];
  ticketStats: {
    sold: number;
    capacity: number;
    checkedIn: number;
    vip: number;
  };
  coverImage: string;
  description: string;
};

export type Activity = {
  id: string;
  type: "speaker" | "ticket" | "sponsor" | "event" | "media";
  message: string;
  actor: string;
  timestamp: string;
};

export type ChartPoint = {
  label: string;
  value: number;
  secondary?: number;
};
