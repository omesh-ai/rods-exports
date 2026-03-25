"use client";

import { useEffect, useState } from "react";

export default function WhatsAppButton() {
  const [visible,  setVisible]  = useState(false);
  const [tooltip,  setTooltip]  = useState(false);

  useEffect(() => {
    const threshold = window.innerHeight * 3;
    const onScroll  = () => setVisible(window.scrollY > threshold - 200);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="https://wa.me/919384643314"
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setTooltip(true)}
      onMouseLeave={() => setTooltip(false)}
      aria-label="Chat with us on WhatsApp"
      style={{
        position:    "fixed",
        bottom:      28,
        right:       28,
        zIndex:      9999,
        width:       58,
        height:      58,
        borderRadius: "50%",
        background:  "#25D366",
        display:     "flex",
        alignItems:  "center",
        justifyContent: "center",
        boxShadow:   "0 4px 24px rgba(37,211,102,0.4)",
        animation:   "bounceIn 0.6s cubic-bezier(.36,.07,.19,.97) both",
        transition:  "transform 0.2s, box-shadow 0.2s",
        textDecoration: "none",
        transform:   tooltip ? "scale(1.1)" : "scale(1)",
      }}
    >
      {/* WhatsApp SVG icon */}
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd"
          d="M16 3C9.37 3 4 8.37 4 15a11.93 11.93 0 001.73 6.19L4 29l8.09-1.7A11.94 11.94 0 0016 28c6.63 0 12-5.37 12-12S22.63 3 16 3zm0 21.5c-1.77 0-3.5-.46-5.02-1.34l-.36-.21-3.74.78.8-3.64-.23-.37A9.47 9.47 0 016.5 15 9.5 9.5 0 0116 5.5 9.5 9.5 0 0125.5 15 9.5 9.5 0 0116 24.5zm5.2-7.08c-.28-.14-1.67-.82-1.93-.92-.26-.1-.44-.14-.63.14-.18.28-.72.92-.89 1.1-.16.18-.33.2-.61.07-.28-.14-1.19-.44-2.27-1.4-.84-.75-1.4-1.67-1.57-1.95-.16-.28-.02-.44.12-.58.13-.12.28-.33.42-.5.14-.16.18-.28.28-.47.1-.18.05-.35-.02-.5-.07-.14-.63-1.52-.87-2.08-.23-.54-.46-.47-.63-.47h-.54c-.18 0-.47.07-.72.35-.26.28-.97.95-.97 2.32s1 2.69 1.14 2.88c.14.18 1.97 3 4.78 4.2.67.29 1.19.46 1.6.59.67.21 1.28.18 1.76.11.54-.08 1.67-.68 1.9-1.34.24-.66.24-1.22.17-1.34-.07-.12-.26-.18-.54-.32z"
          fill="white"
        />
      </svg>

      {/* Tooltip */}
      {tooltip && (
        <span style={{
          position:    "absolute",
          right:       "calc(100% + 12px)",
          top:         "50%",
          transform:   "translateY(-50%)",
          background:  "#1a1a1a",
          color:       "#F5F5F0",
          fontFamily:  "'Inter', sans-serif",
          fontSize:    "0.75rem",
          padding:     "0.4rem 0.8rem",
          borderRadius: 4,
          whiteSpace:  "nowrap",
          boxShadow:   "0 2px 12px rgba(0,0,0,0.4)",
          pointerEvents: "none",
        }}>
          Chat with us on WhatsApp
        </span>
      )}
    </a>
  );
}
