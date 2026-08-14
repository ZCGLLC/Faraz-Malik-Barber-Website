import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center bg-ink px-6 pt-24 text-center">
      <p className="font-mark text-[0.62rem] tracking-[0.32em] uppercase text-gold">
        404
      </p>
      <h1 className="mt-4 font-display text-5xl">This page is not in the book.</h1>
      <Link href="/" className="btn-gold mt-10">
        Return to the Atelier
      </Link>
    </div>
  );
}
