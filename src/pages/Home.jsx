import { Link } from 'react-router-dom';
import { BUSINESS, TABLES, INSIDE, AUDIENCE } from '../data';
import heroImg from '../assets/snookerbg4.webp';
import offerImg from '../assets/offercard3.webp';
import feltImg from '../assets/snookerbackground.webp';

const MARQUEE = ['Snooker', '8-Ball Pool', 'PlayStation 5', 'PC Gaming', 'Open till 3 AM', 'Nanganallur'];

const Home = () => (
  <>
    {/* Hero */}
    <section className="hero" style={{ '--hero-img': `url(${heroImg})` }}>
      <div className="hero-inner">
        <p className="kicker">{BUSINESS.area} · South {BUSINESS.city}</p>
        <h1 className="display">
          Snooker &amp; <em>gaming</em> lounge
        </h1>
        <p className="lede">
          Six snooker and pool tables, PlayStation and PC gaming in a neon-lit,
          fully air-conditioned lounge. Drop in for a quick 8-ball match or stay for
          a full gaming night. We’re open till 3 AM.
        </p>
        <div className="cta-row">
          <Link to="/booking" className="sh-btn sh-btn-gold">Book a table</Link>
          <a href="#offers" className="sh-btn sh-btn-ghost">Grab your offers</a>
          <Link to="/editbooking" className="sh-btn sh-btn-link">Edit a booking →</Link>
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="stats" aria-label="SnookerHut at a glance">
      <div><strong>6</strong><span>Snooker &amp; pool tables</span></div>
      <div><strong>3</strong><span>Pro snooker boards</span></div>
      <div><strong>16</strong><span>Hours open, every day</span></div>
      <div><strong>3 AM</strong><span>Last slot ends</span></div>
    </section>

    {/* Tables & rates */}
    <section id="tables" className="section">
      <header className="section-head">
        <p className="kicker">Tables &amp; rates</p>
        <h2 className="display">Pick your <em>table</em></h2>
        <p className="muted">Rates are per table, per hour. Book online in slots of 30 minutes, with a 1-hour minimum.</p>
      </header>
      <div className="table-grid">
        {TABLES.map((t) => (
          <article key={t.id} className={`table-card-pub ${t.id.startsWith('S') ? 'is-pro' : ''}`}>
            <div className="table-id">{t.id}</div>
            <div className="table-body">
              <p className="table-kind">{t.kind}</p>
              <h3>{t.name}</h3>
              <p className="muted small">{t.note}</p>
            </div>
            <div className="table-price">
              {t.rate ? (
                <>
                  <span className="amount">₹{t.rate}</span>
                  <span className="per">/ hour</span>
                </>
              ) : (
                <span className="per">Walk-in</span>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="center">
        <Link to="/booking" className="sh-btn sh-btn-gold">Check availability</Link>
      </div>
    </section>

    {/* Offer */}
    <section id="offers" className="section offer">
      <div className="offer-media">
        <img src={offerImg} alt="SnookerHut offer poster: 2 boards, 1 hour for ₹300, 2 hours for ₹500" loading="lazy" />
      </div>
      <div className="offer-copy">
        <p className="kicker">Daytime offer</p>
        <h2 className="display">Two boards.<br /><em>Better rates.</em></h2>
        <div className="offer-prices">
          <div><span className="amount">₹300</span><span>1 hour</span></div>
          <div><span className="amount">₹500</span><span>2 hours</span></div>
        </div>
        <ul className="ticks">
          <li>Starts from 11 AM</li>
          <li>Last slot is 2 – 4 PM</li>
          <li>Online bookings get extra discounts</li>
        </ul>
        <Link to="/booking" className="sh-btn sh-btn-gold">Book now</Link>
      </div>
    </section>

    {/* Marquee */}
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...MARQUEE, ...MARQUEE, ...MARQUEE].map((m, i) => (
          <span key={i}>{m}<i>●</i></span>
        ))}
      </div>
    </div>

    {/* Inside */}
    <section id="inside" className="section">
      <header className="section-head">
        <p className="kicker">What’s inside the Hut?</p>
        <h2 className="display">Everything to <em>play</em>, relax &amp; repeat</h2>
      </header>
      <ol className="inside-grid">
        {INSIDE.map((item, i) => (
          <li key={item.title}>
            <span className="num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            <p className="muted">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>

    {/* Gaming */}
    <section id="gaming" className="section gaming" style={{ '--felt-img': `url(${feltImg})` }}>
      <div className="gaming-inner">
        <p className="kicker">Beyond the baize</p>
        <h2 className="display">Console &amp; <em>PC</em> showdowns</h2>
        <p className="lede">
          From cue sports to console fights. Grab a controller between frames or
          spend the night in the gaming zone.
        </p>
        <div className="gaming-cards">
          <div><h3>PlayStation 4</h3><p className="muted">Multiplayer couch gaming</p></div>
          <div><h3>PlayStation 5</h3><p className="muted">Current-gen titles</p></div>
          <div><h3>Gaming PCs</h3><p className="muted">High-end rigs, latest titles</p></div>
        </div>
      </div>
    </section>

    {/* Audience */}
    <section className="section">
      <header className="section-head">
        <p className="kicker">Who’s SnookerHut for?</p>
        <h2 className="display">Pros, first-timers &amp; <em>night owls</em></h2>
      </header>
      <div className="audience-grid">
        {AUDIENCE.map((a) => (
          <div key={a.title} className="audience-card">
            <span className="emoji" aria-hidden="true">{a.icon}</span>
            <h3>{a.title}</h3>
            <p className="muted">{a.text}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Visit */}
    <section id="visit" className="section visit">
      <div>
        <p className="kicker">Visit</p>
        <h2 className="display">Your next frame is <em>waiting</em></h2>
        <p className="lede">Whether you’re a pro, a weekend player or just searching for something fun to do tonight, SnookerHut is the place.</p>
        <div className="cta-row">
          <Link to="/booking" className="sh-btn sh-btn-gold">Book a table</Link>
          <a href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer" className="sh-btn sh-btn-ghost">Get directions ↗</a>
        </div>
      </div>
      <dl className="visit-card">
        <div><dt>Hours</dt><dd>Every day<br />11:00 AM – 3:00 AM</dd></div>
        <div><dt>Where</dt><dd>{BUSINESS.area}<br />{BUSINESS.city}</dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></dd></div>
      </dl>
    </section>
  </>
);

export default Home;
