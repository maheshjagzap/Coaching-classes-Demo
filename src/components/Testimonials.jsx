import { TESTIMONIALS } from "../config/institute";
import "./Testimonials.css";

export default function Testimonials() {
  return (
    <section className="section section-alt" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Student Reviews</span>
          <h2 className="section-title">What Our <span>Students Say</span></h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ marginTop: "16px" }}>
            Real stories from real students who transformed their careers with us.
          </p>
        </div>
        <div className="testimonials__grid">
          {TESTIMONIALS.map((t) => (
            <div className="testimonials__card card" key={t.name}>
              <div className="testimonials__stars">
                {"★".repeat(t.rating)}
                <span className="testimonials__rating">{t.rating}.0</span>
              </div>
              <p className="testimonials__text">"{t.text}"</p>
              <div className="testimonials__author">
                <div
                  className="testimonials__avatar"
                  style={{ background: t.color + "18", color: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <strong className="testimonials__name">{t.name}</strong>
                  <span className="testimonials__course">{t.course}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
