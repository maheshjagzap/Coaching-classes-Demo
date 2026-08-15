import { TRAINERS } from "../config/institute";
import "./Trainers.css";

export default function Trainers() {
  return (
    <section className="section" id="trainers">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Our Team</span>
          <h2 className="section-title">Meet Our <span>Expert Trainers</span></h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ marginTop: "16px" }}>
            Learn from industry professionals who bring real-world experience into every session.
          </p>
        </div>
        <div className="trainers__grid">
          {TRAINERS.map((t) => (
            <div className="trainers__card card" key={t.name}>
              <div className="trainers__avatar-wrap">
                <div
                  className="trainers__avatar"
                  style={{ background: `linear-gradient(135deg, ${t.color}22, ${t.color}44)`, color: t.color }}
                >
                  {t.avatar}
                </div>
                <div className="trainers__exp-badge">{t.experience}</div>
              </div>
              <div className="trainers__info">
                <h3 className="trainers__name">{t.name}</h3>
                <span className="trainers__designation">{t.designation}</span>
                <div className="trainers__specialization">
                  {t.specialization.split(" | ").map((s) => (
                    <span key={s} className="trainers__tag">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
