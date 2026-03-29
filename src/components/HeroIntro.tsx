"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";

export default function HeroIntro() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  /* ── GSAP SplitType: "RODS EXPORTS" char-by-char reveal ─── */
  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;

    let split: import("split-type").default | null = null;

    (async () => {
      const { default: SplitType } = await import("split-type");
      split = new SplitType(el, { types: "chars" });
      const chars = split.chars ?? [];

      gsap.set(chars, {
        yPercent:        120,
        rotateX:        -70,
        opacity:          0,
        transformOrigin: "50% 100%",
      });

      gsap.to(chars, {
        yPercent: 0,
        rotateX:  0,
        opacity:  1,
        duration: 0.8,
        ease:     "power3.out",
        stagger:  0.04,
        delay:    0.3,
      });
    })();

    return () => { split?.revert(); };
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const fadeUp = (delay: number) => ({
    hidden:  { opacity: 0, y: 20 },
    visible: {
      opacity: 1, y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number,number,number,number], delay },
    },
  });

  return (
    <section
     
      style={{
        position:   "relative",
        height:     "100svh",
        overflow:   "hidden",
        background: "#e8e8e4",
      }}
    >
      {/* ── Video background (autoplay loop — no scrubbing) ──── */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position:   "absolute",
          inset:      0,
          width:      "100%",
          height:     "100%",
          objectFit:  "cover",
          opacity:    0.28,
          zIndex:     0,
        }}
      >
        <source src="/plane.mp4" type="video/mp4" />
      </video>

      {/* ── Warm white overlay ────────────────────────────────── */}
      <div style={{
        position:   "absolute",
        inset:      0,
        background: "linear-gradient(160deg, rgba(250,250,248,0.72) 0%, rgba(245,240,232,0.55) 50%, rgba(250,250,248,0.80) 100%)",
        zIndex:     1,
      }} />

      {/* ── Content ──────────────────────────────────────────── */}
      <div style={{
        position:       "absolute",
        inset:          0,
        zIndex:         2,
        display:        "flex",
        flexDirection:  "column",
        alignItems:     "center",
        justifyContent: "center",
        padding:        "80px 5% 96px",
        textAlign:      "center",
      }}>

        {/* Eyebrow */}
        <motion.p
          variants={fadeUp(0.2)} initial="hidden" animate="visible"
          style={{
            fontFamily:    "'DM Sans', sans-serif",
            fontSize:      "clamp(0.55rem, 1vw, 0.68rem)",
            fontWeight:    600,
            letterSpacing: "0.38em",
            color:         "var(--gold)",
            textTransform: "uppercase",
            marginBottom:  "1.1rem",
          }}
        >
          Chennai, India &nbsp;·&nbsp; Est. 2012 &nbsp;·&nbsp; IEC 0411042521
        </motion.p>

        {/* ── Headline — SplitType animates each char ─────────── */}
        <div style={{ overflow: "hidden", perspective: "900px" }}>
          <h1
            ref={headlineRef}
            style={{
              fontFamily:     "'Anton', sans-serif",
              fontSize:       "clamp(3.5rem, 10vw, 9.5rem)",
              lineHeight:     0.92,
              letterSpacing:  "0.06em",
              color:          "var(--charcoal)",
              whiteSpace:     "nowrap",
              transformStyle: "preserve-3d",
            }}
          >
            RODS EXPORTS
          </h1>
        </div>

        {/* Thin gold rule */}
        <motion.div
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.85 }}
          style={{
            width:           120,
            height:          2,
            background:      "linear-gradient(to right, transparent, var(--gold), transparent)",
            margin:          "1.4rem auto",
            transformOrigin: "center",
          }}
        />

        {/* Sub */}
        <motion.p
          variants={fadeUp(0.9)} initial="hidden" animate="visible"
          style={{
            fontFamily:  "'Cormorant Garamond', serif",
            fontSize:    "clamp(1rem, 2vw, 1.4rem)",
            fontStyle:   "italic",
            color:       "var(--mid)",
            maxWidth:    500,
            lineHeight:  1.6,
            marginBottom:"2.4rem",
          }}
        >
          India's premier export partner — agricultural goods, textiles,
          manufactured products &amp; raw materials delivered worldwide.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp(1.1)} initial="hidden" animate="visible"
          style={{ display:"flex", gap:"1rem", flexWrap:"wrap", justifyContent:"center" }}
        >
          {/* ── Animated primary CTA ─────────────────────────── */}
          <motion.button
            onClick={() => scrollTo("contact")}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            style={{
              position:      "relative",
              overflow:      "hidden",
              fontFamily:    "'DM Sans', sans-serif",
              fontSize:      "0.68rem",
              fontWeight:    600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              background:    "var(--crimson)",
              color:         "#fff",
              border:        "none",
              padding:       "0.95rem 2.4rem",
              cursor:        "pointer",
              boxShadow:     "0 4px 18px rgba(139,26,26,0.28)",
            }}
          >
            {/* Shimmer sweep */}
            <motion.span
              initial={{ x: "-120%", skewX: -18 }}
              whileHover={{ x: "220%" }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
              style={{
                position:   "absolute",
                inset:      0,
                background: "linear-gradient(to right, transparent, rgba(255,255,255,0.22), transparent)",
                pointerEvents: "none",
              }}
            />
            <span style={{ position:"relative", zIndex:1 }}>Request a Quote →</span>
          </motion.button>

          {/* Ghost CTA */}
          <motion.button
            onClick={() => scrollTo("industries")}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            style={{
              fontFamily:    "'DM Sans', sans-serif",
              fontSize:      "0.68rem",
              fontWeight:    600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              background:    "transparent",
              color:         "var(--charcoal)",
              border:        "1px solid rgba(28,28,30,0.25)",
              padding:       "0.95rem 2.4rem",
              cursor:        "pointer",
            }}
          >
            View Industries
          </motion.button>
        </motion.div>
      </div>

      {/* ── Stats bar ─────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position:    "absolute",
          bottom:      0, left:0, right:0,
          zIndex:      3,
          borderTop:   "1px solid var(--border)",
          background:  "rgba(250,250,248,0.88)",
          backdropFilter: "blur(16px)",
          display:     "grid",
          gridTemplateColumns: "repeat(4,1fr)",
        }}
      >
        {[
          { num:"25+",  label:"Countries Served"  },
          { num:"500+", label:"Products Exported" },
          { num:"12+",  label:"Years in Trade"    },
          { num:"IEC",  label:"Certified Exporter" },
        ].map((s, i) => (
          <div key={i} style={{
            padding:     "1.1rem 0.8rem",
            textAlign:   "center",
            borderRight: i < 3 ? "1px solid var(--border)" : "none",
          }}>
            <div style={{
              fontFamily:    "'Anton', sans-serif",
              fontSize:      "clamp(1.2rem, 2.6vw, 1.7rem)",
              color:         "var(--crimson)",
              letterSpacing: "0.04em",
              lineHeight:    1,
            }}>{s.num}</div>
            <div style={{
              fontFamily:    "'DM Sans', sans-serif",
              fontSize:      "0.54rem",
              fontWeight:    500,
              letterSpacing: "0.18em",
              color:         "var(--mid)",
              textTransform: "uppercase",
              marginTop:     "0.3rem",
            }}>{s.label}</div>
          </div>
        ))}
      </motion.div>

      <style>{`
        @media(max-width:600px){
          div[style*="repeat(4,1fr)"]{grid-template-columns:repeat(2,1fr)!important}
        }
      `}</style>
    </section>
  );
}
