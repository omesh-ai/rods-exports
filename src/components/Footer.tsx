import Image from "next/image";

export default function Footer() {
  return (
    <footer style={{
      background:  "var(--crimson)",
      padding:     "3rem 5% 2rem",
    }}>
      {/* Logo + name row */}
      <div style={{
        display:        "flex",
        flexDirection:  "column",
        alignItems:     "center",
        gap:            "0.9rem",
        marginBottom:   "1.8rem",
      }}>
        <Image
          src="/logo_4k.jpg"
          alt="Rods Exports"
          width={72}
          height={72}
          style={{ borderRadius:"50%", objectFit:"cover", border:"2px solid rgba(245,240,232,0.25)" }}
        />
        <span style={{
          fontFamily:    "'Anton', sans-serif",
          fontSize:      "1.3rem",
          letterSpacing: "0.15em",
          color:         "var(--off-white)",
        }}>
          RODS EXPORTS
        </span>
      </div>

      {/* Divider */}
      <div style={{ width:"40px", height:"1px", background:"rgba(245,240,232,0.25)", margin:"0 auto 1.5rem" }}/>

      {/* Credentials */}
      <p style={{
        fontFamily:    "'DM Sans', sans-serif",
        fontSize:      "0.68rem",
        fontWeight:    500,
        letterSpacing: "0.12em",
        color:         "rgba(245,240,232,0.55)",
        textAlign:     "center",
        lineHeight:    2,
        textTransform: "uppercase",
      }}>
        IEC: 0411042521 &nbsp;·&nbsp; GST: 33AUEPR2361K1ZJ &nbsp;·&nbsp; Chennai, Tamil Nadu, India
      </p>

      <p style={{
        fontFamily:    "'DM Sans', sans-serif",
        fontSize:      "0.62rem",
        letterSpacing: "0.08em",
        color:         "rgba(245,240,232,0.35)",
        textAlign:     "center",
        marginTop:     "1rem",
      }}>
        © {new Date().getFullYear()} Rods Exports. All rights reserved.
      </p>
    </footer>
  );
}
