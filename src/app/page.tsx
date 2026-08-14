import Image from "next/image";
import Link from "next/link";
import { hours, site } from "@/lib/site";
import { formatDuration, formatPrice, getServicesByCategory } from "@/lib/services";

const featured = [
  getServicesByCategory("hair")[0],
  getServicesByCategory("beard")[0],
  getServicesByCategory("facial")[0],
];

const rituals = [
  {
    step: "01",
    title: "Arrive",
    copy: "A quiet chair, a linen cape, and a considered consultation. No rush. No waiting room theatre.",
  },
  {
    step: "02",
    title: "The Work",
    copy: "Scissors, razor, and steam. Faraz works with the grain of your hair and the architecture of your face.",
  },
  {
    step: "03",
    title: "Depart",
    copy: "A finished silhouette, a discreet product recommendation, and a calendar hold for the next sitting.",
  },
];

const words = [
  {
    quote:
      "The only chair I trust. Unhurried, exact, and somehow both classic and current.",
    name: "James R.",
  },
  {
    quote:
      "A hot towel shave that belongs in another century — in the best possible way.",
    name: "Michael A.",
  },
  {
    quote:
      "I book the Executive before every board week. I leave looking like I have time.",
    name: "David K.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[100svh] grain">
        <Image
          src="/images/hero-atelier.webp"
          alt="The Faraz Malik atelier interior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/45 to-ink" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-20 pt-32 md:px-8 md:pb-24">
          <p className="font-mark text-[0.68rem] tracking-[0.42em] uppercase text-gold-light">
            SoHo · By Appointment
          </p>
          <h1 className="mt-6 font-display text-5xl font-medium leading-[0.92] text-cream sm:text-7xl md:text-8xl">
            Faraz Malik
          </h1>
          <p className="mt-5 max-w-xl font-display text-2xl italic text-gold-light/90 md:text-3xl">
            {site.statement}
          </p>
          <p className="mt-6 max-w-lg text-sm leading-7 text-cream/75">
            A private gentlemen’s barber. Haircuts, beard work, and facial
            grooming — reserved in advance, held in calendar.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/book" className="btn-solid">
              Reserve a Chair
            </Link>
            <Link href="/services" className="btn-gold">
              View the Menu
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-8 md:py-32">
          <div>
            <p className="font-mark text-[0.62rem] tracking-[0.32em] uppercase text-gold">
              The House
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Grooming as a private sitting.
            </h2>
            <p className="mt-6 text-[0.95rem] leading-8 text-muted">
              Faraz Malik’s atelier is not a walk-in shop. Each appointment is
              a reserved hour in the chair — scissors, straight razor, and
              steam — for men who prefer their grooming done once, and done
              well.
            </p>
            <p className="mt-4 text-[0.95rem] leading-8 text-muted">
              Hair, beard, and face are treated as one composition. You leave
              with a silhouette that holds through the week, not merely through
              the afternoon.
            </p>
          </div>
          <div className="relative">
            <Image
              src="/images/tools-still-life.webp"
              alt="Gold grooming tools on black marble"
              width={1600}
              height={900}
              className="w-full gold-ring object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-ink-soft">
        <div className="mx-auto max-w-6xl px-6 py-24 md:px-8 md:py-32">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mark text-[0.62rem] tracking-[0.32em] uppercase text-gold">
                The Craft
              </p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl">
                Hair. Beard. Face.
              </h2>
            </div>
            <Link href="/services" className="btn-gold">
              Full Menu
            </Link>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                image: "/images/service-cut.webp",
                title: "Men’s Haircuts",
                copy: "Signature cuts, skin fades, scissor work, and quiet finishing.",
                service: featured[0],
              },
              {
                image: "/images/service-beard.webp",
                title: "Beard & Shave",
                copy: "Sculpted beards, hot towels, and the straight-razor ritual.",
                service: featured[1],
              },
              {
                image: "/images/service-facial.webp",
                title: "Facial Grooming",
                copy: "Atelier facials, extractions, brow work, and scalp treatments.",
                service: featured[2],
              },
            ].map((card) => (
              <article key={card.title} className="group">
                <div className="overflow-hidden gold-ring">
                  <Image
                    src={card.image}
                    alt={card.title}
                    width={1200}
                    height={900}
                    className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-6 font-display text-3xl">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{card.copy}</p>
                <p className="mt-4 text-[0.68rem] tracking-[0.22em] uppercase text-gold">
                  From {formatPrice(card.service.price)} ·{" "}
                  {formatDuration(card.service.durationMin)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-24 md:grid-cols-2 md:px-8 md:py-32">
          <div className="relative">
            <Image
              src="/images/faraz-portrait.webp"
              alt="Faraz Malik in the atelier"
              width={900}
              height={1200}
              className="w-full gold-ring object-cover"
            />
          </div>
          <div>
            <p className="font-mark text-[0.62rem] tracking-[0.32em] uppercase text-gold">
              The Chair
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">
              One barber. One standard.
            </h2>
            <p className="mt-6 text-[0.95rem] leading-8 text-muted">
              Faraz built the atelier for men who want a relationship with
              their barber, not a rotation of chairs. Consultations are
              honest. Lines are architectural. The finish is never hurried.
            </p>
            <Link href="/about" className="btn-gold mt-8">
              The Story
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ink-soft">
        <div className="mx-auto max-w-6xl px-6 py-24 md:px-8 md:py-32">
          <p className="font-mark text-[0.62rem] tracking-[0.32em] uppercase text-gold">
            The Ritual
          </p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">
            How an hour is spent.
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {rituals.map((item) => (
              <article key={item.step} className="border-t border-gold/25 pt-8">
                <p className="font-mark text-[0.68rem] tracking-[0.28em] text-gold">
                  {item.step}
                </p>
                <h3 className="mt-4 font-display text-3xl">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <Image
          src="/images/lounge.webp"
          alt="The atelier lounge"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:px-8 md:py-32">
          <p className="font-mark text-[0.62rem] tracking-[0.32em] uppercase text-gold">
            In Confidence
          </p>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {words.map((item) => (
              <blockquote key={item.name} className="border border-gold/20 p-8">
                <p className="font-display text-2xl leading-snug italic text-cream">
                  “{item.quote}”
                </p>
                <footer className="mt-6 text-[0.68rem] tracking-[0.22em] uppercase text-gold">
                  {item.name}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:px-8 md:py-32">
          <div>
            <p className="font-mark text-[0.62rem] tracking-[0.32em] uppercase text-gold">
              Visit
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">
              {site.address.line1}
            </h2>
            <p className="mt-3 text-muted">{site.address.line2}</p>
            <p className="mt-8 text-sm leading-7 text-cream/80">
              Monday closed. Tuesday through Friday, nine until seven.
              Saturday until six. Sunday, ten until four.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/book" className="btn-solid">
                Book Online
              </Link>
              <a href={site.phoneHref} className="btn-gold">
                Call the Atelier
              </a>
            </div>
          </div>
          <ul className="space-y-3 self-center border border-gold/20 p-8">
            {hours.map((row) => (
              <li
                key={row.day}
                className="flex justify-between border-b border-gold/10 py-2 text-sm last:border-0"
              >
                <span>{row.day}</span>
                <span className="text-gold-light">{row.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
