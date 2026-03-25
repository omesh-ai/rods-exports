const industries = [
  {
    icon: "📦",
    title: "Packaging & Industrial Supplies",
    desc: "LDPE bags, vacuum pouches, cold room bags, garbage bags, spunlace fabric",
  },
  {
    icon: "🚜",
    title: "Agricultural Equipment",
    desc: "Two-wheel tractors, water pumps, tillers, grass cutters, paddy transplanters",
  },
  {
    icon: "👕",
    title: "Garments & Textiles",
    desc: "Uniforms, T-shirts, shirts, jeans, sarees, towels, inner garments, fabric rolls",
  },
  {
    icon: "🌿",
    title: "Spices & Dry Fruits",
    desc: "Cashew, almond, pistachio, star anise, cinnamon, cloves, nutmeg, pepper, cardamom",
  },
  {
    icon: "🌱",
    title: "Eco-Friendly Disposables",
    desc: "Areca and paper pulp cups, plates, bowls — fully biodegradable disposables",
  },
];

export default function Industries() {
  return (
    <section id="industries" style={{ background: "#2C2C2C", padding: "100px 5%" }}>
      <style>{`
        .ind-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          max-width: 1200px;
          margin: 3rem auto 0;
        }
        .ind-tile {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(245,245,240,0.08);
          border-top: 3px solid #8B0000;
          padding: 2.2rem 1.8rem;
          cursor: default;
          transition: background 0.3s, border-color 0.3s, transform 0.3s;
        }
        .ind-tile:hover {
          background: #C9A84C;
          border-color: #C9A84C;
          transform: translateY(-4px);
        }
        .ind-tile:hover .ind-title { color: #1a1a1a; }
        .ind-tile:hover .ind-desc  { color: rgba(0,0,0,0.7); }
        .ind-tile:hover .ind-icon  { filter: grayscale(1) brightness(0.2); }
        @media (max-width: 900px) { .ind-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 540px) { .ind-grid { grid-template-columns: 1fr; } }
      `}</style>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <h2 style={{
          fontFamily:  "'Anton', sans-serif",
          fontSize:    "clamp(2rem, 4.5vw, 4.5rem)",
          color:       "#C9A84C",
          letterSpacing: "0.05em",
          textAlign:   "center",
        }}>
          INDUSTRIES WE CATER
        </h2>
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize:   "0.9rem",
          color:      "rgba(245,245,240,0.45)",
          textAlign:  "center",
          marginTop:  "0.8rem",
          letterSpacing: "0.1em",
        }}>
          FIVE CATEGORIES. ONE TRUSTED PARTNER.
        </p>
      </div>

      <div className="ind-grid">
        {industries.map(ind => (
          <div key={ind.title} className="ind-tile">
            <div className="ind-icon" style={{ fontSize: "2rem", marginBottom: "1rem" }}>{ind.icon}</div>
            <h3 className="ind-title" style={{
              fontFamily:    "'Anton', sans-serif",
              fontSize:      "1.1rem",
              letterSpacing: "0.06em",
              color:         "#F5F5F0",
              marginBottom:  "0.8rem",
              lineHeight:    1.3,
              transition:    "color 0.3s",
            }}>
              {ind.title}
            </h3>
            <p className="ind-desc" style={{
              fontFamily: "'Inter', sans-serif",
              fontSize:   "0.82rem",
              lineHeight: 1.7,
              color:      "rgba(245,245,240,0.5)",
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
