const industries = [
  { icon:"📦", title:"Packaging & Industrial Supplies",
    desc:"LDPE bags, vacuum pouches, cold room bags, garbage bags, spunlace fabric" },
  { icon:"🚜", title:"Agricultural Equipment",
    desc:"Two-wheel tractors, water pumps, tillers, grass cutters, paddy transplanters" },
  { icon:"👕", title:"Garments & Textiles",
    desc:"Uniforms, T-shirts, shirts, jeans, sarees, towels, inner garments, fabric rolls" },
  { icon:"🌿", title:"Spices & Dry Fruits",
    desc:"Cashew, almond, pistachio, star anise, cinnamon, cloves, nutmeg, pepper, cardamom" },
  { icon:"🌱", title:"Eco-Friendly Disposables",
    desc:"Areca and paper pulp cups, plates, bowls — fully biodegradable disposables" },
];

export default function Industries() {
  return (
    <section id="industries" style={{ background: "var(--bg)", padding: "100px 5%" }}>
      <style>{`
        .ind-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 1.5rem;
          max-width: 1200px;
          margin: 3rem auto 0;
        }
        .ind-tile {
          background: #fff;
          border: 1px solid var(--border);
          border-top: 3px solid var(--crimson);
          padding: 2.2rem 1.8rem;
          cursor: default;
          transition: transform 0.3s, box-shadow 0.3s, background 0.3s, border-top-color 0.3s;
        }
        .ind-tile:hover {
          background: var(--crimson);
          border-top-color: var(--crimson);
          transform: translateY(-5px);
          box-shadow: 0 16px 48px rgba(139,26,26,0.18);
        }
        .ind-tile:hover .ind-title { color: #fff; }
        .ind-tile:hover .ind-desc  { color: rgba(255,255,255,0.7); }
        @media (max-width: 900px) { .ind-grid { grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 540px) { .ind-grid { grid-template-columns: 1fr; } }
      `}</style>

      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <h2 style={{
          fontFamily:    "'Anton', sans-serif",
          fontSize:      "clamp(2rem, 4.5vw, 4.5rem)",
          color:         "var(--charcoal)",
          letterSpacing: "0.05em",
          textAlign:     "center",
        }}>
          INDUSTRIES WE CATER
        </h2>
        <p style={{
          fontFamily:    "'DM Sans', sans-serif",
          fontSize:      "0.68rem",
          letterSpacing: "0.2em",
          color:         "var(--mid)",
          textAlign:     "center",
          marginTop:     "0.7rem",
          textTransform: "uppercase",
        }}>
          Five categories. One trusted partner.
        </p>
      </div>

      <div className="ind-grid">
        {industries.map(ind => (
          <div key={ind.title} className="ind-tile">
            <div style={{ fontSize:"2rem", marginBottom:"1rem" }}>{ind.icon}</div>
            <h3 className="ind-title" style={{
              fontFamily:    "'Anton', sans-serif",
              fontSize:      "1.05rem",
              letterSpacing: "0.06em",
              color:         "var(--charcoal)",
              marginBottom:  "0.8rem",
              lineHeight:    1.3,
              transition:    "color 0.3s",
            }}>
              {ind.title}
            </h3>
            <p className="ind-desc" style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize:   "0.82rem",
              lineHeight: 1.7,
              color:      "var(--mid)",
              transition: "color 0.3s",
            }}>
              {ind.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
