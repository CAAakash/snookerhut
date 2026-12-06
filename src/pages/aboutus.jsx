import { Link } from 'react-router-dom';
import { INSIDE, AUDIENCE } from '../data';

const Aboutus = () => (
  <article className="section prose">
    <p className="kicker">About us</p>
    <h1 className="display">Welcome to Snooker<em>Hut</em></h1>
    <p className="lede">Nanganallur’s snooker and gaming lounge.</p>
    <p>
      Looking for the best snooker spot, gaming café or chill hangout in South Chennai?
      Your search ends here. SnookerHut in Nanganallur mixes competitive spirit with
      plenty of fun, from cue sports to console showdowns.
    </p>
    <p>
      Step into a neon-lit, fully air-conditioned lounge built for snooker lovers,
      casual players and serious gamers alike. Drop in for a quick 8-ball match or
      plan a full gaming night. SnookerHut has everything you need to play, relax and repeat.
    </p>

    <h2>What’s inside the Hut?</h2>
    <ul className="ticks">
      {INSIDE.map((i) => <li key={i.title}><strong>{i.title}.</strong> {i.text}</li>)}
      <li><strong>Open daily.</strong> 11 AM to 3 AM, made for night owls.</li>
    </ul>

    <h2>Who’s SnookerHut for?</h2>
    <ul className="plain">
      {AUDIENCE.map((a) => <li key={a.title}><span aria-hidden="true">{a.icon}</span> <strong>{a.title}.</strong> {a.text}</li>)}
      <li><span aria-hidden="true">✨</span> <strong>Anyone</strong> looking for fun things to do in Chennai.</li>
    </ul>

    <div className="cta-row">
      <Link to="/booking" className="sh-btn sh-btn-gold">Book a table</Link>
      <Link to="/" className="sh-btn sh-btn-ghost">Back to home</Link>
    </div>
  </article>
);

export default Aboutus;
