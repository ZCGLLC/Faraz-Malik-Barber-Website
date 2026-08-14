import { SLOT_MINUTES, site, weeklyHours } from "./site";

export function zonedNow(now = new Date(), timeZone = site.timezone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "00";
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    dateObj: now,
  };
}

export function parseTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function formatTime(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function formatTimeDisplay(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, "0")} ${period}`;
}

export function weekdayOf(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day).getDay();
}

export function isClosed(date: string) {
  return weeklyHours[weekdayOf(date)] == null;
}

export function addDays(date: string, days: number) {
  const [year, month, day] = date.split("-").map(Number);
  const next = new Date(year, month - 1, day + days);
  return toDateKey(next);
}

export function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function todayKey(now = new Date()) {
  return zonedNow(now).date;
}

export function formatDateLong(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function monthLabel(year: number, monthIndex: number) {
  return new Date(year, monthIndex, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export type OccupiedSlot = {
  start: string;
  durationMin: number;
};

function overlaps(
  startA: number,
  durationA: number,
  startB: number,
  durationB: number,
) {
  return startA < startB + durationB && startA + durationA > startB;
}

export function availableSlots(
  date: string,
  durationMin: number,
  occupied: OccupiedSlot[],
  now = new Date(),
) {
  const hours = weeklyHours[weekdayOf(date)];
  if (!hours) return [];

  const open = parseTime(hours.open);
  const close = parseTime(hours.close);
  const slots: string[] = [];
  const zoned = zonedNow(now);
  const today = zoned.date;
  const nowMinutes = zoned.minutes;

  for (let t = open; t + durationMin <= close; t += SLOT_MINUTES) {
    if (date < today) continue;
    if (date === today && t <= nowMinutes + 30) continue;

    const blocked = occupied.some((booking) =>
      overlaps(t, durationMin, parseTime(booking.start), booking.durationMin),
    );
    if (!blocked) slots.push(formatTime(t));
  }

  return slots;
}

export function calendarCells(year: number, monthIndex: number) {
  const first = new Date(year, monthIndex, 1);
  const startWeekday = first.getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: Array<{ date: string | null; day: number | null }> = [];

  for (let i = 0; i < startWeekday; i++) {
    cells.push({ date: null, day: null });
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({
      date: toDateKey(new Date(year, monthIndex, day)),
      day,
    });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ date: null, day: null });
  }
  return cells;
}
