export type EventType =
  | "travel"
  | "food"
  | "adventure"
  | "culture"
  | "party"
  | "wellness"
  | "home"
  | "logistics";

export interface TimelineEvent {
  time: string;
  event: string;
  detail: string;
  type: EventType;
}

export interface Day {
  date: string;
  title: string;
  subtitle: string;
  emoji: string;
  color: string;
  timeline: TimelineEvent[];
  notes: string;
}

export const DAYS: Day[] = [
  {
    date: "Tue, Apr 21",
    title: "ARRIVAL · REST DAY",
    subtitle: "4 guests — Thor arrives tomorrow",
    emoji: "🌴",
    color: "#2D5016",
    timeline: [
      {
        time: "1:05 PM",
        event: "Land at Ngurah Rai (DPS)",
        detail:
          "Flight SQ8628 from Singapore. Immigration: buy VOA at counter ($35 cash each) or pre-apply e-VOA. Have passport + return ticket ready",
        type: "travel",
      },
      {
        time: "~2:15 PM",
        event: "Airport Transfer → Ubud",
        detail:
          "Book BSH airport transfer — 4 passengers (IDR 570,000). ~1.5 hr drive to villa",
        type: "travel",
      },
      {
        time: "~3:45 PM",
        event: "Arrive at Villa · Check In",
        detail:
          "WK 3BR Villa, Ubud — Confirmation: HMEWNZRWRW. Unpack, explore villa, test the pool. Hydrate!",
        type: "home",
      },
      {
        time: "5:00 PM",
        event: "💆 In-Villa Spa Session",
        detail:
          "Balinese Massage × 4 (90 min, IDR 240,000/person = ~$60 total). Perfect jetlag recovery. Book through BSH 48hrs ahead",
        type: "wellness",
      },
      {
        time: "7:00 PM",
        event: "Light Dinner: Villa Staff or Local Warung",
        detail:
          "Save the big chef dinner for when Thor's here. Option A: Villa Staff meal (IDR 120,000/person). Option B: Walk to a nearby warung for casual nasi goreng",
        type: "food",
      },
      {
        time: "9:00 PM",
        event: "Pool · Decompress · Sleep Early",
        detail:
          "You've been traveling 20+ hours. Pool under the stars, then crash",
        type: "home",
      },
    ],
    notes:
      "DO NOT over-plan this day. You'll be wrecked from 17hr LAX→SIN + 3hr SIN→DPS. If you want to leave the villa, consider a resort day pass: Bambu Indah (eco-luxury, spring-fed pool + mud bath + riverside sauna) or Cretya Ubud (jungle club, 3-tier infinity pool, 18+, 15 min from Ubud center) or Alila Ubud (voted one of world's 50 most beautiful pools, day pass IDR 450K).",
  },
  {
    date: "Wed, Apr 22",
    title: "THOR ARRIVES · EXPLORE UBUD",
    subtitle: "All 5 together — the real Day 1",
    emoji: "🌿",
    color: "#1B4332",
    timeline: [
      {
        time: "8:00 AM",
        event: "Chef Breakfast at Villa (4 pax)",
        detail:
          "American or Indonesian — IDR 160,000/person. Floating breakfast tray option: IDR 150,000",
        type: "food",
      },
      {
        time: "Morning",
        event: "✈️ Thor Arrives at DPS",
        detail:
          "Coordinate his airport transfer to villa (BSH: IDR 520,000 for 3-pax car, solo)",
        type: "travel",
      },
      {
        time: "10:30 AM",
        event: "Villa Hangs until Thor Arrives",
        detail:
          "Pool time, explore on the scooters, grab coffee. No rush",
        type: "home",
      },
      {
        time: "12:30 PM",
        event: "🍽️ Lunch: Night Rooster",
        detail:
          "Locavore team's cocktail bar + Asian street food. Reserve at locavorenext.com. First group meal all 5",
        type: "food",
      },
      {
        time: "2:30 PM",
        event: "🐒 Sacred Monkey Forest",
        detail:
          "~700 monkeys in ancient temple grounds. Secure belongings! No sunglasses on head. IDR 80,000 entry",
        type: "culture",
      },
      {
        time: "4:00 PM",
        event: "Saraswati Temple + Museum Puri Lukisan",
        detail:
          "Beautiful lotus pond temple (free). Museum of Balinese art nearby",
        type: "culture",
      },
      {
        time: "5:30 PM",
        event: "Rice Paddies · Golden Hour",
        detail:
          "Tegalalang or nearby paddies. Best light for photos",
        type: "culture",
      },
      {
        time: "7:30 PM",
        event: "🔥 Welcome Dinner: Balinese BBQ Feast",
        detail:
          "All 5 together! IDR 500,000/person × 5 = IDR 2,500,000 (~$155). Pork ribs, sausage, satay, lawar, crackers",
        type: "food",
      },
    ],
    notes:
      "First full day with the crew. Time Thor's transfer so he's at the villa by late morning. The BBQ feast is the right move for first night all together.",
  },
  {
    date: "Thu, Apr 23",
    title: "ADRENALINE DAY",
    subtitle: "Rafting + ATV combo",
    emoji: "🚀",
    color: "#7B2D26",
    timeline: [
      {
        time: "8:00 AM",
        event: "Chef Breakfast at Villa",
        detail: "Continental or Vegetarian. Fuel up — big day ahead",
        type: "food",
      },
      {
        time: "9:30 AM",
        event: "Pickup for Mason Adventures",
        detail: "They pick up from Ubud. ~20 min to base camp",
        type: "travel",
      },
      {
        time: "10:00 AM",
        event: "🌊 White Water Rafting — Ayung River",
        detail:
          "Mason Adventures — premium operator. 14km, ~2hrs, Grade II-III rapids, waterfalls, cliff carvings. All gear + insurance. masonadventures.com",
        type: "adventure",
      },
      {
        time: "12:30 PM",
        event: "Lunch at Rafting Base",
        detail:
          "Buffet included at Canopy Restaurant. Hot showers + amenities",
        type: "food",
      },
      {
        time: "2:00 PM",
        event: "🏍️ ATV Jungle Ride",
        detail:
          "Combo with rafting — rice paddies, bamboo forest, tunnels, rivers, village. ~IDR 1,000,000/person",
        type: "adventure",
      },
      {
        time: "4:30 PM",
        event: "Return to Villa · Pool",
        detail: "Rinse off, decompress",
        type: "home",
      },
      {
        time: "7:30 PM",
        event: "⭐ Dinner: Syrco BASÈ",
        detail:
          "Michelin-starred by Chef Syrco Bakker. BOOK AHEAD. ~IDR 600-900k/person",
        type: "food",
      },
    ],
    notes:
      "Wear clothes you don't mind destroying. Bring waterproof phone case! Mason is the premium operator — worth the extra cost over budget options.",
  },
  {
    date: "Fri, Apr 24",
    title: "JULIA'S BIRTHDAY 🎂",
    subtitle: "Canggu beach clubs + nightlife",
    emoji: "🎉",
    color: "#6B21A8",
    timeline: [
      {
        time: "8:00 AM",
        event: "🎂 Birthday Chef Breakfast",
        detail:
          "Floating tray for the birthday girl! Consider ordering BSH bath/pool decoration (IDR 650K–3M) set up as a surprise",
        type: "food",
      },
      {
        time: "10:00 AM",
        event: "Drive to Canggu",
        detail: "~1 hr from Ubud. BSH private car (IDR 750,000) or Grab",
        type: "travel",
      },
      {
        time: "11:00 AM",
        event: "🥊 Muay Thai Class",
        detail:
          "Soma Fight Club (somafightclub.com) or Bali MMA. ~1hr group session",
        type: "adventure",
      },
      {
        time: "12:30 PM",
        event: "🏖️ Finn's Beach Club",
        detail:
          "finnsbeachclub.com — Pool, beach, surf lessons, horseback riding. 4-5 hrs here",
        type: "party",
      },
      {
        time: "5:00 PM",
        event: "🍺 Black Sand Brewery",
        detail: "Craft beer pit stop. blacksandbrewery.com",
        type: "food",
      },
      {
        time: "6:00 PM",
        event: "🌅 Sunset at Old Man's",
        detail: "Iconic Canggu sunset bar. Cheap drinks. oldmans.net",
        type: "party",
      },
      {
        time: "8:30 PM",
        event: "🎂 Birthday Dinner + Party",
        detail:
          "Atlas Beach Fest (atlasbeachfest.com) or The Vault for exclusive vibes",
        type: "party",
      },
      {
        time: "Late",
        event: "Driver back to Ubud or Canggu hotel",
        detail:
          "Pre-book return driver. ~1hr back. Or grab a hotel if past midnight",
        type: "travel",
      },
    ],
    notes:
      "Julia's day! The Vault is the more exclusive/intimate vibe, Atlas is the massive spectacle. Consider a birthday cake from a local bakery delivered to the club.",
  },
  {
    date: "Sat, Apr 25",
    title: "SAVAYA · HAYDEN JAMES",
    subtitle: "Recovery morning → Uluwatu cliffs",
    emoji: "🎧",
    color: "#B45309",
    timeline: [
      {
        time: "9:30 AM",
        event: "Late Chef Breakfast",
        detail: "Indonesian breakfast. Recovery from birthday night",
        type: "food",
      },
      {
        time: "10:30 AM",
        event: "🧘 Recovery Yoga at Villa",
        detail:
          "BSH in-villa yoga (IDR 775,000/person). Or just pool + chill",
        type: "wellness",
      },
      {
        time: "12:30 PM",
        event: "Drive to Uluwatu",
        detail: "~1.5 hrs from Ubud",
        type: "travel",
      },
      {
        time: "1:30 PM",
        event: "🏖️ Ulu Cliffhouse Lunch",
        detail:
          "ulucliffhouse.com — Cliff-edge infinity pool + restaurant. Pre-game spot",
        type: "food",
      },
      {
        time: "3:00 PM",
        event: "🎧 SAVAYA — Hayden James",
        detail:
          "Doors 3PM. Early Bird: Rp650,000 (~$40). STRICTLY 21+ (bring ID). Iconic cube bar suspended over ocean",
        type: "party",
      },
      {
        time: "Late",
        event: "Post-Savaya",
        detail:
          "Stay nearby in Uluwatu/Jimbaran or pre-book driver to Ubud (~1.5 hrs). Grab/taxi BLOCKED at Savaya — arrange private pickup",
        type: "travel",
      },
    ],
    notes:
      "Savaya = Miami nightclub on an Indonesian cliff. Buy early bird tickets NOW. Apr 26 also has Guy Gerber (RUMORS) if anyone wants a second night.",
  },
  {
    date: "Sun, Apr 26",
    title: "NUSA PENIDA 🏝️",
    subtitle: "Manta rays · T-Rex cliff · Crystal Bay",
    emoji: "🤿",
    color: "#0E7490",
    timeline: [
      {
        time: "5:30 AM",
        event: "⚠️ Early Wake Up (only early day!)",
        detail:
          "This is the ONE day that requires pre-8AM. Boat tours depart Sanur by 7:45 AM",
        type: "logistics",
      },
      {
        time: "6:00 AM",
        event: "Drive to Sanur Harbor",
        detail:
          "~1 hr from Ubud. Villa Staff breakfast grab-and-go at 5:30 AM",
        type: "travel",
      },
      {
        time: "7:45 AM",
        event: "🚤 Private Yacht Departure",
        detail:
          "Bluuu Tours Premium (Viator, 4.8★, 8000+ reviews) or Pulau Luxury Charters. All snorkel gear + underwater photographer",
        type: "adventure",
      },
      {
        time: "9:00 AM",
        event: "🦈 Manta Point",
        detail:
          "Swim with giant oceanic manta rays. Guides keep you safe. #1 bucket list experience",
        type: "adventure",
      },
      {
        time: "10:30 AM",
        event: "🐢 Crystal Bay + Gamat Bay",
        detail:
          "Sea turtles, vibrant coral, tropical fish. 2 snorkel stops",
        type: "adventure",
      },
      {
        time: "12:00 PM",
        event: "🍽️ Cliff Restaurant Lunch",
        detail:
          "Infinity pool + ocean + Mt. Agung views. Included in tour",
        type: "food",
      },
      {
        time: "1:30 PM",
        event: "📸 Kelingking Beach (T-Rex Cliff)",
        detail:
          "THE iconic Bali photo. Dinosaur-head cliff over turquoise water",
        type: "adventure",
      },
      {
        time: "3:00 PM",
        event: "Final Snorkel: Mangrove Point",
        detail: "Drift snorkel through colorful Lembongan reefs",
        type: "adventure",
      },
      {
        time: "4:30 PM",
        event: "Return to Bali",
        detail: "Harbor ~5PM. Drive to Ubud ~1hr",
        type: "travel",
      },
      {
        time: "7:30 PM",
        event: "🍛 Chef Dinner: India Delight Buffet",
        detail:
          "IDR 500,000/person × 5. Butter chicken, biryani, naan, paneer. Perfect post-ocean recovery",
        type: "food",
      },
    ],
    notes:
      "Book PRIVATE boat (NOT public fast boat). Take Dramamine if seasick-prone. April = dry season = ideal. Only day that demands a pre-8AM departure.",
  },
  {
    date: "Mon, Apr 27",
    title: "LAST FULL DAY",
    subtitle: "Elephants · waterfalls · farewell dinner",
    emoji: "🐘",
    color: "#374151",
    timeline: [
      {
        time: "9:00 AM",
        event: "Chef Breakfast at Villa",
        detail:
          "American breakfast. Last chef morning — enjoy it slowly",
        type: "food",
      },
      {
        time: "10:30 AM",
        event: "🐘 Mason Elephant Park",
        detail:
          "Ethical elephant encounter + jungle buggy. masonadventures.com. IDR 360,000+/person",
        type: "adventure",
      },
      {
        time: "12:30 PM",
        event: "🌊 Waterfall Stop",
        detail:
          "Tegenungan (closest) or Kanto Lampo (less crowded). Quick swim + photos",
        type: "adventure",
      },
      {
        time: "2:00 PM",
        event: "🍽️ Lunch: Bebek Tepi Sawah",
        detail:
          "Famous crispy duck over rice fields. Or Honey & Smoke",
        type: "food",
      },
      {
        time: "4:00 PM",
        event: "Shopping · Souvenirs · Tattoo? 😏",
        detail:
          "Ubud art market, galleries. Bali tattoo if anyone's feeling bold",
        type: "culture",
      },
      {
        time: "5:30 PM",
        event: "💆 In-Villa Spa Farewell",
        detail:
          "Balinese massage × 5 (90 min, IDR 240,000/person). Or Four-Hands (IDR 370,000). ~$75-115 total",
        type: "wellness",
      },
      {
        time: "7:30 PM",
        event: "🔥 Farewell Dinner: Western Buffet",
        detail:
          "IDR 500,000/person × 5. Steak, salmon, chocolate cake. Last supper",
        type: "food",
      },
      {
        time: "10:00 PM",
        event: "Pack · Pool · Last Night",
        detail: "Pack tonight = stress-free tomorrow",
        type: "home",
      },
    ],
    notes:
      "Savor it. Get souvenirs, take final photos. If anyone missed Syrco BASÈ, swap the lunch here.",
  },
  {
    date: "Tue, Apr 28",
    title: "DEPARTURE",
    subtitle: "Flight DPS 2:05 PM → SIN → LAX",
    emoji: "🏠",
    color: "#1F2937",
    timeline: [
      {
        time: "8:00 AM",
        event: "Villa Staff Breakfast",
        detail: "Indonesian breakfast. IDR 120,000/person. Last Bali meal",
        type: "food",
      },
      {
        time: "9:00 AM",
        event: "💆 Morning Massage (Optional)",
        detail: "60-min back massage. IDR 190,000/person",
        type: "wellness",
      },
      {
        time: "10:30 AM",
        event: "Final Pack · Room Check",
        detail: "Chargers, passports, souvenirs. Check everything!",
        type: "logistics",
      },
      {
        time: "11:00 AM",
        event: "Checkout · Airport Transfer",
        detail: "BSH transfer. ~1.5 hrs to DPS",
        type: "travel",
      },
      {
        time: "2:05 PM",
        event: "✈️ DPS → SIN (SQ8629)",
        detail:
          "Scoot 787-8. Arrive SIN 4:55 PM. Layover 3hr 50min",
        type: "travel",
      },
      {
        time: "8:45 PM",
        event: "✈️ SIN → LAX (SQ038)",
        detail:
          "Singapore Airlines A350. Seat 48A extra legroom. Arrive 9:20 PM same day",
        type: "travel",
      },
    ],
    notes:
      "Arrive home same calendar day (dateline magic). For Thor — coordinate his departure separately if different flight.",
  },
];

export const DAY_LABELS = [
  "Apr 21 — Arrival",
  "Apr 22 — Thor Arrives",
  "Apr 23 — Adrenaline Day",
  "Apr 24 — Julia's Birthday",
  "Apr 25 — Savaya",
  "Apr 26 — Nusa Penida",
  "Apr 27 — Last Full Day",
  "Apr 28 — Departure",
];
