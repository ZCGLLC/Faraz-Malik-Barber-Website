"use client";

import { addDays, calendarCells, isClosed, monthLabel, todayKey } from "@/lib/datetime";
import { site } from "@/lib/site";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type Props = {
  year: number;
  monthIndex: number;
  selected: string | null;
  onSelect: (date: string) => void;
  onPrev: () => void;
  onNext: () => void;
};

export default function MonthCalendar({
  year,
  monthIndex,
  selected,
  onSelect,
  onPrev,
  onNext,
}: Props) {
  const today = todayKey();
  const max = addDays(today, site.bookingWindowDays);

  const cells = calendarCells(year, monthIndex);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={onPrev}
          className="text-[0.68rem] tracking-[0.22em] uppercase text-gold-light hover:text-gold"
        >
          Prev
        </button>
        <h3 className="font-display text-2xl">{monthLabel(year, monthIndex)}</h3>
        <button
          type="button"
          onClick={onNext}
          className="text-[0.68rem] tracking-[0.22em] uppercase text-gold-light hover:text-gold"
        >
          Next
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[0.62rem] tracking-[0.18em] uppercase text-muted">
        {weekdays.map((day) => (
          <div key={day} className="py-2">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((cell, index) => {
          if (!cell.date) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }
          const closed = isClosed(cell.date);
          const past = cell.date < today;
          const beyond = cell.date > max;
          const disabled = closed || past || beyond;
          const isSelected = selected === cell.date;
          const isToday = cell.date === today;

          return (
            <button
              key={cell.date}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(cell.date as string)}
              className={`aspect-square text-sm transition ${
                isSelected
                  ? "bg-gold text-ink"
                  : disabled
                    ? "cursor-not-allowed text-muted/35"
                    : isToday
                      ? "text-gold-light ring-1 ring-gold/50 hover:bg-gold/15"
                      : "text-cream hover:bg-gold/10"
              }`}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-[0.7rem] tracking-[0.12em] uppercase text-muted">
        Closed Mondays · Bookings up to {site.bookingWindowDays} days ahead
      </p>
    </div>
  );
}
