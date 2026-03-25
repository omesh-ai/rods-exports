"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm]       = useState({ name: "", company: "", country: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" style={{ background: "#111111", padding: "100px 5%" }}>
      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          max-width: 1200px;
          margin: 3rem auto 0;
          align-items: start;
        }
        .contact-left { border-right: 1px solid rgba(201,168,76,0.2); padding-right: 4rem; }
        .contact-row  { margin-bottom: 1.6rem; }
        .contact-label {
          font-family: 'Inter', sans-serif;
          font-size: 0.65rem;
          letter-spacing: 0.22em;
          color: #C9A84C;
          margin-bottom: 0.3rem;
        }
        .contact-value {
          font-family: 'Inter', sans-serif;
          font-size: 0.95rem;
          color: rgba(245,245,240,0.85);
          line-height: 1.6;
        }
        .form-input {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(245,245,240,0.1);
          color: #F5F5F0;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          padding: 0.9rem 1.1rem;
          border-radius: 2px;
          outline: none;
          transition: border-color 0.2s;
          margin-bottom: 1rem;
        }
        .form-input:focus { border-color: rgba(201,168,76,0.5); }
        .form-input::placeholder { color: rgba(245,245,240,0.25); }
        .form-textarea { resize: vertical; min-height: 120px; }
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr; }
          .contact-left { border-right: none; padding-right: 0; border-bottom: 1px solid rgba(201,168,76,0.2); padding-bottom: 3rem; }
        }
      `}</style>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <h2 style={{
          fontFamily:  "'Anton', sans-serif",
          fontSize:    "clamp(2rem, 4.5vw, 4.5rem)",
          color:       "#C9A84C",
          letterSpacing: "0.05em",
          textAlign:   "center",
        }}>
          GET IN TOUCH
        </h2>
      </div>

      <div className="contact-grid">
        {/* Left — contact details */}
        <div className="contact-left">
          {[
            { label: "COMPANY",  value: "RODS EXPORTS" },
            { label: "ADDRESS",  value: "157B, 'Chimaera', 7th Cross Street,\nBalaji Nagar, Madampakkam,\nChennai – 600126, Tamil Nadu, INDIA" },
            { label: "PHONE",    value: "(+91) 9384643314 / (+91) 4447842760" },
            { label: "EMAIL",    value: "jrshekar4@gmail.com" },
            { label: "WEBSITE",  value: "www.rodsexports.com" },
            { label: "IEC / GST", value: "IEC: 0411042521\nGST: 33AUEPR2361K1ZJ" },
          ].map(r => (
            <div key={r.label} className="contact-row">
              <div className="contact-label">{r.label}</div>
              <div className="contact-value" style={{ whiteSpace: "pre-line" }}>{r.value}</div>
            </div>
          ))}
        </div>

        {/* Right — inquiry form */}
        <div>
          {submitted ? (
            <div style={{
              textAlign: "center",
              padding:   "3rem 2rem",
              border:    "1px solid rgba(201,168,76,0.3)",
              borderRadius: 4,
            }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
              <h3 style={{
                fontFamily: "'Anton', sans-serif",
                fontSize:   "1.5rem",
                color:      "#C9A84C",
                marginBottom: "0.75rem",
              }}>
                Thank you!
              </h3>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize:   "0.92rem",
                color:      "rgba(245,245,240,0.6)",
              }}>
                We&apos;ll be in touch shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {[
                { name: "name",    placeholder: "Full Name *",     type: "text",  required: true },
                { name: "company", placeholder: "Company Name",    type: "text",  required: false },
                { name: "country", placeholder: "Country *",       type: "text",  required: true },
                { name: "email",   placeholder: "Email Address *", type: "email", required: true },
              ].map(f => (
                <input
                  key={f.name}
                  name={f.name}
                  type={f.type}
                  placeholder={f.placeholder}
                  required={f.required}
                  value={form[f.name as keyof typeof form]}
                  onChange={handleChange}
                  className="form-input"
                />
              ))}
              <textarea
                name="message"
                placeholder="Your Message *"
                required
                value={form.message}
                onChange={handleChange}
                className="form-input form-textarea"
              />
              <button
                type="submit"
                style={{
                  width:         "100%",
                  background:    "#8B0000",
                  color:         "#C9A84C",
                  fontFamily:    "'Anton', sans-serif",
                  fontSize:      "1rem",
                  letterSpacing: "0.15em",
                  border:        "none",
                  padding:       "1rem",
                  cursor:        "pointer",
                  borderRadius:  "2px",
                  transition:    "background 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "#6B0000")}
                onMouseLeave={e => (e.currentTarget.style.background = "#8B0000")}
              >
                SEND INQUIRY →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
