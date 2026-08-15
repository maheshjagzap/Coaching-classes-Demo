import { useState } from "react";
import { INSTITUTE, COURSES } from "../config/institute";
import "./Contact.css";

const allCourses = COURSES.flatMap((cat) => cat.items.map((c) => c.name));

export default function Contact() {
  const [form, setForm] = useState({
    name: "", mobile: "", email: "", course: "", batch: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hi! I'd like to enquire about ${INSTITUTE.name}.%0AName: ${form.name}%0AMobile: ${form.mobile}%0ACourse: ${form.course}%0ABatch: ${form.batch}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/${INSTITUTE.whatsapp}?text=${msg}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="section section-alt" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Get In Touch</span>
          <h2 className="section-title">Contact & <span>Enquiry</span></h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ marginTop: "16px" }}>
            Have questions? We're here to help. Reach out and we'll get back to you promptly.
          </p>
        </div>

        <div className="contact__grid">
          {/* Left — Info */}
          <div className="contact__info">
            <h3 className="contact__info-title">Visit or Contact Us</h3>

            <div className="contact__info-items">
              <div className="contact__info-item">
                <span className="contact__info-icon">📍</span>
                <div>
                  <strong>Address</strong>
                  <p>{INSTITUTE.address}</p>
                </div>
              </div>
              <div className="contact__info-item">
                <span className="contact__info-icon">📞</span>
                <div>
                  <strong>Phone</strong>
                  <a href={`tel:${INSTITUTE.phone}`}>{INSTITUTE.phone}</a>
                </div>
              </div>
              <div className="contact__info-item">
                <span className="contact__info-icon">💬</span>
                <div>
                  <strong>WhatsApp</strong>
                  <a
                    href={`https://wa.me/${INSTITUTE.whatsapp}?text=${encodeURIComponent(INSTITUTE.whatsappMessage)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {INSTITUTE.phone}
                  </a>
                </div>
              </div>
              <div className="contact__info-item">
                <span className="contact__info-icon">✉️</span>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${INSTITUTE.email}`}>{INSTITUTE.email}</a>
                </div>
              </div>
              <div className="contact__info-item">
                <span className="contact__info-icon">🕐</span>
                <div>
                  <strong>Working Hours</strong>
                  <p>{INSTITUTE.hours}</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${INSTITUTE.whatsapp}?text=${encodeURIComponent(INSTITUTE.whatsappMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp contact__wa-btn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us Now
            </a>

            {/* Map */}
            <div className="contact__map">
              <iframe
                src={INSTITUTE.mapUrl}
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: "12px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Institute Location"
              />
            </div>
          </div>

          {/* Right — Form */}
          <div className="contact__form-wrap card">
            <h3 className="contact__form-title">Send an Enquiry</h3>
            <p className="contact__form-subtitle">Fill in the form and we'll contact you within 24 hours.</p>

            {submitted && (
              <div className="contact__success">
                ✅ Enquiry sent! We'll contact you shortly.
              </div>
            )}

            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__form-row">
                <div className="contact__field">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contact__field">
                  <label>Mobile Number *</label>
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="+91 XXXXX XXXXX"
                    value={form.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="contact__field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
              <div className="contact__form-row">
                <div className="contact__field">
                  <label>Select Course *</label>
                  <select name="course" value={form.course} onChange={handleChange} required>
                    <option value="">Choose a course</option>
                    {allCourses.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="contact__field">
                  <label>Preferred Batch</label>
                  <select name="batch" value={form.batch} onChange={handleChange}>
                    <option value="">Select batch time</option>
                    <option>Morning (7 AM – 10 AM)</option>
                    <option>Afternoon (12 PM – 3 PM)</option>
                    <option>Evening (5 PM – 8 PM)</option>
                    <option>Weekend Batch</option>
                  </select>
                </div>
              </div>
              <div className="contact__field">
                <label>Message</label>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Any specific questions or requirements..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="btn btn-primary contact__submit">
                Submit Enquiry
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
