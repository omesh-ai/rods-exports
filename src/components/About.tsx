export default function About() {
  return (
    <section id="about" style={{ background: "var(--bg)", padding: "100px 5%" }}>
      <style>{`
        .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; }
        .card-grid  { display: grid; grid-template-columns: repeat(3,1fr); gap: 1.5rem; margin-top: 4rem; }
        .about-card {
          border: 1px solid var(--border);
          border-top: 3px solid var(--gold);
          padding: 2rem;
          background: #fff;
          cursor: default;
          transition: transform 0.3s, box-shadow 0.3s, border-top-color 0.3s;
        }
        .about-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 48px rgba(28,28,30,0.08);
          border-top-color: var(--crimson);
        }
        .stat-item { margin-bottom: 2rem; }
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr; }
          .card-grid  { grid-template-columns: 1fr; }
        }
      `}</style>

      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <h2 style={{
          fontFamily:    "'Anton', sans-serif",
          fontSize:      "clamp(2.5rem, 5vw, 5rem)",
          color:         "var(--charcoal)",
          letterSpacing: "0.05em",
          marginBottom:  "3rem",
        }}>
          WHO WE ARE
        </h2>

        <div className="about-grid">
          <div>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize:   "1.05rem",
              lineHeight: 1.85,
              color:      "var(--mid)",
            }}>
              RODS EXPORTS is a professionally managed merchandise exports company
              involved in procuring and supplying diverse products to clients throughout
              the world. Founded by <strong style={{ color:"var(--charcoal)" }}>Mr. J. Rajasekaran</strong>,
              with expertise in export management, business accounting and marketing,
              the company has reached towering heights since its inception in 2012.
              Our commitment is to ensure quality and timely delivery that meets the
              utmost satisfaction of every client.
            </p>
          </div>

          <div>
            {[
              { label:"ESTABLISHED",  value:"2012"        },
              { label:"IEC",          value:"0411042521"  },
              { label:"GLOBAL REACH", value:"6+ Countries"},
            ].map(s => (
              <div key={s.label} className="stat-item">
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.62rem", letterSpacing:"0.25em", color:"var(--gold)", marginBottom:"0.4rem", textTransform:"uppercase" }}>
                  {s.label}
                </div>
                <div style={{ fontFamily:"'Anton',sans-serif", fontSize:"clamp(1.6rem,3vw,2.6rem)", color:"var(--charcoal)", letterSpacing:"0.05em" }}>
                  {s.value}
                </div>
                <div style={{ height:1, background:"var(--border)", marginTop:"1rem" }} />
              </div>
            ))}
          </div>
        </div>

        <div className="card-grid">
          {[
            { icon:"✦", title:"Quality Assurance",
              text:"Every product is sourced, verified and packed to international quality standards before shipment." },
            { icon:"⧖", title:"Timely Delivery",
              text:"We understand the cost of delays. Our logistics network guarantees on-schedule global deliveries." },
            { icon:"◉", title:"Global Network",
              text:"Active trade relationships across 6+ countries spanning Asia, Africa, Middle East and beyond." },
          ].map(c => (
            <div key={c.title} className="about-card">
              <div style={{ fontSize:"1.6rem", color:"var(--gold)", marginBottom:"1rem" }}>{c.icon}</div>
              <h3 style={{ fontFamily:"'Anton',sans-serif", fontSize:"1.05rem", letterSpacing:"0.08em", color:"var(--charcoal)", marginBottom:"0.7rem" }}>
                {c.title}
              </h3>
              <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.86rem", lineHeight:1.7, color:"var(--mid)" }}>
                {c.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
