export default function About() {
  return (
    <section id="about" style={{ background: "#1a1a1a", padding: "100px 5%" }}>
      <style>{`
        .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; }
        .card-grid  { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-top: 4rem; }
        .about-card {
          border: 1px solid rgba(201,168,76,0.2);
          padding: 2rem;
          border-radius: 4px;
          cursor: default;
          transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
        }
        .about-card:hover {
          transform: translateY(-6px);
          border-color: rgba(201,168,76,0.6);
          box-shadow: 0 12px 40px rgba(201,168,76,0.08);
        }
        .stat-item { margin-bottom: 2rem; }
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr; }
          .card-grid  { grid-template-columns: 1fr; }
        }
      `}</style>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <h2 style={{
          fontFamily: "'Anton', sans-serif",
          fontSize:   "clamp(2.5rem, 5vw, 5rem)",
          color:      "#C9A84C",
          letterSpacing: "0.05em",
          marginBottom: "3rem",
        }}>
          WHO WE ARE
        </h2>

        <div className="about-grid">
          {/* Left — description */}
          <div>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize:   "1.05rem",
              lineHeight: 1.85,
              color:      "rgba(245,245,240,0.82)",
            }}>
              RODS EXPORTS is a professionally managed merchandise exports company
              involved in procuring and supplying diverse products to clients throughout
              the world. Founded by <strong style={{ color: "#F5F5F0" }}>Mr. J. Rajasekaran</strong>,
              with expertise in export management, business accounting and marketing,
              the company has reached towering heights since its inception in 2012.
              Our commitment is to ensure quality and timely delivery that meets the
              utmost satisfaction of every client.
            </p>
          </div>

          {/* Right — stat block */}
          <div>
            {[
              { label: "ESTABLISHED",   value: "2012" },
              { label: "IEC",           value: "0411042521" },
              { label: "GLOBAL REACH",  value: "6+ Countries" },
            ].map(s => (
              <div key={s.label} className="stat-item">
                <div style={{
                  fontFamily:    "'Inter', sans-serif",
                  fontSize:      "0.65rem",
                  letterSpacing: "0.25em",
                  color:         "#C9A84C",
                  marginBottom:  "0.4rem",
                }}>
                  {s.label}
                </div>
                <div style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize:   "clamp(1.6rem, 3vw, 2.6rem)",
                  color:      "#F5F5F0",
                  letterSpacing: "0.05em",
                }}>
                  {s.value}
                </div>
                <div style={{ height: 1, background: "rgba(201,168,76,0.2)", marginTop: "1rem" }} />
              </div>
            ))}
          </div>
        </div>

        {/* Icon cards */}
        <div className="card-grid">
          {[
            { icon: "✦", title: "Quality Assurance",
              text: "Every product is sourced, verified and packed to international quality standards before shipment." },
            { icon: "⧖", title: "Timely Delivery",
              text: "We understand the cost of delays. Our logistics network guarantees on-schedule global deliveries." },
            { icon: "◉", title: "Global Network",
              text: "Active trade relationships across 6+ countries spanning Asia, Africa, Middle East and beyond." },
          ].map(c => (
            <div key={c.title} className="about-card">
              <div style={{
                fontFamily: "sans-serif",
                fontSize:   "1.8rem",
                color:      "#C9A84C",
                marginBottom: "1rem",
              }}>
                {c.icon}
              </div>
              <h3 style={{
                fontFamily:    "'Anton', sans-serif",
                fontSize:      "1.1rem",
                letterSpacing: "0.08em",
                color:         "#F5F5F0",
                marginBottom:  "0.75rem",
              }}>
                {c.title}
              </h3>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize:   "0.88rem",
                lineHeight: 1.7,
                color:      "rgba(245,245,240,0.6)",
              }}>
                {c.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
