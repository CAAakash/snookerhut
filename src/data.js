// Business details, taken from the live snookerhut.com app.
export const BUSINESS = {
  name: 'SnookerHut',
  area: 'Nanganallur',
  city: 'Chennai',
  hours: 'Open daily · 11 AM – 3 AM',
  email: 'snookerhut25@gmail.com',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=SnookerHut+Nanganallur+Chennai',
};

// The rates customers see on the booking form.
export const TABLES = [
  { id: 'S1', name: 'SteelCushion PRO', kind: 'Snooker', rate: 300, note: 'Steel-cushion tournament snooker table' },
  { id: 'S2', name: 'MillenniumMs PRO', kind: 'Snooker', rate: 250, note: 'Professional snooker table' },
  { id: 'S3', name: 'SharmaS2 PRO', kind: 'Snooker', rate: 240, note: 'Professional snooker table' },
  { id: 'M1', name: '8-Ball / Snooker', kind: '9 × 5 ft', rate: 200, note: 'Mini table for 8-ball pool or snooker' },
  { id: 'M2', name: '8-Ball / Snooker', kind: '10 × 5 ft', rate: 220, note: 'Mini table for 8-ball pool or snooker' },
  { id: 'M3', name: '8-Ball / Snooker', kind: 'Mini table', rate: null, note: 'Walk-in only' },
];

export const INSIDE = [
  { title: '6 premium tables', text: 'Snooker and pool tables: S1, S2, S3, M1, M2 and M3.' },
  { title: 'Tournaments & training', text: '8-ball pool tournaments, cash prizes and training sessions.' },
  { title: 'PlayStation 4 & 5', text: 'Multiplayer console gaming. Bring your squad.' },
  { title: 'PC gaming zone', text: 'High-end gaming PCs with the latest titles.' },
  { title: 'Book online, save', text: 'Online table booking comes with discounts.' },
  { title: 'Cool, clean & safe', text: 'Fully air-conditioned and friendly to all ages.' },
];

export const AUDIENCE = [
  { icon: '🎱', title: 'Snooker & pool lovers', text: 'Beginners, casual players and pros looking for the best 8-ball and billiards spot in Chennai.' },
  { icon: '🎮', title: 'Console & PC gamers', text: 'Bring your squad or go solo.' },
  { icon: '👫', title: 'Couples & friends', text: 'Fun evenings and easy weekends.' },
  { icon: '🌙', title: 'Late-night players', text: 'We’re open till 3 AM.' },
];
