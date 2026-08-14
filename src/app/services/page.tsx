import type { Metadata } from "next";
import Link from "next/link";
import {
  categoryLabels,
  formatDuration,
  formatPrice,
  getServicesByCategory,
  type ServiceCategory,
} from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Men’s haircuts, beard trims, hot towel shaves, and facial grooming at Faraz Malik’s atelier.",
};

const order: ServiceCategory[] = ["atelier", "hair", "beard", "facial"];

const intros: Record<ServiceCategory, string> = {
  atelier:
    "Complete sittings for the man who prefers one chair, one barber, and nothing left unfinished.",
  hair: "From the signature cut to a skin fade — each appointment begins with a consultation and ends with a considered finish.",
  beard:
    "Architecture for the beard, and the old ritual of steam, lather, and blade for a close shave.",
  facial:
    "Quiet, restorative work for the face and scalp. Steam, extraction, massage, and discreet detailing.",
};

export default function ServicesPage() {
  return (
    <div className="bg-ink pt-28">
      <section className="mx-auto max-w-6xl px-6 pb-16 md:px-8">
        <p className="font-mark text-[0.62rem] tracking-[0.32em] uppercase text-gold">
          The Menu
        </p>
        <h1 className="mt-4 font-display text-5xl md:text-7xl">
          Hair, beard, and face.
        </h1>
        <p className="mt-6 max-w-2xl text-[0.95rem] leading-8 text-muted">
          Every service is reserved online and held in your calendar. Durations
          include consultation and finishing. Select a sitting, or compose your
          own from the menu.
        </p>
      </section>

      {order.map((category) => (
        <section
          key={category}
          className="border-t border-gold/10"
          id={category}
        >
          <div className="mx-auto max-w-6xl px-6 py-16 md:px-8">
            <div className="md:flex md:items-end md:justify-between">
              <div>
                <h2 className="font-display text-4xl">{categoryLabels[category]}</h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
                  {intros[category]}
                </p>
              </div>
            </div>
            <div className="mt-10 divide-y divide-gold/12 border-y border-gold/12">
              {getServicesByCategory(category).map((service) => (
                <article
                  key={service.id}
                  className="grid gap-4 py-7 md:grid-cols-[1fr_auto] md:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h3 className="font-display text-2xl">{service.name}</h3>
                      <p className="text-[0.68rem] tracking-[0.18em] uppercase text-gold">
                        {formatDuration(service.durationMin)} ·{" "}
                        {formatPrice(service.price)}
                      </p>
                    </div>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
                      {service.description}
                    </p>
                  </div>
                  <Link
                    href={`/book?service=${service.id}`}
                    className="btn-gold w-fit self-start md:self-center"
                  >
                    Reserve
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-gold/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-20 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <h2 className="font-display text-4xl">Ready for the chair.</h2>
            <p className="mt-3 max-w-lg text-sm leading-7 text-muted">
              Choose a date, a time, and add the sitting to Google, Apple, or
              Outlook in one step.
            </p>
          </div>
          <Link href="/book" className="btn-solid">
            Open the Calendar
          </Link>
        </div>
      </section>
    </div>
  );
}
