# SnookerHut website (redesign)

New design for snookerhut.com, laid out like the Rush Hour pool-games page.
Business details, booking flow, Firebase database, EmailJS notifications and the admin dashboard are the same as the original site.

## Run
    npm install
    npm run dev       # local dev server
    npm run build     # production build in dist/

## Where things are
- `src/data.js`: tables, rates, hours, email. Edit this file to change site content.
- `src/pages/Home.jsx`: the new landing page
- `src/components/Layout.jsx`: header, footer, mobile menu, booking page frame
- `src/styles/theme.css`: all public-site styles
- `src/pages/Booking*.jsx`, `EditBooking.jsx`, `Confirmation.jsx`, `Admin*`: the original logic, unchanged

## Deploying
This is a single-page app. The host must send unknown paths (for example `/booking`) to `index.html`.
