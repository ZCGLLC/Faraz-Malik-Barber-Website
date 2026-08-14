import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Chair",
  description:
    "The story of Faraz Malik’s gentlemen’s barber atelier in SoHo, New York.",
};

export default function AboutPage() {
  return (
    <div className="bg-ink pt-28">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 md:grid-cols-2 md:px-8">
        <div>
          <p className="font-mark text-[0.62rem] tracking-[0.32em] uppercase text-gold">
            The Chair
          </p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl">
            Faraz Malik
          </h1>
          <p className="mt-6 font-display text-2xl italic text-gold-light">
            A barber of quiet conviction.
          </p>
          <p className="mt-6 text-[0.95rem] leading-8 text-muted">
            Faraz trained in the old discipline: hot towels, a true razor, and
            the patience to cut to the bone structure rather than the trend of
            the month. The atelier in SoHo is the expression of that
            discipline — one chair, reserved sittings, and a standard that does
            not loosen at the end of the day.
          </p>
          <p className="mt-4 text-[0.95rem] leading-8 text-muted">
            Gentlemen come for a haircut and stay for the ritual. Beards are
            sculpted. Faces are restored. Nothing is performed for the street
            window. The work is private, precise, and meant to last.
          </p>
        </div>
        <Image
          src="/images/faraz-portrait.webp"
          alt="Faraz Malik"
          width={900}
          height={1200}
          className="w-full gold-ring object-cover"
        />
      </section>

      <section className="bg-ink-soft">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-3 md:px-8">
          {[
            {
              title: "By appointment",
              copy: "The book opens sixty days ahead. Walk-ins are not taken. Your hour is yours.",
            },
            {
              title: "One standard",
              copy: "Whether a buzz cut or The Royal Atelier, the same attention is given to line, weight, and finish.",
            },
            {
              title: "Held in calendar",
              copy: "Every reservation generates a calendar hold for Google, Apple, and Outlook — so the sitting is not forgotten.",
            },
          ].map((item) => (
            <article key={item.title} className="border-t border-gold/25 pt-8">
              <h2 className="font-display text-3xl">{item.title}</h2>
              <p className="mt-4 text-sm leading-7 text-muted">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-8">
        <Image
          src="/images/finish-portrait.webp"
          alt="A finished cut and beard"
          width={1400}
          height={788}
          className="w-full gold-ring object-cover"
        />
        <div>
          <p className="font-mark text-[0.62rem] tracking-[0.32em] uppercase text-gold">
            The Rooms
          </p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">
            Mercer Street, SoHo
          </h2>
          <p className="mt-6 text-[0.95rem] leading-8 text-muted">
            {site.address.line1}, {site.address.line2}. A dark, quiet interior
            of walnut, brass, and marble. You are received, seated, and left
            with the work — not a television, not a queue.
          </p>
          <p className="mt-4 text-[0.95rem] leading-8 text-muted">
            Questions before you book? Write to{" "}
            <a href={site.emailHref} className="text-gold-light">
              {site.email}
            </a>{" "}
            or call{" "}
            <a href={site.phoneHref} className="text-gold-light">
              {site.phone}
            </a>
            .
          </p>
          <Link href="/book" className="btn-solid mt-8">
            Reserve with Faraz
          </Link>
        </div>
      </section>
    </div>
  );
}
