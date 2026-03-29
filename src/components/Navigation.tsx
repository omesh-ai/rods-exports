"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const links = [
    { label: "WHO WE ARE", id: "about"      },
    { label: "INDUSTRIES", id: "industries" },
    { label: "CONTACT",    id: "contact"    },
  ];

  return (
    <>
      <style>{`
        .nav-link {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.63rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          color: var(--mid);
          cursor: pointer;
          transition: color 0.2s;
          background: none; border: none; padding: 0;
          text-transform: uppercase;
        }
        .nav-link:hover { color: var(--crimson); }
        .nav-quote {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.6rem; font-weight: 600;
          letter-spacing: 0.18em; text-transform: uppercase;
          background: var(--crimson); color: #fff;
          border: none; padding: 0.5rem 1.2rem;
          cursor: pointer; transition: background 0.2s;
        }
        .nav-quote:hover { background: var(--crimson-h); }
        @media (max-width: 640px) {
          .nav-desktop  { display: none !important; }
          .nav-hamburger{ display: flex !important; }
        }
        @media (min-width: 641px) {
          .nav-hamburger{ display: none !important; }
        }
      `}</style>

      <nav
        style={{
          position:     "fixed",
          top:0, left:0, right:0,
          zIndex:       1000,
          height:       "64px",
          display:      "flex",
          alignItems:   "center",
          justifyContent:"space-between",
          padding:      "0 5%",
          background:   scrolled ? "rgba(250,250,248,0.94)" : "transparent",
          borderBottom: scrolled ? "1px solid var(--border)" : "none",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          transition:   "background 0.3s, border-color 0.3s",
        }}
      >
        {/* Logo + wordmark */}
        <button
          onClick={() => window.scrollTo({ top:0, behavior:"smooth" })}
          style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.7rem", padding:0 }}
        >
          <Image
            src="/logo_4k.jpg"
            alt="Rods Exports"
            width={38}
            height={38}
            style={{ borderRadius:"50%", objectFit:"cover", border:"1px solid var(--gold-dim)" }}
          />
          <span style={{
            fontFamily:    "'Anton', sans-serif",
            fontSize:      "0.95rem",
            letterSpacing: "0.12em",
            color:         "var(--charcoal)",
          }}>
            RODS <span style={{ color:"var(--crimson)" }}>EXPORTS</span>
          </span>
        </button>

        {/* Desktop */}
        <div className="nav-desktop" style={{ display:"flex", alignItems:"center", gap:"2rem" }}>
          {links.map(l => (
            <button key={l.id} className="nav-link" onClick={() => scrollTo(l.id)}>{l.label}</button>
          ))}
          <button className="nav-quote" onClick={() => scrollTo("contact")}>Request Quote</button>
        </div>

        {/* Hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(v => !v)}
          style={{ background:"none", border:"none", cursor:"pointer", display:"none", flexDirection:"column", gap:5, padding:4 }}
          aria-label="Menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{ display:"block", width:22, height:1.5, background: menuOpen ? "var(--crimson)" : "var(--charcoal)", transition:"background 0.2s" }}/>
          ))}
        </button>
      </nav>

      {menuOpen && (
        <div style={{
          position:"fixed", top:"64px", left:0, right:0, zIndex:999,
          background:"rgba(250,250,248,0.97)",
          borderBottom:"1px solid var(--border)",
          padding:"1.4rem 5%",
          display:"flex", flexDirection:"column", gap:"1.2rem",
          backdropFilter:"blur(20px)",
        }}>
          {links.map(l => (
            <button key={l.id} className="nav-link" style={{ textAlign:"left", fontSize:"0.78rem" }} onClick={() => scrollTo(l.id)}>
              {l.label}
            </button>
          ))}
          <button className="nav-quote" style={{ alignSelf:"flex-start" }} onClick={() => { scrollTo("contact"); setMenuOpen(false); }}>
            Request Quote
          </button>
        </div>
      )}
    </>
  );
}
