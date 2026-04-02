import { useState } from "react";

const DAYS = [
  {
    date: "Tue, Apr 21",
    title: "ARRIVAL · REST DAY",
    subtitle: "4 guests — Thor arrives tomorrow",
    emoji: "🌴",
    color: "#2D5016",
    timeline: [
      { time: "1:05 PM", event: "Land at Ngurah Rai (DPS)", detail: "Flight SQ8628 from Singapore. Immigration: buy VOA at counter ($35 cash each) or pre-apply e-VOA. Have passport + return ticket ready", type: "travel" },
      { time: "~2:15 PM", event: "Airport Transfer → Ubud", detail: "Book BSH airport transfer — 4 passengers (IDR 570,000). ~1.5 hr drive to villa", type: "travel" },
      { time: "~3:45 PM", event: "Arrive at Villa · Check In", detail: "WK 3BR Villa, Ubud — Confirmation: HMEWNZRWRW. Unpack, explore villa, test the pool. Hydrate!", type: "home" },
      { time: "5:00 PM", event: "💆 In-Villa Spa Session", detail: "Balinese Massage × 4 (90 min, IDR 240,000/person = ~$60 total). Perfect jetlag recovery. Book through BSH 48hrs ahead", type: "wellness" },
      { time: "7:00 PM", event: "Light Dinner: Villa Staff or Local Warung", detail: "Save the big chef dinner for when Thor's here. Option A: Villa Staff meal (IDR 120,000/person). Option B: Walk to a nearby warung for casual nasi goreng", type: "food" },
      { time: "9:00 PM", event: "Pool · Decompress · Sleep Early", detail: "You've been traveling 20+ hours. Pool under the stars, then crash", type: "home" },
    ],
    notes: "DO NOT over-plan this day. You'll be wrecked from 17hr LAX→SIN + 3hr SIN→DPS. If you want to leave the villa, consider a resort day pass: Bambu Indah (eco-luxury, spring-fed pool + mud bath + riverside sauna) or Cretya Ubud (jungle club, 3-tier infinity pool, 18+, 15 min from Ubud center) or Alila Ubud (voted one of world's 50 most beautiful pools, day pass IDR 450K)."
  },
  {
    date: "Wed, Apr 22",
    title: "THOR ARRIVES · EXPLORE UBUD",
    subtitle: "All 5 together — the real Day 1",
    emoji: "🌿",
    color: "#1B4332",
    timeline: [
      { time: "8:00 AM", event: "Chef Breakfast at Villa (4 pax)", detail: "American or Indonesian — IDR 160,000/person. Floating breakfast tray option: IDR 150,000", type: "food" },
      { time: "Morning", event: "✈️ Thor Arrives at DPS", detail: "Coordinate his airport transfer to villa (BSH: IDR 520,000 for 3-pax car, solo)", type: "travel" },
      { time: "10:30 AM", event: "Villa Hangs until Thor Arrives", detail: "Pool time, explore on the scooters, grab coffee. No rush", type: "home" },
      { time: "12:30 PM", event: "🍽️ Lunch: Night Rooster", detail: "Locavore team's cocktail bar + Asian street food. Reserve at locavorenext.com. First group meal all 5", type: "food" },
      { time: "2:30 PM", event: "🐒 Sacred Monkey Forest", detail: "~700 monkeys in ancient temple grounds. Secure belongings! No sunglasses on head. IDR 80,000 entry", type: "culture" },
      { time: "4:00 PM", event: "Saraswati Temple + Museum Puri Lukisan", detail: "Beautiful lotus pond temple (free). Museum of Balinese art nearby", type: "culture" },
      { time: "5:30 PM", event: "Rice Paddies · Golden Hour", detail: "Tegalalang or nearby paddies. Best light for photos", type: "culture" },
      { time: "7:30 PM", event: "🔥 Welcome Dinner: Balinese BBQ Feast", detail: "All 5 together! IDR 500,000/person × 5 = IDR 2,500,000 (~$155). Pork ribs, sausage, satay, lawar, crackers", type: "food" },
    ],
    notes: "First full day with the crew. Time Thor's transfer so he's at the villa by late morning. The BBQ feast is the right move for first night all together."
  },
  {
    date: "Thu, Apr 23",
    title: "ADRENALINE DAY",
    subtitle: "Rafting + ATV combo",
    emoji: "🚀",
    color: "#7B2D26",
    timeline: [
      { time: "8:00 AM", event: "Chef Breakfast at Villa", detail: "Continental or Vegetarian. Fuel up — big day ahead", type: "food" },
      { time: "9:30 AM", event: "Pickup for Mason Adventures", detail: "They pick up from Ubud. ~20 min to base camp", type: "travel" },
      { time: "10:00 AM", event: "🌊 White Water Rafting — Ayung River", detail: "Mason Adventures — premium operator. 14km, ~2hrs, Grade II-III rapids, waterfalls, cliff carvings. All gear + insurance. masonadventures.com", type: "adventure" },
      { time: "12:30 PM", event: "Lunch at Rafting Base", detail: "Buffet included at Canopy Restaurant. Hot showers + amenities", type: "food" },
      { time: "2:00 PM", event: "🏍️ ATV Jungle Ride", detail: "Combo with rafting — rice paddies, bamboo forest, tunnels, rivers, village. ~IDR 1,000,000/person", type: "adventure" },
      { time: "4:30 PM", event: "Return to Villa · Pool", detail: "Rinse off, decompress", type: "home" },
      { time: "7:30 PM", event: "⭐ Dinner: Syrco BASÈ", detail: "Michelin-starred by Chef Syrco Bakker. BOOK AHEAD. ~IDR 600-900k/person", type: "food" },
    ],
    notes: "Wear clothes you don't mind destroying. Bring waterproof phone case! Mason is the premium operator — worth the extra cost over budget options."
  },
  {
    date: "Fri, Apr 24",
    title: "JULIA'S BIRTHDAY 🎂",
    subtitle: "Canggu beach clubs + nightlife",
    emoji: "🎉",
    color: "#6B21A8",
    timeline: [
      { time: "8:00 AM", event: "🎂 Birthday Chef Breakfast", detail: "Floating tray for the birthday girl! Consider ordering BSH bath/pool decoration (IDR 650K–3M) set up as a surprise", type: "food" },
      { time: "10:00 AM", event: "Drive to Canggu", detail: "~1 hr from Ubud. BSH private car (IDR 750,000) or Grab", type: "travel" },
      { time: "11:00 AM", event: "🥊 Muay Thai Class", detail: "Soma Fight Club (somafightclub.com) or Bali MMA. ~1hr group session", type: "adventure" },
      { time: "12:30 PM", event: "🏖️ Finn's Beach Club", detail: "finnsbeachclub.com — Pool, beach, surf lessons, horseback riding. 4-5 hrs here", type: "party" },
      { time: "5:00 PM", event: "🍺 Black Sand Brewery", detail: "Craft beer pit stop. blacksandbrewery.com", type: "food" },
      { time: "6:00 PM", event: "🌅 Sunset at Old Man's", detail: "Iconic Canggu sunset bar. Cheap drinks. oldmans.net", type: "party" },
      { time: "8:30 PM", event: "🎂 Birthday Dinner + Party", detail: "Atlas Beach Fest (atlasbeachfest.com) or The Vault for exclusive vibes", type: "party" },
      { time: "Late", event: "Driver back to Ubud or Canggu hotel", detail: "Pre-book return driver. ~1hr back. Or grab a hotel if past midnight", type: "travel" },
    ],
    notes: "Julia's day! The Vault is the more exclusive/intimate vibe, Atlas is the massive spectacle. Consider a birthday cake from a local bakery delivered to the club."
  },
  {
    date: "Sat, Apr 25",
    title: "SAVAYA · HAYDEN JAMES",
    subtitle: "Recovery morning → Uluwatu cliffs",
    emoji: "🎧",
    color: "#B45309",
    timeline: [
      { time: "9:30 AM", event: "Late Chef Breakfast", detail: "Indonesian breakfast. Recovery from birthday night", type: "food" },
      { time: "10:30 AM", event: "🧘 Recovery Yoga at Villa", detail: "BSH in-villa yoga (IDR 775,000/person). Or just pool + chill", type: "wellness" },
      { time: "12:30 PM", event: "Drive to Uluwatu", detail: "~1.5 hrs from Ubud", type: "travel" },
      { time: "1:30 PM", event: "🏖️ Ulu Cliffhouse Lunch", detail: "ulucliffhouse.com — Cliff-edge infinity pool + restaurant. Pre-game spot", type: "food" },
      { time: "3:00 PM", event: "🎧 SAVAYA — Hayden James", detail: "Doors 3PM. Early Bird: Rp650,000 (~$40). STRICTLY 21+ (bring ID). Iconic cube bar suspended over ocean", type: "party" },
      { time: "Late", event: "Post-Savaya", detail: "Stay nearby in Uluwatu/Jimbaran or pre-book driver to Ubud (~1.5 hrs). Grab/taxi BLOCKED at Savaya — arrange private pickup", type: "travel" },
    ],
    notes: "Savaya = Miami nightclub on an Indonesian cliff. Buy early bird tickets NOW. Apr 26 also has Guy Gerber (RUMORS) if anyone wants a second night."
  },
  {
    date: "Sun, Apr 26",
    title: "NUSA PENIDA 🏝️",
    subtitle: "Manta rays · T-Rex cliff · Crystal Bay",
    emoji: "🤿",
    color: "#0E7490",
    timeline: [
      { time: "5:30 AM", event: "⚠️ Early Wake Up (only early day!)", detail: "This is the ONE day that requires pre-8AM. Boat tours depart Sanur by 7:45 AM", type: "logistics" },
      { time: "6:00 AM", event: "Drive to Sanur Harbor", detail: "~1 hr from Ubud. Villa Staff breakfast grab-and-go at 5:30 AM", type: "travel" },
      { time: "7:45 AM", event: "🚤 Private Yacht Departure", detail: "Bluuu Tours Premium (Viator, 4.8★, 8000+ reviews) or Pulau Luxury Charters. All snorkel gear + underwater photographer", type: "adventure" },
      { time: "9:00 AM", event: "🦈 Manta Point", detail: "Swim with giant oceanic manta rays. Guides keep you safe. #1 bucket list experience", type: "adventure" },
      { time: "10:30 AM", event: "🐢 Crystal Bay + Gamat Bay", detail: "Sea turtles, vibrant coral, tropical fish. 2 snorkel stops", type: "adventure" },
      { time: "12:00 PM", event: "🍽️ Cliff Restaurant Lunch", detail: "Infinity pool + ocean + Mt. Agung views. Included in tour", type: "food" },
      { time: "1:30 PM", event: "📸 Kelingking Beach (T-Rex Cliff)", detail: "THE iconic Bali photo. Dinosaur-head cliff over turquoise water", type: "adventure" },
      { time: "3:00 PM", event: "Final Snorkel: Mangrove Point", detail: "Drift snorkel through colorful Lembongan reefs", type: "adventure" },
      { time: "4:30 PM", event: "Return to Bali", detail: "Harbor ~5PM. Drive to Ubud ~1hr", type: "travel" },
      { time: "7:30 PM", event: "🍛 Chef Dinner: India Delight Buffet", detail: "IDR 500,000/person × 5. Butter chicken, biryani, naan, paneer. Perfect post-ocean recovery", type: "food" },
    ],
    notes: "Book PRIVATE boat (NOT public fast boat). Take Dramamine if seasick-prone. April = dry season = ideal. Only day that demands a pre-8AM departure."
  },
  {
    date: "Mon, Apr 27",
    title: "LAST FULL DAY",
    subtitle: "Elephants · waterfalls · farewell dinner",
    emoji: "🐘",
    color: "#374151",
    timeline: [
      { time: "9:00 AM", event: "Chef Breakfast at Villa", detail: "American breakfast. Last chef morning — enjoy it slowly", type: "food" },
      { time: "10:30 AM", event: "🐘 Mason Elephant Park", detail: "Ethical elephant encounter + jungle buggy. masonadventures.com. IDR 360,000+/person", type: "adventure" },
      { time: "12:30 PM", event: "🌊 Waterfall Stop", detail: "Tegenungan (closest) or Kanto Lampo (less crowded). Quick swim + photos", type: "adventure" },
      { time: "2:00 PM", event: "🍽️ Lunch: Bebek Tepi Sawah", detail: "Famous crispy duck over rice fields. Or Honey & Smoke", type: "food" },
      { time: "4:00 PM", event: "Shopping · Souvenirs · Tattoo? 😏", detail: "Ubud art market, galleries. Bali tattoo if anyone's feeling bold", type: "culture" },
      { time: "5:30 PM", event: "💆 In-Villa Spa Farewell", detail: "Balinese massage × 5 (90 min, IDR 240,000/person). Or Four-Hands (IDR 370,000). ~$75-115 total", type: "wellness" },
      { time: "7:30 PM", event: "🔥 Farewell Dinner: Western Buffet", detail: "IDR 500,000/person × 5. Steak, salmon, chocolate cake. Last supper", type: "food" },
      { time: "10:00 PM", event: "Pack · Pool · Last Night", detail: "Pack tonight = stress-free tomorrow", type: "home" },
    ],
    notes: "Savor it. Get souvenirs, take final photos. If anyone missed Syrco BASÈ, swap the lunch here."
  },
  {
    date: "Tue, Apr 28",
    title: "DEPARTURE",
    subtitle: "Flight DPS 2:05 PM → SIN → LAX",
    emoji: "🏠",
    color: "#1F2937",
    timeline: [
      { time: "8:00 AM", event: "Villa Staff Breakfast", detail: "Indonesian breakfast. IDR 120,000/person. Last Bali meal", type: "food" },
      { time: "9:00 AM", event: "💆 Morning Massage (Optional)", detail: "60-min back massage. IDR 190,000/person", type: "wellness" },
      { time: "10:30 AM", event: "Final Pack · Room Check", detail: "Chargers, passports, souvenirs. Check everything!", type: "logistics" },
      { time: "11:00 AM", event: "Checkout · Airport Transfer", detail: "BSH transfer. ~1.5 hrs to DPS", type: "travel" },
      { time: "2:05 PM", event: "✈️ DPS → SIN (SQ8629)", detail: "Scoot 787-8. Arrive SIN 4:55 PM. Layover 3hr 50min", type: "travel" },
      { time: "8:45 PM", event: "✈️ SIN → LAX (SQ038)", detail: "Singapore Airlines A350. Seat 48A extra legroom. Arrive 9:20 PM same day", type: "travel" },
    ],
    notes: "Arrive home same calendar day (dateline magic). For Thor — coordinate his departure separately if different flight."
  }
];

const BOOKING_ACTIONS = [
  { priority: "🔴", item: "Savaya Tickets — Hayden James (Apr 25)", detail: "Early bird Rp650,000. savaya.com/event-calendar/april-25-2026", deadline: "ASAP" },
  { priority: "🔴", item: "Nusa Penida Private Yacht (Apr 26)", detail: "Bluuu Tours Premium (Viator) or Pulau Luxury Charters. 5 pax. ~$100-150/pp", deadline: "ASAP" },
  { priority: "🔴", item: "Syrco BASÈ Dinner (Apr 23)", detail: "Michelin-starred. Reserve for 5. syrcobase.com or WhatsApp", deadline: "2 wks out" },
  { priority: "🔴", item: "Reply to BSH WhatsApp — All Meals + Services", detail: "Send meal booking form (WhatsApp Reply tab). 48hr notice required", deadline: "NOW" },
  { priority: "🟡", item: "Mason Adventures — Rafting+ATV (Apr 23) + Elephants (Apr 27)", detail: "Book combo at masonadventures.com. Premium operator", deadline: "1 wk out" },
  { priority: "🟡", item: "Night Rooster Reservation (Apr 22 lunch)", detail: "Reserve for 5 at locavorenext.com", deadline: "1 wk out" },
  { priority: "🟡", item: "Finn's Beach Club Day Pass (Apr 24)", detail: "finnsbeachclub.com — Julia's birthday", deadline: "1 wk out" },
  { priority: "🟡", item: "Soma Fight Club Muay Thai (Apr 24)", detail: "somafightclub.com — 5 people, AM session", deadline: "1 wk out" },
  { priority: "🟡", item: "Get Thor's Flight Details", detail: "Need his Apr 22 arrival time to book his solo BSH airport transfer", deadline: "ASAP" },
  { priority: "🟢", item: "BSH Airport Transfers (Apr 21 group + Apr 22 Thor + Apr 28)", detail: "Covered in WhatsApp reply. Confirm Thor's time", deadline: "48hrs" },
  { priority: "🟢", item: "BSH Massages (Apr 21 × 4 + Apr 27 × 5 + Apr 28 × 5)", detail: "Covered in WhatsApp reply", deadline: "48hrs" },
  { priority: "🟢", item: "BSH Yoga (Apr 25 morning)", detail: "Recovery yoga × 5, ~10:30 AM", deadline: "48hrs" },
  { priority: "🟢", item: "Indonesia e-VOA (all travelers)", detail: "molina.imigrasi.go.id — $35 USD each. Or buy at counter (cash)", deadline: "Pre-trip" },
];

const WHATSAPP_RESPONSE = `Hi Bali SuperHost! Thank you for the info and the menu. Here are our meal booking details:

—— CHEF MEALS ——

MEAL 1 — Breakfast (Wed Apr 22)
Menu: American Breakfast by Chef
Date: April 22
Time: 8:00 AM
Total Guests: 4 (5th guest arrives later that day)
Allergies: None
Payment Method: Cash or payment link

MEAL 2 — Welcome Dinner (Wed Apr 22)
Menu: Balinese BBQ Feast
Date: April 22
Time: 7:30 PM
Total Guests: 5
Special Request: First dinner all together — make it great!

MEAL 3 — Breakfast (Thu Apr 23)
Menu: Continental Breakfast by Chef
Date: April 23
Time: 8:00 AM
Total Guests: 5

MEAL 4 — Birthday Breakfast (Fri Apr 24)
Menu: American Breakfast by Chef + Floating Tray
Date: April 24
Time: 8:00 AM
Total Guests: 5
Special Request: It's our friend Julia's birthday! 🎂

MEAL 5 — Breakfast (Sat Apr 25)
Menu: Indonesian Breakfast by Chef
Date: April 25
Time: 9:30 AM
Total Guests: 5

MEAL 6 — Early Breakfast (Sun Apr 26)
Menu: Breakfast by Villa Staff
Date: April 26
Time: 5:30 AM ⚠️ (early boat tour departure)
Total Guests: 5
Special Request: We need this very early — is 5:30 AM possible?

MEAL 7 — Dinner (Sun Apr 26)
Menu: India Delight Buffet (Non-Vegetarian)
Date: April 26
Time: 7:30 PM
Total Guests: 5

MEAL 8 — Breakfast (Mon Apr 27)
Menu: American Breakfast by Chef
Date: April 27
Time: 9:00 AM
Total Guests: 5

MEAL 9 — Farewell Dinner (Mon Apr 27)
Menu: Western Buffet
Date: April 27
Time: 7:30 PM
Total Guests: 5

MEAL 10 — Breakfast (Tue Apr 28)
Menu: Indonesian Breakfast by Villa Staff
Date: April 28
Time: 8:00 AM
Total Guests: 5

—— ADDITIONAL SERVICES ——

🚗 Airport Transfers:
• Pickup Apr 21 — 4 guests arriving DPS at 1:05 PM (4-pax car)
• Pickup Apr 22 — 1 guest arriving DPS in morning (will confirm exact time soon — 3-pax car)
• Drop-off Apr 28 — 5 guests, flight at 2:05 PM (4-pax car + additional if needed)

💆 In-Villa Massages:
• Apr 21 — Balinese Massage × 4 people, 90 min, ~5:00 PM (jetlag recovery)
• Apr 27 — Balinese Massage × 5 people, 90 min, ~5:30 PM
• Apr 28 — Authentic Back Massage × 5, 60 min, ~9:00 AM (will confirm)

🧘 Yoga:
• Apr 25 — In-villa yoga session × 5 people, ~10:30 AM

Allergies: None in the group
Payment: Cash or payment link — either works!

Thank you! 🙏`;

const PEOPLE = ["Jack", "Kaylyn", "Julia", "Thor", "Lucas"];
const ALL_5 = PEOPLE;
const FIRST_4 = ["Jack", "Kaylyn", "Julia", "Lucas"];
const IDR_TO_USD = 16000;

const DAY_LABELS = [
  "Apr 21 — Arrival",
  "Apr 22 — Thor Arrives",
  "Apr 23 — Adrenaline Day",
  "Apr 24 — Julia's Birthday",
  "Apr 25 — Savaya",
  "Apr 26 — Nusa Penida",
  "Apr 27 — Last Full Day",
  "Apr 28 — Departure",
];

const COST_ITEMS = [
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

const typeColors = {
  travel: "#3B82F6", food: "#F59E0B", adventure: "#EF4444",
  culture: "#8B5CF6", party: "#EC4899", wellness: "#10B981",
  home: "#6B7280", logistics: "#6B7280",
};
const typeLabels = {
  travel: "TRANSIT", food: "FOOD", adventure: "ADVENTURE",
  culture: "CULTURE", party: "PARTY", wellness: "WELLNESS",
  home: "VILLA", logistics: "LOGISTICS",
};

export default function BaliTripPlanner() {
  const [activeTab, setActiveTab] = useState("schedule");
  const [expandedDay, setExpandedDay] = useState(0);
  const [bookingState, setBookingState] = useState(BOOKING_ACTIONS.map(() => false));
  const [copied, setCopied] = useState(false);
  const [costEnabled, setCostEnabled] = useState(
    () => Object.fromEntries(COST_ITEMS.map(item => [item.id, true]))
  );
  const [currency, setCurrency] = useState("USD");

  const toggleCost = (id) => setCostEnabled(prev => ({ ...prev, [id]: !prev[id] }));

  const fmtCur = (idr) => {
    if (currency === "IDR") return `Rp ${Math.round(idr).toLocaleString()}`;
    return `$${Math.round(idr / IDR_TO_USD).toLocaleString()}`;
  };

  const personTotals = PEOPLE.map(person => {
    const total = COST_ITEMS.reduce((sum, item) => {
      if (!costEnabled[item.id] || !item.participants.includes(person)) return sum;
      return sum + (item.perPerson ? item.costIDR : item.costIDR / item.participants.length);
    }, 0);
    return { person, total };
  });

  const groupTotal = COST_ITEMS.reduce((sum, item) => {
    if (!costEnabled[item.id]) return sum;
    return sum + (item.perPerson ? item.costIDR * item.participants.length : item.costIDR);
  }, 0);

  const activeCount = Object.values(costEnabled).filter(Boolean).length;

  const toggleBooking = (idx) => {
    const next = [...bookingState];
    next[idx] = !next[idx];
    setBookingState(next);
  };

  const copyWhatsApp = () => {
    navigator.clipboard.writeText(WHATSAPP_RESPONSE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", background: "#0A0A0A", color: "#E8E4DF", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0A0A0A; }
        .tab-btn { background: none; border: none; color: #555; padding: 11px 14px; cursor: pointer; font-family: 'DM Sans', sans-serif; font-size: 11px; letter-spacing: 1.2px; text-transform: uppercase; font-weight: 500; transition: all 0.3s; border-bottom: 2px solid transparent; }
        .tab-btn:hover { color: #E8E4DF; }
        .tab-btn.active { color: #E8E4DF; border-bottom-color: #D4A574; }
        .day-card { border: 1px solid #1A1A1A; border-radius: 12px; margin-bottom: 10px; overflow: hidden; transition: all 0.3s; cursor: pointer; }
        .day-card:hover { border-color: #2A2A2A; }
        .timeline-item { display: flex; gap: 14px; padding: 11px 0; border-bottom: 1px solid #131313; }
        .timeline-item:last-child { border-bottom: none; }
        .type-badge { font-family: 'DM Sans', sans-serif; font-size: 9px; letter-spacing: 1.5px; padding: 2px 7px; border-radius: 3px; font-weight: 600; }
        .booking-row { display: flex; align-items: flex-start; gap: 12px; padding: 12px 16px; border-bottom: 1px solid #1A1A1A; transition: background 0.2s; }
        .booking-row:hover { background: #0F0F0F; }
        .check-btn { width: 20px; height: 20px; border-radius: 50%; border: 2px solid #333; background: none; cursor: pointer; flex-shrink: 0; margin-top: 2px; display: flex; align-items: center; justify-content: center; transition: all 0.2s; color: transparent; font-size: 11px; }
        .check-btn.checked { background: #D4A574; border-color: #D4A574; color: #0A0A0A; }
        .copy-btn { background: #D4A574; color: #0A0A0A; border: none; padding: 12px 28px; border-radius: 8px; cursor: pointer; font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 14px; transition: all 0.2s; }
        .copy-btn:hover { background: #C49564; }
        pre { background: #0D0D0D; border: 1px solid #1A1A1A; border-radius: 8px; padding: 20px; font-family: 'DM Sans', monospace; font-size: 12px; line-height: 1.7; color: #999; white-space: pre-wrap; word-wrap: break-word; max-height: 520px; overflow-y: auto; }
        .note-box { margin-top: 14px; padding: 12px 16px; background: #0D1117; border-radius: 8px; font-family: 'DM Sans', sans-serif; font-size: 12px; color: #D4A574; line-height: 1.6; border-left: 3px solid #D4A574; }
      `}</style>

      <div style={{ padding: "36px 20px 0", textAlign: "center" }}>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: 4, color: "#555", textTransform: "uppercase", marginBottom: 8 }}>April 21–28, 2026 · Ubud, Bali</div>
        <h1 style={{ fontSize: "clamp(32px, 7vw, 52px)", fontWeight: 400, lineHeight: 1.1, marginBottom: 6 }}>
          Bali <em style={{ fontStyle: "italic", color: "#D4A574" }}>Trip Planner</em>
        </h1>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#666", marginBottom: 3 }}>Jack · Kaylyn · Julia · Thor · Lucas</div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#444" }}>Villa HMEWNZRWRW · BaliSuperHost</div>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 2, padding: "24px 12px 0", borderBottom: "1px solid #1A1A1A", flexWrap: "wrap" }}>
        {[
          { id: "schedule", label: "Schedule" },
          { id: "bookings", label: `Action Items (${bookingState.filter(Boolean).length}/${bookingState.length})` },
          { id: "whatsapp", label: "WhatsApp Reply" },
          { id: "costs", label: `Cost Split (${activeCount}/${COST_ITEMS.length})` },
        ].map(t => (
          <button key={t.id} className={`tab-btn ${activeTab === t.id ? 'active' : ''}`} onClick={() => setActiveTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "20px 14px 60px", maxWidth: 680, margin: "0 auto" }}>

        {activeTab === "schedule" && DAYS.map((day, di) => (
          <div key={di} className="day-card" onClick={() => setExpandedDay(expandedDay === di ? -1 : di)}>
            <div style={{ padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", background: expandedDay === di ? "#0F0F0F" : "transparent" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 26 }}>{day.emoji}</span>
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "#666", letterSpacing: 1.5, textTransform: "uppercase" }}>{day.date}</div>
                  <div style={{ fontSize: 20, fontWeight: 400 }}>{day.title}</div>
                  {day.subtitle && <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#555", marginTop: 2 }}>{day.subtitle}</div>}
                </div>
              </div>
              <span style={{ color: "#444", fontSize: 18, transition: "transform 0.3s", transform: expandedDay === di ? "rotate(180deg)" : "rotate(0)" }}>▾</span>
            </div>
            {expandedDay === di && (
              <div style={{ padding: "0 18px 18px" }}>
                {day.timeline.map((item, ti) => (
                  <div key={ti} className="timeline-item">
                    <div style={{ width: 68, flexShrink: 0, fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#555", paddingTop: 2 }}>{item.time}</div>
                    <div style={{ flex: 1 }}>
                      <span className="type-badge" style={{ background: typeColors[item.type] + "18", color: typeColors[item.type], marginBottom: 4, display: "inline-block" }}>{typeLabels[item.type]}</span>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13.5, fontWeight: 600, color: "#E8E4DF", marginBottom: 3 }}>{item.event}</div>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#777", lineHeight: 1.5 }}>{item.detail}</div>
                    </div>
                  </div>
                ))}
                {day.notes && <div className="note-box">💡 {day.notes}</div>}
              </div>
            )}
          </div>
        ))}

        {activeTab === "bookings" && (
          <div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#555", marginBottom: 14 }}>🔴 Now &nbsp; 🟡 This week &nbsp; 🟢 48hrs before</div>
            <div style={{ border: "1px solid #1A1A1A", borderRadius: 12, overflow: "hidden" }}>
              {BOOKING_ACTIONS.map((b, i) => (
                <div key={i} className="booking-row" style={{ opacity: bookingState[i] ? 0.4 : 1 }}>
                  <button className={`check-btn ${bookingState[i] ? 'checked' : ''}`} onClick={(e) => { e.stopPropagation(); toggleBooking(i); }}>{bookingState[i] ? "✓" : ""}</button>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: "#E8E4DF", textDecoration: bookingState[i] ? "line-through" : "none" }}>{b.priority} {b.item}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#666", marginTop: 3, lineHeight: 1.4 }}>{b.detail}</div>
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 9, color: "#444", letterSpacing: 1, textTransform: "uppercase", whiteSpace: "nowrap", paddingTop: 2 }}>{b.deadline}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "costs" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#555" }}>
                Toggle activities to adjust the split
              </div>
              <div style={{ display: "flex", borderRadius: 6, overflow: "hidden", border: "1px solid #2A2A2A" }}>
                {["USD", "IDR"].map(c => (
                  <button key={c} onClick={() => setCurrency(c)} style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600,
                    padding: "6px 14px", border: "none", cursor: "pointer",
                    background: currency === c ? "#D4A574" : "#111",
                    color: currency === c ? "#0A0A0A" : "#555",
                    letterSpacing: 1, transition: "all 0.2s",
                  }}>{c}</button>
                ))}
              </div>
            </div>

            <div style={{ background: "#0D1117", border: "1px solid #1A1A1A", borderRadius: 12, padding: 20, marginBottom: 16 }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: 2, color: "#555", textTransform: "uppercase", marginBottom: 8 }}>Group Total</div>
              <div style={{ fontSize: 32, color: "#D4A574", fontWeight: 400 }}>{fmtCur(groupTotal)}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#444", marginTop: 4 }}>
                {activeCount} of {COST_ITEMS.length} activities selected
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: 8, marginBottom: 24 }}>
              {personTotals.map(({ person, total }) => (
                <div key={person} style={{ background: "#111", border: "1px solid #1A1A1A", borderRadius: 10, padding: "14px 12px", textAlign: "center" }}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#888", marginBottom: 6 }}>{person}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 600, color: "#E8E4DF" }}>{fmtCur(total)}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
              <button onClick={() => setCostEnabled(Object.fromEntries(COST_ITEMS.map(i => [i.id, true])))}
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#D4A574", background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}>Select All</button>
              <button onClick={() => setCostEnabled(Object.fromEntries(COST_ITEMS.map(i => [i.id, false])))}
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#555", background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}>Deselect All</button>
            </div>

            {DAY_LABELS.map((label, dayIdx) => {
              const items = COST_ITEMS.filter(i => i.day === dayIdx);
              if (items.length === 0) return null;
              const dayEnabled = items.every(i => costEnabled[i.id]);
              const dayTotal = items.reduce((sum, item) => {
                if (!costEnabled[item.id]) return sum;
                return sum + (item.perPerson ? item.costIDR * item.participants.length : item.costIDR);
              }, 0);
              return (
                <div key={dayIdx} style={{ marginBottom: 16 }}>
                  <div
                    onClick={() => {
                      const next = { ...costEnabled };
                      items.forEach(i => { next[i.id] = !dayEnabled; });
                      setCostEnabled(next);
                    }}
                    style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #1A1A1A", marginBottom: 4, cursor: "pointer" }}
                  >
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, color: "#888", letterSpacing: 1, textTransform: "uppercase" }}>
                      {DAYS[dayIdx]?.emoji} {label}
                    </div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, color: dayTotal > 0 ? "#D4A574" : "#333" }}>{fmtCur(dayTotal)}</div>
                  </div>
                  {items.map(item => {
                    const perPerson = item.perPerson ? item.costIDR : item.costIDR / item.participants.length;
                    const itemTotal = item.perPerson ? item.costIDR * item.participants.length : item.costIDR;
                    return (
                      <div key={item.id} className="booking-row" style={{ opacity: costEnabled[item.id] ? 1 : 0.35, padding: "8px 12px" }}>
                        <button className={`check-btn ${costEnabled[item.id] ? 'checked' : ''}`}
                          onClick={(e) => { e.stopPropagation(); toggleCost(item.id); }}
                        >{costEnabled[item.id] ? "✓" : ""}</button>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500, color: "#E8E4DF", textDecoration: costEnabled[item.id] ? "none" : "line-through" }}>
                            {item.name}
                          </div>
                          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "#555", marginTop: 2 }}>
                            {item.participants.length === 1 ? item.participants[0] : `${item.participants.length} people`}
                            {!item.perPerson && " · shared cost"}
                          </div>
                        </div>
                        <div style={{ textAlign: "right", flexShrink: 0 }}>
                          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: costEnabled[item.id] ? "#D4A574" : "#555" }}>
                            {fmtCur(perPerson)}<span style={{ fontSize: 9, color: "#555", fontWeight: 400 }}>/pp</span>
                          </div>
                          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "#444" }}>{fmtCur(itemTotal)} total</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}

            <div className="note-box" style={{ marginTop: 8 }}>
              💡 <strong>Not included:</strong> Villa accommodation, flights, restaurant meals in Canggu (Day 4), Finn's Beach Club, Muay Thai class, Black Sand Brewery, Atlas Beach Fest / birthday dinner, Ulu Cliffhouse lunch, drinks, souvenirs, and tips. Budget extra for those. Exchange rate used: IDR 16,000 = $1 USD.
            </div>
          </div>
        )}

        {activeTab === "whatsapp" && (
          <div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#D4A574", marginBottom: 6, fontWeight: 600 }}>📱 WhatsApp Response to BaliSuperHost</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#777", lineHeight: 1.6, marginBottom: 16 }}>
              Covers all 10 chef meals (no dinner on arrival night — only 4 guests) + Thor's separate airport transfer + massages + yoga. Copy, review, and send.
            </div>
            <button className="copy-btn" onClick={copyWhatsApp}>{copied ? "✓ Copied!" : "Copy Full Message"}</button>
            <div style={{ marginTop: 16 }}><pre>{WHATSAPP_RESPONSE}</pre></div>
            <div className="note-box" style={{ marginTop: 16 }}>
              💡 <strong>Before sending:</strong> (1) Get Thor's Apr 22 arrival time and update his transfer. (2) No chef dinner on Apr 21 — intentional, only 4 guests. (3) No chef dinner Apr 24 (Canggu birthday) or Apr 25 (Savaya/Uluwatu). (4) Apr 26 breakfast at 5:30 AM is early — confirm BSH can do Villa Staff breakfast that early.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
