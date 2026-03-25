"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PlaneSVG from "./PlaneSVG";

gsap.registerPlugin(ScrollTrigger);

export default function HeroIntro() {
  const containerRef  = useRef<HTMLDivElement>(null);
  const stickyRef     = useRef<HTMLDivElement>(null);
  const bgRef         = useRef<HTMLDivElement>(null);
  const planeRef      = useRef<HTMLDivElement>(null);
  const cloudsRef     = useRef<HTMLDivElement>(null);
  const logoRef       = useRef<HTMLDivElement>(null);
  const subtitleRef   = useRef<HTMLDivElement>(null);
  const shakingRef    = useRef(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(planeRef.current,    { scale: 0.15, y: 0 });
      gsap.set(logoRef.current,     { opacity: 0, y: 70, scale: 0.92 });
      gsap.set(subtitleRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start:   "top top",
          end:     "bottom bottom",
          scrub:   1.8,
          onUpdate(self) {
            const p = self.progress;
            if (p > 0.44 && p < 0.66) {
              if (!shakingRef.current) {
                shakingRef.current = true;
                stickyRef.current?.classList.add("is-shaking");
              }
            } else {
              if (shakingRef.current) {
                shakingRef.current = false;
                stickyRef.current?.classList.remove("is-shaking");
              }
            }
          },
        },
      });

      // Phase 1 (0→60%): plane flies toward viewer
      tl.to(planeRef.current, {
        scale:    6,
        y:       -40,
        ease:    "none",
        duration: 0.6,
      }, 0);

      // Phase 2 (60→100%): plane exits overhead
      tl.to(planeRef.current, {
        scale:    14,
        y:       "-200vh",
        ease:    "none",
        duration: 0.4,
      }, 0.6);

      // Clouds fade as plane nears
      tl.to(cloudsRef.current, {
        opacity:  0,
        ease:    "none",
        duration: 0.3,
      }, 0.25);

      // Sky→dark (60→100%)
      tl.to(bgRef.current, {
        background: "linear-gradient(to bottom, #1a1a1a, #2C2C2C)",
        ease:       "none",
        duration:   0.4,
      }, 0.6);

      // Logo appears (70→95%)
      tl.to(logoRef.current, {
        opacity:  1,
        y:        0,
        scale:    1,
        ease:    "power2.out",
        duration: 0.25,
      }, 0.7);

      // Subtitle (82→100%)
      tl.to(subtitleRef.current, {
        opacity:  1,
        ease:    "power2.out",
        duration: 0.18,
      }, 0.82);
    });

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} style={{ height: "300vh", position: "relative" }}>
      {/* Sticky 100vh viewport */}
      <div
        ref={stickyRef}
        style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}
      >
        {/* Sky background */}
        <div
          ref={bgRef}
          style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to bottom, #87CEEB 0%, #B8E0FF 55%, #E0F0FF 100%)",
            transition: "none",
          }}
        />

        {/* Clouds layer */}
        <div ref={cloudsRef} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <Cloud style={{ top: "12%", left: "4%",  width: 210, height: 62 }} puffs={[
            { w: 80,  h: 80,  l: "8%",  t: "-42%" },
            { w: 105, h: 105, l: "28%", t: "-58%" },
          ]} />
          <Cloud style={{ top: "22%", right: "6%", width: 260, height: 72 }} puffs={[
            { w: 85,  h: 85,  l: "4%",  t: "-44%" },
            { w: 112, h: 112, l: "26%", t: "-62%" },
            { w: 80,  h: 80,  l: "56%", t: "-42%" },
          ]} />
          <Cloud style={{ top: "58%", left: "2%",  width: 190, height: 54 }} puffs={[
            { w: 72,  h: 72,  l: "12%", t: "-44%" },
            { w: 88,  h: 88,  l: "40%", t: "-55%" },
          ]} />
          <Cloud style={{ top: "68%", right: "4%", width: 230, height: 64 }} puffs={[
            { w: 78,  h: 78,  l: "6%",  t: "-44%" },
            { w: 96,  h: 96,  l: "30%", t: "-57%" },
            { w: 74,  h: 74,  l: "58%", t: "-42%" },
          ]} />
        </div>

        {/* Plane — centered via flex */}
        <div
          style={{
            position: "absolute", inset: 0,
            display: "flex", alignItems: "center", justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <div
            ref={planeRef}
            style={{ width: 260, height: 360, transformOrigin: "center center", willChange: "transform" }}
          >
            <PlaneSVG />
          </div>
        </div>

        {/* Logo overlay */}
        <div
          style={{
            position: "absolute", inset: 0,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            zIndex: 10, pointerEvents: "none",
          }}
        >
          <div ref={logoRef} style={{ textAlign: "center" }}>
            <div style={{
              fontFamily: "'Anton', sans-serif",
              fontSize:   "clamp(2.8rem, 7vw, 8rem)",
              color:      "#C9A84C",
              letterSpacing: "0.2em",
              lineHeight: 1,
              textShadow: "0 0 80px rgba(201,168,76,0.45), 0 2px 40px rgba(0,0,0,0.8)",
            }}>
              RODS EXPORTS
            </div>
            <div
              ref={subtitleRef}
              style={{
                fontFamily:    "'Inter', sans-serif",
                fontSize:      "clamp(0.75rem, 1.4vw, 1.3rem)",
                color:         "#F5F5F0",
                letterSpacing: "0.45em",
                marginTop:     "1.4rem",
                textTransform: "uppercase",
                opacity:       0,
              }}
            >
              Global Trade. Delivered.
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: "absolute", bottom: 32, left: "50%",
          transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          animation: "fadeSlideDown 1.5s ease infinite alternate",
          color: "rgba(44,44,44,0.7)",
          fontSize: 12, letterSpacing: "0.2em",
          fontFamily: "'Inter', sans-serif",
        }}>
          <span>SCROLL</span>
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
            <rect x="6" y="2" width="4" height="8" rx="2" fill="currentColor" opacity="0.6"/>
            <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M 4 15 L 8 20 L 12 15" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

interface PuffProps { w: number; h: number; l: string; t: string; }
interface CloudProps {
  style: React.CSSProperties;
  puffs: PuffProps[];
}

function Cloud({ style, puffs }: CloudProps) {
  return (
    <div style={{
      position: "absolute",
      background: "rgba(255,255,255,0.82)",
      borderRadius: "50px",
      ...style,
    }}>
      {puffs.map((p, i) => (
        <div key={i} style={{
          position: "absolute",
          width: p.w, height: p.h,
          background: "rgba(255,255,255,0.88)",
          borderRadius: "50%",
          left: p.l, top: p.t,
        }} />
      ))}
    </div>
  );
}
