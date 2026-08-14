"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import type { Booking } from "@/lib/bookings";
import {
  googleCalendarUrl,
  icsDownloadName,
  outlookCalendarUrl,
  toIcs,
} from "@/lib/calendar";
import { formatDateLong, formatTimeDisplay } from "@/lib/datetime";
import {
  categoryLabels,
  formatDuration,
  formatPrice,
  services,
  servicesById,
  type ServiceCategory,
} from "@/lib/services";
import MonthCalendar from "./MonthCalendar";

const steps = ["Services", "Calendar", "Details", "Confirmed"] as const;
const categories: ServiceCategory[] = ["atelier", "hair", "beard", "facial"];

function downloadIcs(booking: Booking) {
  const blob = new Blob([toIcs(booking)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = icsDownloadName(booking);
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function BookingFlowInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const preset = searchParams.get("service");

  const [selected, setSelected] = useState<string[]>(() =>
    preset && servicesById[preset] ? [preset] : [],
  );
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const requestKey = date && selected.length ? `${date}|${selected.join(",")}` : "";
  const [slotResponse, setSlotResponse] = useState<{ key: string; slots: string[] }>({
    key: "",
    slots: [],
  });
  const slots = slotResponse.key === requestKey ? slotResponse.slots : [];
  const loadingSlots = Boolean(requestKey) && slotResponse.key !== requestKey;
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);

  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [monthIndex, setMonthIndex] = useState(now.getMonth());

  const summary = useMemo(() => {
    const chosen = selected
      .map((id) => servicesById[id])
      .filter(Boolean);
    return {
      chosen,
      durationMin: chosen.reduce((sum, service) => sum + service.durationMin, 0),
      price: chosen.reduce((sum, service) => sum + service.price, 0),
    };
  }, [selected]);

  useEffect(() => {
    if (!requestKey || !date) return;
    const params = new URLSearchParams({
      date,
      services: selected.join(","),
    });
    const key = requestKey;
    let cancelled = false;
    fetch(`/api/availability?${params.toString()}`)
      .then(async (response) => {
        const data = (await response.json()) as { slots?: string[]; error?: string };
        if (!response.ok) throw new Error(data.error ?? "Unable to load times.");
        if (!cancelled) setSlotResponse({ key, slots: data.slots ?? [] });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setSlotResponse({ key, slots: [] });
          setError(err instanceof Error ? err.message : "Unable to load times.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [requestKey, date, selected]);

  function toggleService(id: string) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
    setDate(null);
    setTime(null);
  }

  function goNext() {
    setError(null);
    if (step === 0 && selected.length === 0) {
      setError("Please choose at least one service.");
      return;
    }
    if (step === 1 && (!date || !time)) {
      setError("Please choose a date and time.");
      return;
    }
    setStep((value) => Math.min(value + 1, 3));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!date || !time) return;
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceIds: selected,
          date,
          time,
          name,
          email,
          phone,
          notes,
        }),
      });
      const data = (await response.json()) as { booking?: Booking; error?: string };
      if (!response.ok || !data.booking) {
        throw new Error(data.error ?? "Unable to complete the reservation.");
      }
      setBooking(data.booking);
      setStep(3);
      router.replace("/book");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to complete the reservation.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 md:px-8">
      <ol className="mb-12 flex flex-wrap gap-6 border-b border-gold/15 pb-6">
        {steps.map((label, index) => (
          <li
            key={label}
            className={`text-[0.68rem] tracking-[0.22em] uppercase ${
              index === step
                ? "text-gold-light"
                : index < step
                  ? "text-gold"
                  : "text-muted"
            }`}
          >
            0{index + 1} {label}
          </li>
        ))}
      </ol>

      {error ? (
        <p className="mb-8 border border-gold/30 bg-gold/5 px-4 py-3 text-sm text-gold-light">
          {error}
        </p>
      ) : null}

      {step === 0 ? (
        <div>
          {categories.map((category) => (
            <div key={category} className="mb-10">
              <h2 className="font-display text-3xl">{categoryLabels[category]}</h2>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {services
                  .filter((service) => service.category === category)
                  .map((service) => {
                    const active = selected.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => toggleService(service.id)}
                        className={`border p-5 text-left transition ${
                          active
                            ? "border-gold bg-gold/10"
                            : "border-gold/20 hover:border-gold/50"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <p className="font-display text-xl">{service.name}</p>
                          <p className="text-[0.68rem] tracking-[0.14em] uppercase text-gold">
                            {formatPrice(service.price)}
                          </p>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-muted">
                          {service.description}
                        </p>
                        <p className="mt-3 text-[0.65rem] tracking-[0.16em] uppercase text-gold-light">
                          {formatDuration(service.durationMin)}
                          {active ? " · Selected" : ""}
                        </p>
                      </button>
                    );
                  })}
              </div>
            </div>
          ))}
          <div className="sticky bottom-0 flex items-center justify-between gap-4 border-t border-gold/20 bg-ink/95 py-5 backdrop-blur">
            <p className="text-sm text-muted">
              {selected.length === 0
                ? "Select one or more services."
                : `${selected.length} selected · ${formatDuration(summary.durationMin)} · ${formatPrice(summary.price)}`}
            </p>
            <button type="button" className="btn-solid" onClick={goNext}>
              Continue
            </button>
          </div>
        </div>
      ) : null}

      {step === 1 ? (
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <MonthCalendar
            year={year}
            monthIndex={monthIndex}
            selected={date}
            onSelect={(value) => {
              setDate(value);
              setTime(null);
              setError(null);
            }}
            onPrev={() => {
              const next = new Date(year, monthIndex - 1, 1);
              setYear(next.getFullYear());
              setMonthIndex(next.getMonth());
            }}
            onNext={() => {
              const next = new Date(year, monthIndex + 1, 1);
              setYear(next.getFullYear());
              setMonthIndex(next.getMonth());
            }}
          />
          <div>
            <h3 className="font-display text-3xl">
              {date ? formatDateLong(date) : "Choose a day"}
            </h3>
            <p className="mt-2 text-sm text-muted">
              {summary.chosen.map((service) => service.name).join(" · ")} ·{" "}
              {formatDuration(summary.durationMin)}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {!date ? (
                <p className="col-span-full text-sm text-muted">
                  Select a date to see the book.
                </p>
              ) : loadingSlots ? (
                <p className="col-span-full text-sm text-muted">Opening the book…</p>
              ) : slots.length === 0 ? (
                <p className="col-span-full text-sm text-muted">
                  No remaining sittings on this day. Please choose another date.
                </p>
              ) : (
                slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTime(slot)}
                    className={`border px-3 py-3 text-sm transition ${
                      time === slot
                        ? "border-gold bg-gold text-ink"
                        : "border-gold/25 text-cream hover:border-gold"
                    }`}
                  >
                    {formatTimeDisplay(slot)}
                  </button>
                ))
              )}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <button type="button" className="btn-gold" onClick={() => setStep(0)}>
                Back
              </button>
              <button type="button" className="btn-solid" onClick={goNext}>
                Continue
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <form onSubmit={submit} className="grid gap-12 lg:grid-cols-[1fr_0.8fr]">
          <div className="space-y-5">
            <label className="block">
              <span className="text-[0.65rem] tracking-[0.22em] uppercase text-gold">
                Full name
              </span>
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full border border-gold/25 bg-transparent px-4 py-3 outline-none focus:border-gold"
              />
            </label>
            <label className="block">
              <span className="text-[0.65rem] tracking-[0.22em] uppercase text-gold">
                Email
              </span>
              <input
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full border border-gold/25 bg-transparent px-4 py-3 outline-none focus:border-gold"
              />
            </label>
            <label className="block">
              <span className="text-[0.65rem] tracking-[0.22em] uppercase text-gold">
                Phone
              </span>
              <input
                required
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="mt-2 w-full border border-gold/25 bg-transparent px-4 py-3 outline-none focus:border-gold"
              />
            </label>
            <label className="block">
              <span className="text-[0.65rem] tracking-[0.22em] uppercase text-gold">
                Notes for Faraz
              </span>
              <textarea
                rows={4}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                className="mt-2 w-full border border-gold/25 bg-transparent px-4 py-3 outline-none focus:border-gold"
                placeholder="Preferred style, sensitivities, first visit…"
              />
            </label>
            <div className="flex flex-wrap gap-3 pt-2">
              <button type="button" className="btn-gold" onClick={() => setStep(1)}>
                Back
              </button>
              <button type="submit" className="btn-solid" disabled={submitting}>
                {submitting ? "Holding the chair…" : "Confirm reservation"}
              </button>
            </div>
          </div>
          <aside className="border border-gold/20 p-8 h-fit">
            <p className="font-mark text-[0.62rem] tracking-[0.28em] uppercase text-gold">
              Your sitting
            </p>
            <ul className="mt-5 space-y-2 text-sm text-cream/85">
              {summary.chosen.map((service) => (
                <li key={service.id} className="flex justify-between gap-4">
                  <span>{service.name}</span>
                  <span className="text-gold-light">{formatPrice(service.price)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-gold/15 pt-5 text-sm leading-7 text-muted">
              <p>{date ? formatDateLong(date) : ""}</p>
              <p>{time ? formatTimeDisplay(time) : ""} · {formatDuration(summary.durationMin)}</p>
              <p className="mt-3 text-gold-light">
                Total {formatPrice(summary.price)}
              </p>
            </div>
          </aside>
        </form>
      ) : null}

      {step === 3 && booking ? (
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-mark text-[0.62rem] tracking-[0.32em] uppercase text-gold">
              Confirmed
            </p>
            <h2 className="mt-4 font-display text-5xl">The chair is yours.</h2>
            <p className="mt-6 text-[0.95rem] leading-8 text-muted">
              {booking.name}, your sitting is held for{" "}
              {formatDateLong(booking.date)} at {formatTimeDisplay(booking.time)}.
              Confirmation {booking.confirmation}.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              Add the appointment to your calendar so the hour is kept.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="btn-solid"
                onClick={() => downloadIcs(booking)}
              >
                Apple / ICS
              </button>
              <a
                className="btn-gold"
                href={googleCalendarUrl(booking)}
                target="_blank"
                rel="noreferrer"
              >
                Google Calendar
              </a>
              <a
                className="btn-gold"
                href={outlookCalendarUrl(booking)}
                target="_blank"
                rel="noreferrer"
              >
                Outlook
              </a>
              <a className="btn-gold" href={`/api/bookings/${booking.id}/ics`}>
                Download file
              </a>
            </div>
          </div>
          <aside className="border border-gold/20 p-8">
            <p className="font-mark text-[0.62rem] tracking-[0.28em] uppercase text-gold">
              {booking.confirmation}
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {booking.serviceNames.map((serviceName) => (
                <li key={serviceName}>{serviceName}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-7 text-muted">
              {formatDateLong(booking.date)}
              <br />
              {formatTimeDisplay(booking.time)} · {formatDuration(booking.durationMin)}
              <br />
              {formatPrice(booking.price)}
            </p>
          </aside>
        </div>
      ) : null}
    </section>
  );
}

export default function BookingFlow() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-6 pb-24 text-muted md:px-8">
          Opening the book…
        </div>
      }
    >
      <BookingFlowInner />
    </Suspense>
  );
}
