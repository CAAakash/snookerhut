import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { BUSINESS } from '../data';

const NAV = [
  { to: '/#tables', label: 'Tables' },
  { to: '/#offers', label: 'Offers' },
  { to: '/#inside', label: 'Inside the Hut' },
  { to: '/#gaming', label: 'Gaming' },
  { to: '/aboutus', label: 'About' },
  { to: '/#visit', label: 'Visit' },
];

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);

  return (
    <>
      <div className="topstrip">
        <span>{BUSINESS.hours}</span>
        <span className="topstrip-dot" aria-hidden="true">•</span>
        <span>{BUSINESS.area}, {BUSINESS.city}</span>
        <span className="topstrip-dot hide-sm" aria-hidden="true">•</span>
        <span className="hide-sm">Fully air-conditioned</span>
      </div>
      <header className="site-header">
        <Link to="/" className="brand" aria-label="SnookerHut home">
          <img src="/logo-192.png" alt="" width="40" height="40" />
          <span>Snooker<em>Hut</em></span>
        </Link>

        <nav className="main-nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to}>{n.label}</Link>
          ))}
        </nav>

        <div className="header-actions">
          <NavLink to="/editbooking" className="link-quiet hide-sm">Edit booking</NavLink>
          <Link to="/booking" className="sh-btn sh-btn-gold">Book a table</Link>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <span className="sr-only">Menu</span>
            <span className="bar" /><span className="bar" />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} hidden={!open}>
        <ol>
          <li><Link to="/"><span>01</span>Home</Link></li>
          {NAV.map((n, i) => (
            <li key={n.to}>
              <Link to={n.to}><span>{String(i + 2).padStart(2, '0')}</span>{n.label}</Link>
            </li>
          ))}
          <li><Link to="/editbooking"><span>{String(NAV.length + 2).padStart(2, '0')}</span>Edit booking</Link></li>
        </ol>
        <Link to="/booking" className="sh-btn sh-btn-gold sh-btn-block">Book a table</Link>
      </div>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="brand">
            <img src="/logo-192.png" alt="" width="40" height="40" />
            <span>Snooker<em>Hut</em></span>
          </Link>
          <p className="muted">Nanganallur’s snooker and gaming lounge.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            {NAV.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4>Bookings</h4>
          <ul>
            <li><Link to="/booking">Book a table</Link></li>
            <li><Link to="/editbooking">Edit or cancel a booking</Link></li>
          </ul>
        </div>
        <div>
          <h4>Visit</h4>
          <ul>
            <li>{BUSINESS.hours}</li>
            <li>{BUSINESS.area}, {BUSINESS.city}</li>
            <li><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
            <li><a href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer">Get directions ↗</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} SnookerHut. All rights reserved.</span>
        <Link to="/admindashboard" className="link-quiet">Staff</Link>
      </div>
    </footer>
  );
}

export default function Layout() {
  return (
    <div className="site">
      <ScrollManager />
      <SiteHeader />
      <main id="main"><Outlet /></main>
      <SiteFooter />
    </div>
  );
}

export function BookingShell({ kicker, title, children }) {
  return (
    <section className="booking-shell">
      <div className="booking-shell-intro">
        <p className="kicker">{kicker}</p>
        <h1 className="display">{title}</h1>
        <ul className="booking-facts">
          <li><strong>Hours</strong>11 AM – 3 AM, every day</li>
          <li><strong>Minimum</strong>1 hour per booking</li>
          <li><strong>Slots</strong>Every 30 minutes</li>
          <li><strong>Confirmation</strong>Shown on screen right after you book</li>
        </ul>
        <p className="muted small">Need to change a slot? Use <Link to="/editbooking">Edit booking</Link> with the phone number you booked with.</p>
      </div>
      <div className="booking-shell-form">{children}</div>
    </section>
  );
}
