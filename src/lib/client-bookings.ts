import {
  createBookingRecord,
  slotsFor,
  type Booking,
  type BookingInput,
} from "./booking-logic";

const KEY = "faraz-malik-bookings-v1";

export function loadBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]") as Booking[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBookings(bookings: Booking[]) {
  localStorage.setItem(KEY, JSON.stringify(bookings));
}

export function clientAvailability(date: string, serviceIds: string[]) {
  return slotsFor(date, serviceIds, loadBookings());
}

export function clientCreateBooking(input: BookingInput): Booking {
  const existing = loadBookings();
  const booking = createBookingRecord(input, existing);
  saveBookings([...existing, booking]);
  return booking;
}
