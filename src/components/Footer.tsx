import Link from "next/link";
import { hours, site } from "@/lib/site";
import Emblem from "./Emblem";

export default function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-ink">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-4 md:px-8">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 text-gold">
            <Emblem className="h-8 w-8" />
            <p className="font-mark text-[0.7rem] tracking-[0.32em] uppercase">
              Faraz Malik
            </p>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
            A private gentlemen’s barber atelier. Hair, beard, and facial
            grooming — by appointment only.
          </p>
        </div>

        <div>
          <p className="font-mark text-[0.62rem] tracking-[0.28em] uppercase text-gold">
            Visit
          </p>
          <p className="mt-4 text-sm leading-7 text-cream/80">
            {site.address.line1}
            <br />
            {site.address.line2}
          </p>
          <a
            href={site.phoneHref}
            className="mt-3 inline-block text-sm text-gold-light hover:text-gold"
          >
            {site.phone}
          </a>
          <br />
          <a
            href={site.emailHref}
            className="text-sm text-gold-light hover:text-gold"
          >
            {site.email}
          </a>
        </div>

        <div>
          <p className="font-mark text-[0.62rem] tracking-[0.28em] uppercase text-gold">
            Hours
          </p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            {hours.map((row) => (
              <li key={row.day} className="flex justify-between gap-6 max-w-[220px]">
                <span>{row.day}</span>
                <span className="text-muted">{row.detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mark text-[0.62rem] tracking-[0.28em] uppercase text-gold">
            Atelier
          </p>
          <nav className="mt-4 flex flex-col gap-2 text-sm text-cream/80">
            <Link href="/services" className="hover:text-gold-light">
              The Menu
            </Link>
            <Link href="/book" className="hover:text-gold-light">
              Reserve a Chair
            </Link>
            <Link href="/about" className="hover:text-gold-light">
              Faraz Malik
            </Link>
          </nav>
        </div>
      </div>
      <div className="hairline" />
      <p className="px-6 py-6 text-center text-[0.7rem] tracking-[0.18em] uppercase text-muted">
        © {new Date().getFullYear()} Faraz Malik Atelier. All rights reserved.
      </p>
    </footer>
  );
}
