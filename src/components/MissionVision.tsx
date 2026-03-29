export default function MissionVision() {
  const cards = [
    {
      title: "MISSION",
      text: "To deliver premium quality Indian merchandise to global markets, building lasting partnerships founded on trust, reliability and mutual growth. We strive to represent the finest of India's manufacturing and agricultural heritage on the world stage, while ensuring every shipment reflects our unwavering commitment to excellence.",
    },
    {
      title: "VISION",
      text: "To be recognized as India's most trusted and respected export partner — a company synonymous with integrity, innovation and impact. We envision expanding our presence to 20+ countries, introducing new product categories and setting the benchmark for ethical, sustainable global trade from the Indian subcontinent.",
    },
    {
      title: "OBJECTIVES",
      text: "• Maintain the highest standards of product quality across all categories.\n• Ensure timely, reliable delivery to every client, every time.\n• Continuously expand into new international markets.\n• Forge long-term, mutually beneficial relationships with buyers and suppliers worldwide.\n• Promote and represent Indian products with pride on the global stage.",
    },
  ];

  return (
    <section style={{ background: "var(--off-white)", padding: "100px 5%" }}>
      <style>{`
        .mv-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 2rem;
          max-width: 1200px;
          margin: 3rem auto 0;
        }
        .mv-card {
          border-left: 3px solid var(--gold);
          padding: 2.5rem 2rem;
          background: var(--bg);
          transition: box-shadow 0.3s;
          cursor: default;
        }
        .mv-card:hover { box-shadow: 0 12px 40px rgba(28,28,30,0.07); }
        @media (max-width: 768px) { .mv-grid { grid-template-columns: 1fr; } }
      `}</style>

      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <h2 style={{
          fontFamily:    "'Anton', sans-serif",
          fontSize:      "clamp(2rem, 4vw, 4rem)",
          color:         "var(--charcoal)",
          letterSpacing: "0.05em",
          textAlign:     "center",
          marginBottom:  "0.5rem",
        }}>
          WHAT DRIVES US
        </h2>
        <p style={{
          fontFamily:    "'DM Sans', sans-serif",
          fontSize:      "0.75rem",
          letterSpacing: "0.2em",
          color:         "var(--mid)",
          textAlign:     "center",
          textTransform: "uppercase",
        }}>
          Mission · Vision · Objectives
        </p>
      </div>

      <div className="mv-grid">
        {cards.map(c => (
          <div key={c.title} className="mv-card">
            <h3 style={{
              fontFamily:    "'Anton', sans-serif",
              fontSize:      "1.7rem",
              color:         "var(--crimson)",
              letterSpacing: "0.08em",
              marginBottom:  "1.2rem",
            }}>
              {c.title}
            </h3>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize:   "0.9rem",
              lineHeight: 1.85,
              color:      "var(--mid)",
              whiteSpace: "pre-line",
            }}>
              {c.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
