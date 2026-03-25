"use client";

import { useEffect, useRef, useState } from "react";

export default function Navigation() {
  const [visible, setVisible]   = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const threshold = window.innerHeight * 3;
    const onScroll  = () => setVisible(window.scrollY > threshold - 200);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const links = [
    { label: "WHO WE ARE", id: "about" },
    { label: "INDUSTRIES", id: "industries" },
    { label: "CONTACT",    id: "contact" },
  ];

  if (!visible) return null;

  return (
    <nav style={{
      position:   "fixed", top: 0, left: 0, right: 0,
      zIndex:     1000,
      background: "#1a1a1a",
      borderBottom: "1px solid rgba(201,168,76,0.15)",
      padding:    "0 2rem",
      height:     "64px",
      display:    "flex", alignItems: "center", justifyContent: "space-between",
      animation:  "fadeDown 0.4s ease",
    }}>
      <style>{`
        @keyframes fadeDown {
          from { transform: translateY(-64px); opacity: 0; }
          to   { transform: translateY(0);     opacity: 1; }
        }
        .nav-link {
          font-family: 'Inter', sans-serif;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: rgba(245,245,240,0.7);
          cursor: pointer;
          transition: color 0.2s;
          background: none;
          border: none;
          padding: 0;
        }
        .nav-link:hover { color: #C9A84C; }
        @media (max-width: 640px) { .nav-desktop { display: none !important; } .nav-hamburger { display: flex !important; } }
        @media (min-width: 641px) { .nav-hamburger { display: none !important; } }
      `}</style>

      {/* Logo */}
      <div style={{
        fontFamily:    "'Anton', sans-serif",
        fontSize:      "1.4rem",
        color:         "#C9A84C",
        letterSpacing: "0.15em",
        cursor:        "pointer",
      }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        RE
      </div>

      {/* Desktop links */}
      <div className="nav-desktop" style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
        {links.map(l => (
          <button key={l.id} className="nav-link" onClick={() => scrollTo(l.id)}>{l.label}</button>
        ))}
      </div>

      {/* Hamburger */}
      <button
        className="nav-hamburger"
        onClick={() => setMenuOpen(v => !v)}
        style={{ background: "none", border: "none", cursor: "pointer", display: "none", flexDirection: "column", gap: 5, padding: 4 }}
        aria-label="Menu"
      >
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: "block", width: 24, height: 2,
            background: menuOpen ? "#C9A84C" : "#F5F5F0",
            transition: "background 0.2s",
          }}/>
        ))}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: "absolute", top: "64px", left: 0, right: 0,
          background: "#1a1a1a",
          borderTop: "1px solid rgba(201,168,76,0.15)",
          padding: "1rem 2rem",
          display: "flex", flexDirection: "column", gap: "1.2rem",
        }}>
          {links.map(l => (
            <button key={l.id} className="nav-link" style={{ textAlign: "left" }} onClick={() => scrollTo(l.id)}>
              {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
