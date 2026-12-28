import { SOCIETY, SPONSORS } from "@/lib/data";
import "@/styles/sponsors.css";

const SLOTS = 3;
const SUBJECT = encodeURIComponent("Advertise on iTowers Exente Portal");
const BODY = encodeURIComponent(
  "Hi, I'd like to know more about advertising on the iTowers Exente community portal.",
);
const MAILTO = `mailto:${SOCIETY.email}?subject=${SUBJECT}`;

export const Sponsors = () => (
  <section id="sponsors-section">
    <div className="sp-inner">
      <div className="sp-header">
        <div>
          <p className="sp-eyebrow">SPONSORSHIPS</p>
          <h2 className="sp-heading">Put Your Brand in Front of Hundreds of Daily Visitors</h2>
        </div>
        <a className="sp-advertise" href={`${MAILTO}&body=${BODY}`}>Advertise here →</a>
      </div>
      <div className="sp-grid">
        {SPONSORS.map((s) => (
          <a key={s.name} className="sp-card" href={s.url} target="_blank" rel="noopener">
            <div className="sp-card-img">
              {s.img ? <img src={s.img} alt={s.name} /> : <div className="sp-placeholder">LOGO</div>}
              <span className="sp-badge">Sponsored</span>
            </div>
            <div className="sp-card-body">
              <div className="sp-card-name">{s.name}</div>
              <div className="sp-card-tagline">{s.tagline}</div>
              <div className="sp-card-cta">{s.cta || "View Offer"} →</div>
            </div>
          </a>
        ))}
        {Array.from({ length: Math.max(0, SLOTS - SPONSORS.length) }, (_, i) => (
          <div key={i} className="sp-empty">
            <div className="sp-empty-icon">📣</div>
            <strong>Your brand here</strong>
            <span>
              Reach 438+ Exente families with
              <br />
              an exclusive residents-only offer.
            </span>
          </div>
        ))}
      </div>
      <p className="sp-footer">
        Interested in reaching Exente residents? <a href={MAILTO}>Email us</a> to get featured.
      </p>
    </div>
  </section>
);
