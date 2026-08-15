import { FEATURES } from "../config/institute";
import "./Features.css";

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">What You Get</span>
          <h2 className="section-title">Everything You Need to <span>Succeed</span></h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ marginTop: "16px" }}>
            Every program includes these essential components to ensure you're
            fully prepared for your career.
          </p>
        </div>
        <div className="features__grid">
          {FEATURES.map((f) => (
            <div className="features__card card" key={f.title}>
              <div className="features__icon">{f.icon}</div>
              <h3 className="features__title">{f.title}</h3>
              <p className="features__desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
