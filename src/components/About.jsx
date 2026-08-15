import "./About.css";

const highlights = [
  { icon: "👨🏫", label: "Experienced Trainers" },
  { icon: "🔬", label: "Practical Learning" },
  { icon: "🏗️", label: "Real Projects" },
  { icon: "🧭", label: "Career Guidance" },
  { icon: "🕐", label: "Flexible Batches" },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about__inner">
        {/* Visual */}
        <div className="about__visual">
          <div className="about__img-wrap">
            <div className="about__img-placeholder">
              <div className="about__img-content">
                <span className="about__img-icon">🎓</span>
                <p>Training in Progress</p>
                <span>Replace with actual classroom photo</span>
              </div>
            </div>
            <div className="about__img-badge about__img-badge--1">
              <span>🏆</span>
              <div>
                <strong>Award Winning</strong>
                <span>Best Institute 2024</span>
              </div>
            </div>
            <div className="about__img-badge about__img-badge--2">
              <span>⭐</span>
              <div>
                <strong>4.9 / 5 Rating</strong>
                <span>2500+ Reviews</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="about__content">
          <span className="section-badge">About Us</span>
          <h2 className="section-title" style={{ textAlign: "left", marginBottom: "20px" }}>
            Shaping Careers with <span>Practical Education</span>
          </h2>
          <div className="divider" style={{ margin: "0 0 24px" }} />

          <p className="about__text">
            We are a career-focused training institute dedicated to providing practical,
            industry-oriented education. Our programs combine expert mentorship, hands-on
            learning, real-world projects, and career guidance to ensure every student
            is job-ready upon completion.
          </p>
          <p className="about__text">
            Located in the heart of Pune, we have trained thousands of students and
            professionals across coding, communication, and career development programs.
            Our small batch sizes ensure every student receives personal attention and
            achieves their learning goals.
          </p>

          {/* Highlights */}
          <div className="about__highlights">
            {highlights.map((h) => (
              <div className="about__highlight" key={h.label}>
                <span className="about__highlight-icon">{h.icon}</span>
                <span className="about__highlight-label">{h.label}</span>
              </div>
            ))}
          </div>

          <div className="about__actions">
            <button
              className="btn btn-primary"
              onClick={() => document.querySelector("#courses")?.scrollIntoView({ behavior: "smooth" })}
            >
              View Our Courses
            </button>
            <button
              className="btn btn-outline"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
