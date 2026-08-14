"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Emblem from "./Emblem";

const links = [
  { href: "/", label: "Atelier" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "The Chair" },
  { href: "/book", label: "Reserve" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        overHero && !open
          ? "bg-transparent"
          : "bg-ink/90 backdrop-blur-md border-b border-gold/15"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3 text-gold-light">
          <Emblem className="h-9 w-9" />
          <span className="font-mark text-[0.72rem] tracking-[0.32em] uppercase">
            Faraz Malik
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              data-active={
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href)
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden text-gold-light tracking-[0.28em] uppercase text-[0.65rem]"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div className="border-t border-gold/15 bg-ink px-6 py-8 md:hidden">
          <nav className="flex flex-col gap-6">
            {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link text-sm"
              onClick={() => setOpen(false)}
              data-active={
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href)
              }
            >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
