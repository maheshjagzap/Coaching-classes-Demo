import { INSTITUTE, STATS } from "../config/institute";
import "./Hero.css";

export default function Hero() {
  const handleScroll = (href) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="hero" id="home">
      {/* Background blobs */}
      <div className="hero__blob hero__blob--1" />
      <div className="hero__blob hero__blob--2" />

      <div className="container hero__inner">
        {/* Left Content */}
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Pune's Premier Training Institute
          </div>

          <h1 className="hero__title">
            Learn Today.<br />
            <span>Build Your Career</span><br />
            Tomorrow.
          </h1>

          <p className="hero__subtitle">
            Industry-focused training programs designed to help students and
            professionals build practical skills, improve confidence, and
            achieve their career goals.
          </p>

          <div className="hero__actions">
            <button className="btn btn-primary hero__btn" onClick={() => handleScroll("#courses")}>
              Explore Courses
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <a
              href={`https://wa.me/${INSTITUTE.whatsapp}?text=${encodeURIComponent(INSTITUTE.whatsappMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              Book Free Demo
            </a>
          </div>

          {/* Stats */}
          <div className="hero__stats">
            {STATS.map((s) => (
              <div className="hero__stat" key={s.label}>
                <span className="hero__stat-value">{s.value}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Visual */}
        <div className="hero__visual">
          <div className="hero__visual-card hero__visual-card--main">
            <div className="hero__visual-grid">
              {[
                { icon: "💻", label: "Full Stack Dev" },
                { icon: "🐍", label: "Python" },
                { icon: "☕", label: "Java" },
                { icon: "🌐", label: "Web Dev" },
                { icon: "🗣️", label: "Spoken English" },
                { icon: "🚀", label: "Career Training" },
                { icon: "📊", label: "Data Analytics" },
                { icon: "🏆", label: "Certification" },
                { icon: "💼", label: "Placement" },
              ].map((item) => (
                <div className="hero__visual-item" key={item.label}>
                  <span className="hero__visual-icon">{item.icon}</span>
                  <span className="hero__visual-text">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Floating badges */}
          <div className="hero__float hero__float--1">
            <span>🎓</span>
            <div>
              <strong>Expert Trainers</strong>
              <span>Industry Professionals</span>
            </div>
          </div>
          <div className="hero__float hero__float--2">
            <span>✅</span>
            <div>
              <strong>Career-Focused</strong>
              <span>Job-Ready Programs</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" onClick={() => handleScroll("#about")}>
        <div className="hero__scroll-dot" />
      </div>
    </section>
  );
}
