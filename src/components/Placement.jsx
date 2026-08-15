import { PLACEMENT_STATS, COMPANIES, INSTITUTE } from "../config/institute";
import "./Placement.css";

export default function Placement() {
  return (
    <section className="placement" id="placements">
      <div className="container">
        <div className="section-header">
          <span className="section-badge" style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}>
            Career Outcomes
          </span>
          <h2 className="section-title" style={{ color: "#fff" }}>
            From Learning to <span style={{ color: "#f59e0b" }}>Career</span>
          </h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ color: "rgba(255,255,255,0.75)", marginTop: "16px" }}>
            Our students go on to work at top companies across India and abroad.
          </p>
        </div>

        {/* Stats */}
        <div className="placement__stats">
          {PLACEMENT_STATS.map((s) => (
            <div className="placement__stat" key={s.label}>
              <span className="placement__stat-value">{s.value}</span>
              <span className="placement__stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Companies */}
        <div className="placement__companies-wrap">
          <p className="placement__companies-label">Our students work at</p>
          <div className="placement__companies">
            {COMPANIES.map((c) => (
              <div className="placement__company" key={c}>{c}</div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="placement__cta">
          <p>Ready to start your career journey?</p>
          <a
            href={`https://wa.me/${INSTITUTE.whatsapp}?text=${encodeURIComponent("Hi! I want to know about placement support and career guidance.")}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-white"
          >
            Talk to Career Counsellor
          </a>
        </div>
      </div>
    </section>
  );
}


