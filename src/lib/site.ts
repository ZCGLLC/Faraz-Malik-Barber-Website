export const site = {
  name: "Faraz Malik",
  atelier: "The Atelier",
  tagline: "Gentlemen's Barber & Grooming",
  statement: "Precision. Presence. Quiet luxury.",
  description:
    "Faraz Malik is a private gentlemen's barber atelier offering men's haircuts, beard sculpting, hot towel shaves, and facial grooming — by appointment only.",
  phone: "+1 (212) 555-0188",
  phoneHref: "tel:+12125550188",
  email: "reservations@farazmalik.com",
  emailHref: "mailto:reservations@farazmalik.com",
  address: {
    line1: "142 Mercer Street",
    line2: "SoHo, New York, NY 10012",
    maps: "https://maps.google.com/?q=142+Mercer+Street+New+York",
  },
  locationLabel: "142 Mercer Street, SoHo, New York",
  instagram: "https://instagram.com",
  timezone: "America/New_York",
  bookingWindowDays: 60,
} as const;

export const hours = [
  { day: "Monday", detail: "Closed" },
  { day: "Tuesday", detail: "9:00 — 7:00" },
  { day: "Wednesday", detail: "9:00 — 7:00" },
  { day: "Thursday", detail: "9:00 — 7:00" },
  { day: "Friday", detail: "9:00 — 7:00" },
  { day: "Saturday", detail: "9:00 — 6:00" },
  { day: "Sunday", detail: "10:00 — 4:00" },
] as const;

/** 0 Sunday … 6 Saturday. null = closed. Times are 24h local. */
export const weeklyHours: Record<
  number,
  { open: string; close: string } | null
> = {
  0: { open: "10:00", close: "16:00" },
  1: null,
  2: { open: "09:00", close: "19:00" },
  3: { open: "09:00", close: "19:00" },
  4: { open: "09:00", close: "19:00" },
  5: { open: "09:00", close: "19:00" },
  6: { open: "09:00", close: "18:00" },
};

export const SLOT_MINUTES = 15;
