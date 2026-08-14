import { promises as fs } from "fs";
import path from "path";
import { addDays, availableSlots, todayKey, type OccupiedSlot } from "./datetime";
import { servicesById } from "./services";
import { site } from "./site";

export type Booking = {
  id: string;
  confirmation: string;
  serviceIds: string[];
  serviceNames: string[];
  date: string;
  time: string;
  durationMin: number;
  price: number;
  name: string;
  email: string;
  phone: string;
  notes: string;
  createdAt: string;
};

export type BookingInput = {
  serviceIds: string[];
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
};

const dataPath = path.join(process.cwd(), "data", "bookings.json");

declare global {
  var __farazBookings: Booking[] | undefined;
}

async function readStore(): Promise<Booking[]> {
  if (globalThis.__farazBookings) return globalThis.__farazBookings;
  try {
    const raw = await fs.readFile(dataPath, "utf8");
    const parsed = JSON.parse(raw) as Booking[];
    globalThis.__farazBookings = parsed;
    return parsed;
  } catch {
    globalThis.__farazBookings = [];
    return [];
  }
}

async function writeStore(bookings: Booking[]) {
  globalThis.__farazBookings = bookings;
  try {
    await fs.mkdir(path.dirname(dataPath), { recursive: true });
    await fs.writeFile(dataPath, JSON.stringify(bookings, null, 2));
  } catch {
    // File writes may be unavailable on some hosts; memory still holds the booking.
  }
}

function confirmationCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `FM-${code}`;
}

export function summarizeServices(serviceIds: string[]) {
  const selected = serviceIds.map((id) => servicesById[id]).filter(Boolean);
  if (selected.length === 0) {
    throw new Error("Please choose at least one service.");
  }
  return {
    selected,
    durationMin: selected.reduce((sum, service) => sum + service.durationMin, 0),
    price: selected.reduce((sum, service) => sum + service.price, 0),
    serviceNames: selected.map((service) => service.name),
  };
}

export async function getOccupied(date: string): Promise<OccupiedSlot[]> {
  const bookings = await readStore();
  return bookings
    .filter((booking) => booking.date === date)
    .map((booking) => ({
      start: booking.time,
      durationMin: booking.durationMin,
    }));
}

export async function getAvailability(date: string, durationMin: number) {
  const occupied = await getOccupied(date);
  return availableSlots(date, durationMin, occupied);
}

export async function getBooking(id: string) {
  const bookings = await readStore();
  return bookings.find((booking) => booking.id === id) ?? null;
}

export async function createBooking(input: BookingInput): Promise<Booking> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const phone = input.phone.trim();
  const notes = (input.notes ?? "").trim();

  if (!name || name.length < 2) throw new Error("Please enter your full name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Please enter a valid email.");
  }
  if (phone.replace(/\D/g, "").length < 10) {
    throw new Error("Please enter a valid phone number.");
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    throw new Error("Please choose a date.");
  }
  if (!/^\d{2}:\d{2}$/.test(input.time)) {
    throw new Error("Please choose a time.");
  }

  const today = todayKey();
  if (input.date < today) throw new Error("That date has already passed.");

  const maxKey = addDays(today, site.bookingWindowDays);
  if (input.date > maxKey) {
    throw new Error("Please choose a date within the booking window.");
  }

  const { selected, durationMin, price, serviceNames } = summarizeServices(
    input.serviceIds,
  );

  const slots = await getAvailability(input.date, durationMin);
  if (!slots.includes(input.time)) {
    throw new Error("That time is no longer available. Please choose another.");
  }

  const booking: Booking = {
    id: crypto.randomUUID(),
    confirmation: confirmationCode(),
    serviceIds: selected.map((service) => service.id),
    serviceNames,
    date: input.date,
    time: input.time,
    durationMin,
    price,
    name,
    email,
    phone,
    notes,
    createdAt: new Date().toISOString(),
  };

  const bookings = await readStore();
  bookings.push(booking);
  await writeStore(bookings);
  return booking;
}
