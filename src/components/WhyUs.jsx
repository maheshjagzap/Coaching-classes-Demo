import { WHY_US } from "../config/institute";
import "./WhyUs.css";

export default function WhyUs() {
  return (
    <section className="section section-alt" id="why-us">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Why Choose Us</span>
          <h2 className="section-title">Why Students <span>Choose Us</span></h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ marginTop: "16px" }}>
            We go beyond teaching — we build careers. Here's what makes us different.
          </p>
        </div>
        <div className="whyus__grid">
          {WHY_US.map((item, i) => (
            <div className="whyus__card card" key={item.title}>
              <div className="whyus__number">0{i + 1}</div>
              <div className="whyus__icon">{item.icon}</div>
              <h3 className="whyus__title">{item.title}</h3>
              <p className="whyus__desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
