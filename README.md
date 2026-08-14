# Faraz Malik — The Atelier

A classy gentlemen’s barber website for **Faraz Malik**, with a full service menu and an online booking calendar that writes a confirmation into Google, Apple, and Outlook.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- File-backed booking store (`data/bookings.json`) with in-memory fallback
- ICS calendar files plus Google Calendar and Outlook deep links

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint

## Booking

Guests choose hair, beard, facial, or atelier rituals, pick a date and time from live availability, and receive a confirmation code. Double-booking is prevented against existing reservations. Monday is closed; sittings can be booked up to 60 days ahead.
