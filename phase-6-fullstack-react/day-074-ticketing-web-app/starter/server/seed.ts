import { hashPassword } from "./passwords.ts";
import type { Database } from "./db.ts";

// Already written: a fresh database gets an organiser, a fan and some events, so there's something
// to look at. These are test accounts for this practice app only.
export const SEED_ACCOUNTS = {
  organiser: { email: "organiser@tikiti.example", name: "Wanjiru Kamau", password: "tikiti-organiser-demo" },
  fan: { email: "fan@tikiti.example", name: "Amina Otieno", password: "tikiti-fan-demo" },
};

// The days are counted from today, so the events are always still to come and tickets are on sale.
const EVENTS = [
  { title: "Jioni Jazz Night", venue: "Uhuru Gardens", inDays: 9, at: "18:00", priceKes: 2500, capacity: 500 },
  { title: "Gengetone Block Party", venue: "Kasarani Annex", inDays: 2, at: "15:00", priceKes: 800, capacity: 40 },
  { title: "Benga Sundowner", venue: "Karura Forest Glade", inDays: 3, at: "16:30", priceKes: 1500, capacity: 300 },
  { title: "Afrobeats in the Park", venue: "Central Park, Nairobi", inDays: 16, at: "14:00", priceKes: 3000, capacity: 2000 },
];

// (2, "15:00") -> the day after tomorrow at 3 pm in Nairobi, like "2026-12-05T15:00:00+03:00".
function startsAt(inDays: number, at: string): string {
  const nairobi = new Date(Date.now() + (3 + inDays * 24) * 60 * 60 * 1000); // Kenya is always UTC+3
  return `${nairobi.toISOString().slice(0, 10)}T${at}:00+03:00`;
}

export async function seed(database: Database): Promise<void> {
  const { sqlite } = database;
  const already = sqlite.prepare("SELECT count(*) AS n FROM users").get() as { n: number };
  if (already.n > 0) return;
  const now = new Date().toISOString();
  const addUser = sqlite.prepare("INSERT INTO users (email, name, password_hash, created_at, role) VALUES (?, ?, ?, ?, ?)");
  const organiser = addUser.run(SEED_ACCOUNTS.organiser.email, SEED_ACCOUNTS.organiser.name, await hashPassword(SEED_ACCOUNTS.organiser.password), now, "organiser");
  addUser.run(SEED_ACCOUNTS.fan.email, SEED_ACCOUNTS.fan.name, await hashPassword(SEED_ACCOUNTS.fan.password), now, "fan");
  const addEvent = sqlite.prepare(
    "INSERT INTO events (organiser_id, title, venue, starts_at, price_kes, capacity, status, created_at) VALUES (?, ?, ?, ?, ?, ?, 'published', ?)",
  );
  for (const e of EVENTS) addEvent.run(organiser.lastInsertRowid, e.title, e.venue, startsAt(e.inDays, e.at), e.priceKes, e.capacity, now);
}
