import { useState } from "react";
import { COURSES, INSTITUTE } from "../config/institute";
import "./Courses.css";

const levelColors = {
  "Beginner": "#059669",
  "Intermediate": "#d97706",
  "Advanced": "#dc2626",
  "Beginner to Advanced": "#7c3aed",
  "Beginner to Intermediate": "#2563eb",
  "All Levels": "#0891b2",
};

export default function Courses() {
  const [activeTab, setActiveTab] = useState(0);
  const active = COURSES[activeTab];

  return (
    <section className="section section-alt" id="courses">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Our Programs</span>
          <h2 className="section-title">Courses Designed for <span>Real Careers</span></h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ marginTop: "16px" }}>
            Choose from our industry-aligned programs and start building the skills
            that employers are looking for.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="courses__tabs">
          {COURSES.map((cat, i) => (
            <button
              key={cat.category}
              className={`courses__tab ${activeTab === i ? "courses__tab--active" : ""}`}
              onClick={() => setActiveTab(i)}
              style={activeTab === i ? { "--tab-color": cat.color } : {}}
            >
              <span>{cat.icon}</span>
              {cat.category}
            </button>
          ))}
        </div>

        {/* Course Cards */}
        <div className="courses__grid">
          {active.items.map((course) => (
            <div className="courses__card card" key={course.name}>
              <div className="courses__card-header" style={{ "--card-color": active.color }}>
                <span className="courses__card-icon">{active.icon}</span>
                <span
                  className="courses__card-level"
                  style={{ background: levelColors[course.level] + "18", color: levelColors[course.level] }}
                >
                  {course.level}
                </span>
              </div>
              <div className="courses__card-body">
                <h3 className="courses__card-title">{course.name}</h3>
                <p className="courses__card-desc">{course.desc}</p>
                <div className="courses__card-meta">
                  <span className="courses__card-duration">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                    {course.duration}
                  </span>
                </div>
              </div>
              <div className="courses__card-footer">
                <button
                  className="btn btn-outline courses__card-btn"
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Enquire Now
                </button>
                <a
                  href={`https://wa.me/${INSTITUTE.whatsapp}?text=${encodeURIComponent(`Hi! I'm interested in the ${course.name} course. Please share details.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary courses__card-btn"
                >
                  Get Details
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="courses__cta">
          <p>Not sure which course is right for you?</p>
          <a
            href={`https://wa.me/${INSTITUTE.whatsapp}?text=${encodeURIComponent("Hi! I need help choosing the right course. Can you guide me?")}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Talk to a Counsellor
          </a>
        </div>
      </div>
    </section>
  );
}
