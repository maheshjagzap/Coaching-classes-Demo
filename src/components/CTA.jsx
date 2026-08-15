import { INSTITUTE } from "../config/institute";
import "./CTA.css";

export default function CTA() {
  return (
    <section className="cta-section" id="cta">
      <div className="container cta__inner">
        <div className="cta__content">
          <span className="cta__eyebrow">Free Demo Available</span>
          <h2 className="cta__title">Not Sure Which Course<br />Is Right For You?</h2>
          <p className="cta__subtitle">
            Talk to our counsellor and attend a free demo session before you decide.
            No commitment required.
          </p>
          <div className="cta__actions">
            <a
              href={`https://wa.me/${INSTITUTE.whatsapp}?text=${encodeURIComponent("Hi! I'd like to book a free demo session.")}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-white"
            >
              📅 Book Free Demo
            </a>
            <a href={`tel:${INSTITUTE.phone}`} className="btn btn-outline-white">
              📞 Talk to Counsellor
            </a>
          </div>
        </div>
        <div className="cta__visual">
          <div className="cta__visual-card">
            <div className="cta__visual-icon">🎓</div>
            <h3>Free Demo Session</h3>
            <ul>
              <li>✅ Meet the trainer</li>
              <li>✅ See the curriculum</li>
              <li>✅ Ask your questions</li>
              <li>✅ No obligation to join</li>
            </ul>
            <a
              href={`https://wa.me/${INSTITUTE.whatsapp}?text=${encodeURIComponent("Hi! I'd like to book a free demo session.")}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              style={{ width: "100%", justifyContent: "center", marginTop: "8px" }}
            >
              Book Now — It's Free
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
