"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm]           = useState({ name:"", company:"", country:"", email:"", message:"" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  return (
    <section id="contact" style={{ background: "var(--off-white)", padding: "100px 5%" }}>
      <style>{`
        .contact-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 5rem; max-width: 1200px; margin: 3rem auto 0; align-items: start;
        }
        .contact-left { border-right: 1px solid var(--border); padding-right: 4rem; }
        .contact-row  { margin-bottom: 1.6rem; }
        .contact-label {
          font-family: 'DM Sans', sans-serif; font-size: 0.6rem;
          letter-spacing: 0.25em; color: var(--gold); margin-bottom: 0.3rem; text-transform: uppercase;
        }
        .contact-value {
          font-family: 'DM Sans', sans-serif; font-size: 0.95rem;
          color: var(--charcoal); line-height: 1.65;
        }
        .form-input {
          width: 100%; background: var(--bg);
          border: 1px solid var(--border); color: var(--charcoal);
          font-family: 'DM Sans', sans-serif; font-size: 0.9rem;
          padding: 0.9rem 1.1rem; outline: none;
          transition: border-color 0.2s; margin-bottom: 1rem;
        }
        .form-input:focus { border-color: var(--gold); }
        .form-input::placeholder { color: rgba(28,28,30,0.3); }
        .form-textarea { resize: vertical; min-height: 120px; }
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr; }
          .contact-left { border-right: none; padding-right: 0; border-bottom: 1px solid var(--border); padding-bottom: 3rem; }
        }
      `}</style>

      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <h2 style={{
          fontFamily: "'Anton', sans-serif",
          fontSize:   "clamp(2rem, 4.5vw, 4.5rem)",
          color:      "var(--charcoal)",
          letterSpacing: "0.05em",
          textAlign:  "center",
        }}>
          GET IN TOUCH
        </h2>
      </div>

      <div className="contact-grid">
        <div className="contact-left">
          {[
            { label:"COMPANY",   value:"RODS EXPORTS" },
            { label:"ADDRESS",   value:"157B, 'Chimaera', 7th Cross Street,\nBalaji Nagar, Madampakkam,\nChennai – 600126, Tamil Nadu, INDIA" },
            { label:"PHONE",     value:"(+91) 9384643314 / (+91) 4447842760" },
            { label:"EMAIL",     value:"jrshekar4@gmail.com" },
            { label:"WEBSITE",   value:"www.rodsexports.com" },
            { label:"IEC / GST", value:"IEC: 0411042521\nGST: 33AUEPR2361K1ZJ" },
          ].map(r => (
            <div key={r.label} className="contact-row">
              <div className="contact-label">{r.label}</div>
              <div className="contact-value" style={{ whiteSpace:"pre-line" }}>{r.value}</div>
            </div>
          ))}
        </div>

        <div>
          {submitted ? (
            <div style={{ textAlign:"center", padding:"3rem 2rem", border:"1px solid var(--border)", background:"var(--bg)" }}>
              <div style={{ fontSize:"3rem", marginBottom:"1rem" }}>✅</div>
              <h3 style={{ fontFamily:"'Anton',sans-serif", fontSize:"1.5rem", color:"var(--crimson)", marginBottom:"0.75rem" }}>
                Thank you!
              </h3>
              <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.9rem", color:"var(--mid)" }}>
                We&apos;ll be in touch shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {[
                { name:"name",    placeholder:"Full Name *",     type:"text",  required:true  },
                { name:"company", placeholder:"Company Name",    type:"text",  required:false },
                { name:"country", placeholder:"Country *",       type:"text",  required:true  },
                { name:"email",   placeholder:"Email Address *", type:"email", required:true  },
              ].map(f => (
                <input
                  key={f.name} name={f.name} type={f.type}
                  placeholder={f.placeholder} required={f.required}
                  value={form[f.name as keyof typeof form]}
                  onChange={handleChange} className="form-input"
                />
              ))}
              <textarea
                name="message" placeholder="Your Message *" required
                value={form.message} onChange={handleChange}
                className="form-input form-textarea"
              />
              <button
                type="submit"
                style={{
                  width:"100%", background:"var(--crimson)", color:"#fff",
                  fontFamily:"'DM Sans',sans-serif", fontWeight:600,
                  fontSize:"0.72rem", letterSpacing:"0.2em", textTransform:"uppercase",
                  border:"none", padding:"1rem", cursor:"pointer", transition:"background 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "var(--crimson-h)")}
                onMouseLeave={e => (e.currentTarget.style.background = "var(--crimson)")}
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
