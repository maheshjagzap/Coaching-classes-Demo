import { PROCESS } from "../config/institute";
import "./Process.css";

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">How It Works</span>
          <h2 className="section-title">Your Learning <span>Journey</span></h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ marginTop: "16px" }}>
            A simple, structured path from enrollment to career success.
          </p>
        </div>
        <div className="process__steps">
          {PROCESS.map((step, i) => (
            <div className="process__step" key={step.step}>
              <div className="process__step-inner">
                <div className="process__step-num">{step.step}</div>
                <div className="process__step-content">
                  <h3 className="process__step-title">{step.title}</h3>
                  <p className="process__step-desc">{step.desc}</p>
                </div>
              </div>
              {i < PROCESS.length - 1 && (
                <div className="process__connector">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
