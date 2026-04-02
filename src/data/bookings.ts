export interface BookingAction {
  priority: "🔴" | "🟡" | "🟢";
  item: string;
  detail: string;
  deadline: string;
}

export const BOOKING_ACTIONS: BookingAction[] = [
  {
    priority: "🔴",
    item: "Savaya Tickets — Hayden James (Apr 25)",
    detail:
      "Early bird Rp650,000. savaya.com/event-calendar/april-25-2026",
    deadline: "ASAP",
  },
  {
    priority: "🔴",
    item: "Nusa Penida Private Yacht (Apr 26)",
    detail:
      "Bluuu Tours Premium (Viator) or Pulau Luxury Charters. 5 pax. ~$100-150/pp",
    deadline: "ASAP",
  },
  {
    priority: "🔴",
    item: "Syrco BASÈ Dinner (Apr 23)",
    detail:
      "Michelin-starred. Reserve for 5. syrcobase.com or WhatsApp",
    deadline: "2 wks out",
  },
  {
    priority: "🔴",
    item: "Reply to BSH WhatsApp — All Meals + Services",
    detail:
      "Send meal booking form (WhatsApp Reply tab). 48hr notice required",
    deadline: "NOW",
  },
  {
    priority: "🟡",
    item: "Mason Adventures — Rafting+ATV (Apr 23) + Elephants (Apr 27)",
    detail:
      "Book combo at masonadventures.com. Premium operator",
    deadline: "1 wk out",
  },
  {
    priority: "🟡",
    item: "Night Rooster Reservation (Apr 22 lunch)",
    detail: "Reserve for 5 at locavorenext.com",
    deadline: "1 wk out",
  },
  {
    priority: "🟡",
    item: "Finn's Beach Club Day Pass (Apr 24)",
    detail: "finnsbeachclub.com — Julia's birthday",
    deadline: "1 wk out",
  },
  {
    priority: "🟡",
    item: "Soma Fight Club Muay Thai (Apr 24)",
    detail: "somafightclub.com — 5 people, AM session",
    deadline: "1 wk out",
  },
  {
    priority: "🟡",
    item: "Get Thor's Flight Details",
    detail:
      "Need his Apr 22 arrival time to book his solo BSH airport transfer",
    deadline: "ASAP",
  },
  {
    priority: "🟢",
    item: "BSH Airport Transfers (Apr 21 group + Apr 22 Thor + Apr 28)",
    detail: "Covered in WhatsApp reply. Confirm Thor's time",
    deadline: "48hrs",
  },
  {
    priority: "🟢",
    item: "BSH Massages (Apr 21 × 4 + Apr 27 × 5 + Apr 28 × 5)",
    detail: "Covered in WhatsApp reply",
    deadline: "48hrs",
  },
  {
    priority: "🟢",
    item: "BSH Yoga (Apr 25 morning)",
    detail: "Recovery yoga × 5, ~10:30 AM",
    deadline: "48hrs",
  },
  {
    priority: "🟢",
    item: "Indonesia e-VOA (all travelers)",
    detail:
      "molina.imigrasi.go.id — $35 USD each. Or buy at counter (cash)",
    deadline: "Pre-trip",
  },
];
