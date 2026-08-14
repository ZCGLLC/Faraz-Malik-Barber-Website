import type { Metadata } from "next";
import BookingFlow from "@/components/booking/BookingFlow";

export const metadata: Metadata = {
  title: "Reserve",
  description:
    "Book a haircut, beard, or facial appointment with Faraz Malik and add it to your calendar.",
};

export default function BookPage() {
  return (
    <div className="bg-ink pt-28">
      <section className="mx-auto max-w-6xl px-6 pb-8 md:px-8">
        <p className="font-mark text-[0.62rem] tracking-[0.32em] uppercase text-gold">
          Reserve
        </p>
        <h1 className="mt-4 font-display text-5xl md:text-7xl">
          The book.
        </h1>
        <p className="mt-6 max-w-2xl text-[0.95rem] leading-8 text-muted">
          Choose your services, a date, and a time. Confirmation is immediate,
          with a file for Apple Calendar and links for Google and Outlook.
        </p>
      </section>
      <BookingFlow />
    </div>
  );
}
