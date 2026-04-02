import type { EventType } from "../data/days";
import type { Person } from "../data/costs";

export const TYPE_COLORS: Record<EventType, string> = {
  travel: "var(--color-type-travel)",
  food: "var(--color-type-food)",
  adventure: "var(--color-type-adventure)",
  culture: "var(--color-type-culture)",
  party: "var(--color-type-party)",
  wellness: "var(--color-type-wellness)",
  home: "var(--color-type-home)",
  logistics: "var(--color-type-logistics)",
};

export const TYPE_LABELS: Record<EventType, string> = {
  travel: "TRANSIT",
  food: "FOOD",
  adventure: "ADVENTURE",
  culture: "CULTURE",
  party: "PARTY",
  wellness: "WELLNESS",
  home: "VILLA",
  logistics: "LOGISTICS",
};

export const USER_COLORS: Record<Person, string> = {
  Jack: "var(--color-user-jack)",
  Kaylyn: "var(--color-user-kaylyn)",
  Julia: "var(--color-user-julia)",
  Thor: "var(--color-user-thor)",
  Lucas: "var(--color-user-lucas)",
};

export const USER_INITIALS: Record<Person, string> = {
  Jack: "J",
  Kaylyn: "K",
  Julia: "Ju",
  Thor: "T",
  Lucas: "L",
};

export type TabId = "schedule" | "bookings" | "costs" | "notes" | "whatsapp";
