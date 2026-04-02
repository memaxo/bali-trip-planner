export const PEOPLE = ["Jack", "Kaylyn", "Julia", "Thor", "Lucas"] as const;
export type Person = (typeof PEOPLE)[number];

const ALL_5: Person[] = [...PEOPLE];
const FIRST_4: Person[] = ["Jack", "Kaylyn", "Julia", "Lucas"];

export const IDR_TO_USD = 16000;

export interface CostItem {
  id: string;
  day: number;
  name: string;
  perPerson: boolean;
  costIDR: number;
  participants: Person[];
  category: string;
}

export const COST_ITEMS: CostItem[] = [
  { id: "d1-voa", day: 0, name: "e-VOA ($35 each)", perPerson: true, costIDR: 560000, participants: FIRST_4, category: "travel" },
  { id: "d1-transfer", day: 0, name: "Airport Transfer → Ubud", perPerson: false, costIDR: 570000, participants: FIRST_4, category: "travel" },
  { id: "d1-spa", day: 0, name: "Balinese Massage × 4 (90 min)", perPerson: true, costIDR: 240000, participants: FIRST_4, category: "wellness" },
  { id: "d1-dinner", day: 0, name: "Villa Staff Dinner", perPerson: true, costIDR: 120000, participants: FIRST_4, category: "food" },

  { id: "d2-breakfast", day: 1, name: "Chef Breakfast (4 pax)", perPerson: true, costIDR: 160000, participants: FIRST_4, category: "food" },
  { id: "d2-voa-thor", day: 1, name: "e-VOA — Thor ($35)", perPerson: true, costIDR: 560000, participants: ["Thor"], category: "travel" },
  { id: "d2-thor-transfer", day: 1, name: "Thor Airport Transfer", perPerson: false, costIDR: 520000, participants: ALL_5, category: "travel" },
  { id: "d2-monkey", day: 1, name: "Sacred Monkey Forest", perPerson: true, costIDR: 80000, participants: ALL_5, category: "culture" },
  { id: "d2-bbq", day: 1, name: "Balinese BBQ Feast", perPerson: true, costIDR: 500000, participants: ALL_5, category: "food" },

  { id: "d3-breakfast", day: 2, name: "Chef Breakfast", perPerson: true, costIDR: 160000, participants: ALL_5, category: "food" },
  { id: "d3-rafting-atv", day: 2, name: "Rafting + ATV (Mason Adventures)", perPerson: true, costIDR: 1000000, participants: ALL_5, category: "adventure" },
  { id: "d3-dinner", day: 2, name: "Syrco BASÈ Dinner", perPerson: true, costIDR: 750000, participants: ALL_5, category: "food" },

  { id: "d4-breakfast", day: 3, name: "Birthday Chef Breakfast", perPerson: true, costIDR: 160000, participants: ALL_5, category: "food" },
  { id: "d4-floating-tray", day: 3, name: "Floating Breakfast Tray", perPerson: false, costIDR: 150000, participants: ALL_5, category: "food" },
  { id: "d4-canggu", day: 3, name: "Private Car → Canggu", perPerson: false, costIDR: 750000, participants: ALL_5, category: "travel" },

  { id: "d5-breakfast", day: 4, name: "Late Chef Breakfast", perPerson: true, costIDR: 160000, participants: ALL_5, category: "food" },
  { id: "d5-yoga", day: 4, name: "Recovery Yoga at Villa", perPerson: true, costIDR: 775000, participants: ALL_5, category: "wellness" },
  { id: "d5-savaya", day: 4, name: "Savaya — Hayden James", perPerson: true, costIDR: 650000, participants: ALL_5, category: "party" },

  { id: "d6-breakfast", day: 5, name: "Early Villa Staff Breakfast", perPerson: true, costIDR: 120000, participants: ALL_5, category: "food" },
  { id: "d6-yacht", day: 5, name: "Nusa Penida Private Yacht", perPerson: true, costIDR: 2000000, participants: ALL_5, category: "adventure" },
  { id: "d6-dinner", day: 5, name: "India Delight Buffet", perPerson: true, costIDR: 500000, participants: ALL_5, category: "food" },

  { id: "d7-breakfast", day: 6, name: "Chef Breakfast", perPerson: true, costIDR: 160000, participants: ALL_5, category: "food" },
  { id: "d7-elephants", day: 6, name: "Mason Elephant Park", perPerson: true, costIDR: 360000, participants: ALL_5, category: "adventure" },
  { id: "d7-spa", day: 6, name: "Farewell Massage (90 min)", perPerson: true, costIDR: 240000, participants: ALL_5, category: "wellness" },
  { id: "d7-dinner", day: 6, name: "Western Buffet Farewell", perPerson: true, costIDR: 500000, participants: ALL_5, category: "food" },

  { id: "d8-breakfast", day: 7, name: "Villa Staff Breakfast", perPerson: true, costIDR: 120000, participants: ALL_5, category: "food" },
  { id: "d8-massage", day: 7, name: "Morning Massage (60 min)", perPerson: true, costIDR: 190000, participants: ALL_5, category: "wellness" },
];
