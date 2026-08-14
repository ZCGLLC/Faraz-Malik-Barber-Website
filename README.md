# Faraz Malik — The Atelier

A classy gentlemen’s barber website for **Faraz Malik**, with a full service menu and an online booking calendar that writes a confirmation into Google, Apple, and Outlook.

Live site (GitHub Pages): **https://zcgllc.github.io/Faraz-Malik-Barber-Website/**

## Stack

- Next.js (static export) + TypeScript + Tailwind CSS
- Browser-side booking book with calendar holds (ICS, Google Calendar, Outlook)

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — local development
- `npm run build` — production static export to `out/`
- `npm run lint` — ESLint

To preview the production export:

```bash
npx serve out
```

## Booking

Guests choose hair, beard, facial, or atelier rituals, pick a date and time, and receive a confirmation code. The sitting can be added to Apple, Google, or Outlook calendars. Monday is closed; sittings can be booked up to 60 days ahead.
