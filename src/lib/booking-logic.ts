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

function confirmationCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `FM-${code}`;
}

export function occupiedFrom(bookings: Booking[], date: string): OccupiedSlot[] {
  return bookings
    .filter((booking) => booking.date === date)
    .map((booking) => ({
      start: booking.time,
      durationMin: booking.durationMin,
    }));
}

export function slotsFor(
  date: string,
  serviceIds: string[],
  bookings: Booking[],
) {
  const { durationMin } = summarizeServices(serviceIds);
  return availableSlots(date, durationMin, occupiedFrom(bookings, date));
}

export function createBookingRecord(
  input: BookingInput,
  existing: Booking[],
): Booking {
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

  const slots = availableSlots(
    input.date,
    durationMin,
    occupiedFrom(existing, input.date),
  );
  if (!slots.includes(input.time)) {
    throw new Error("That time is no longer available. Please choose another.");
  }

  return {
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
}
