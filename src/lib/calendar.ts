import { formatTime, parseTime } from "./datetime";
import type { Booking } from "./booking-logic";
import { site } from "./site";

function compact(date: string, time: string) {
  const [year, month, day] = date.split("-");
  const [hour, minute] = time.split(":");
  return `${year}${month}${day}T${hour}${minute}00`;
}

function addMinutes(time: string, minutes: number) {
  return formatTime(parseTime(time) + minutes);
}

function icsEscape(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

function fold(line: string) {
  const chunks: string[] = [];
  let remaining = line;
  while (remaining.length > 74) {
    chunks.push(remaining.slice(0, 74));
    remaining = " " + remaining.slice(74);
  }
  chunks.push(remaining);
  return chunks.join("\r\n");
}

export function bookingTitle(booking: Pick<Booking, "serviceNames">) {
  return `Faraz Malik — ${booking.serviceNames.join(" + ")}`;
}

export function bookingDescription(booking: Booking) {
  const lines = [
    `Confirmation ${booking.confirmation}`,
    `With Faraz Malik at The Atelier.`,
    `Services: ${booking.serviceNames.join(", ")}.`,
    `Duration: ${booking.durationMin} minutes.`,
    `Guest: ${booking.name}.`,
  ];
  if (booking.notes) lines.push(`Notes: ${booking.notes}`);
  lines.push(`Reservations: ${site.phone}`);
  return lines.join("\n");
}

export function toIcs(booking: Booking) {
  const start = compact(booking.date, booking.time);
  const end = compact(booking.date, addMinutes(booking.time, booking.durationMin));
  const stamp = new Date(booking.createdAt)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Faraz Malik Atelier//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${booking.id}@farazmalik.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=${site.timezone}:${start}`,
    `DTEND;TZID=${site.timezone}:${end}`,
    fold(`SUMMARY:${icsEscape(bookingTitle(booking))}`),
    fold(`DESCRIPTION:${icsEscape(bookingDescription(booking))}`),
    fold(`LOCATION:${icsEscape(site.locationLabel)}`),
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.join("\r\n") + "\r\n";
}

export function googleCalendarUrl(booking: Booking) {
  const start = compact(booking.date, booking.time);
  const end = compact(booking.date, addMinutes(booking.time, booking.durationMin));
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: bookingTitle(booking),
    dates: `${start}/${end}`,
    ctz: site.timezone,
    details: bookingDescription(booking),
    location: site.locationLabel,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function outlookCalendarUrl(booking: Booking) {
  const start = `${booking.date}T${booking.time}:00`;
  const endTime = addMinutes(booking.time, booking.durationMin);
  const end = `${booking.date}T${endTime}:00`;
  const params = new URLSearchParams({
    path: "/calendar/action/compose",
    rru: "addevent",
    subject: bookingTitle(booking),
    startdt: start,
    enddt: end,
    body: bookingDescription(booking),
    location: site.locationLabel,
  });
  return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
}

export function icsDownloadName(booking: Booking) {
  return `faraz-malik-${booking.confirmation.toLowerCase()}.ics`;
}
