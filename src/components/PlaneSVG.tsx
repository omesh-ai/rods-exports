export default function PlaneSVG() {
  return (
    <svg viewBox="0 0 320 440" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>

      {/* Horizontal stabilizers */}
      <path d="M 128 412 Q 90 402 48 410 L 54 422 Q 94 414 130 420 Z" fill="#7a8a9a"/>
      <path d="M 192 412 Q 230 402 272 410 L 266 422 Q 226 414 190 420 Z" fill="#7a8a9a"/>

      {/* Vertical stabilizer fin */}
      <path d="M 151 330 L 169 330 L 177 395 L 143 395 Z" fill="#6a7a8c"/>
      <path d="M 153 290 L 163 285 L 174 330 L 146 330 Z" fill="#5a6a7c"/>

      {/* Left wing */}
      <path d="M 107 222 L 2 268 L 10 284 L 115 240 Z" fill="#6a7a8e"/>
      <path d="M 107 222 L 2 264 L 2 268 L 107 226 Z" fill="#8a9aae" opacity="0.6"/>
      {/* Left winglet */}
      <path d="M 2 266 L -2 256 L 5 250 L 10 266 Z" fill="#5a6a7e"/>

      {/* Right wing */}
      <path d="M 213 222 L 318 268 L 310 284 L 205 240 Z" fill="#6a7a8e"/>
      <path d="M 213 222 L 318 264 L 318 268 L 213 226 Z" fill="#8a9aae" opacity="0.6"/>
      {/* Right winglet */}
      <path d="M 318 266 L 322 256 L 315 250 L 310 266 Z" fill="#5a6a7e"/>

      {/* Left engine 1 — outboard */}
      <ellipse cx="36" cy="274" rx="22" ry="15" fill="#3a4555"/>
      <ellipse cx="36" cy="274" rx="17" ry="11" fill="#18242e"/>
      <ellipse cx="36" cy="274" rx="9"  ry="6"  fill="#242f38"/>
      <ellipse cx="32" cy="270" rx="5"  ry="3"  fill="#5a6575" opacity="0.5"/>

      {/* Left engine 2 — inboard */}
      <ellipse cx="83" cy="255" rx="19" ry="13" fill="#3a4555"/>
      <ellipse cx="83" cy="255" rx="14" ry="10" fill="#18242e"/>
      <ellipse cx="83" cy="255" rx="8"  ry="5"  fill="#242f38"/>
      <ellipse cx="79" cy="251" rx="4"  ry="3"  fill="#5a6575" opacity="0.5"/>

      {/* Right engine 2 — inboard */}
      <ellipse cx="237" cy="255" rx="19" ry="13" fill="#3a4555"/>
      <ellipse cx="237" cy="255" rx="14" ry="10" fill="#18242e"/>
      <ellipse cx="237" cy="255" rx="8"  ry="5"  fill="#242f38"/>
      <ellipse cx="241" cy="251" rx="4"  ry="3"  fill="#5a6575" opacity="0.5"/>

      {/* Right engine 1 — outboard */}
      <ellipse cx="284" cy="274" rx="22" ry="15" fill="#3a4555"/>
      <ellipse cx="284" cy="274" rx="17" ry="11" fill="#18242e"/>
      <ellipse cx="284" cy="274" rx="9"  ry="6"  fill="#242f38"/>
      <ellipse cx="288" cy="270" rx="5"  ry="3"  fill="#5a6575" opacity="0.5"/>

      {/* Main fuselage body */}
      <ellipse cx="160" cy="210" rx="62" ry="158" fill="#c0d0e2"/>
      {/* Left shading */}
      <ellipse cx="128" cy="210" rx="26" ry="152" fill="#8898aa" opacity="0.38"/>
      {/* Right highlight */}
      <ellipse cx="180" cy="188" rx="20" ry="95"  fill="#deeaf8" opacity="0.42"/>

      {/* Cargo door */}
      <rect x="112" y="190" width="96" height="108" rx="5" stroke="#8090a8" strokeWidth="1.5" fill="none" opacity="0.55"/>
      <line x1="160" y1="190" x2="160" y2="298" stroke="#8090a8" strokeWidth="1" opacity="0.4"/>

      {/* 747-style upper deck hump */}
      <ellipse cx="160" cy="82" rx="34" ry="30" fill="#b2c2d4"/>
      <ellipse cx="170" cy="75" rx="14" ry="16" fill="#ccdaec" opacity="0.5"/>
      {/* Hump windows */}
      <circle cx="148" cy="80" r="4.5" fill="#3a6a8c" opacity="0.8"/>
      <circle cx="161" cy="77" r="4.5" fill="#3a6a8c" opacity="0.8"/>
      <circle cx="174" cy="80" r="4.5" fill="#3a6a8c" opacity="0.8"/>

      {/* Nose cone */}
      <ellipse cx="160" cy="64" rx="58" ry="57" fill="#c8d8ea"/>
      <ellipse cx="172" cy="54" rx="24" ry="26" fill="#d8e8f8" opacity="0.52"/>

      {/* Cockpit windshield */}
      <path d="M 120 74 Q 160 36 200 74 Q 192 104 160 108 Q 128 104 120 74 Z" fill="#1e4c6e" opacity="0.92"/>
      <path d="M 133 68 Q 158 46 186 70 Q 178 82 160 84 Q 142 82 133 68 Z" fill="#3a80b0" opacity="0.38"/>
      <line x1="160" y1="38" x2="160" y2="108" stroke="#0e3050" strokeWidth="1.5" opacity="0.55"/>

      {/* Nose tip */}
      <ellipse cx="160" cy="18" rx="20" ry="24" fill="#d0e2f4"/>
      <ellipse cx="165" cy="13" rx="8"  ry="11" fill="#e0eefa" opacity="0.6"/>

      {/* Cabin windows row 1 */}
      <circle cx="136" cy="130" r="5.5" fill="#3a6a8c" opacity="0.72"/>
      <circle cx="152" cy="127" r="5.5" fill="#3a6a8c" opacity="0.72"/>
      <circle cx="169" cy="127" r="5.5" fill="#3a6a8c" opacity="0.72"/>
      <circle cx="184" cy="130" r="5.5" fill="#3a6a8c" opacity="0.72"/>

      {/* Cabin windows row 2 */}
      <circle cx="133" cy="152" r="5"   fill="#3a6a8c" opacity="0.6"/>
      <circle cx="149" cy="149" r="5"   fill="#3a6a8c" opacity="0.6"/>
      <circle cx="166" cy="149" r="5"   fill="#3a6a8c" opacity="0.6"/>
      <circle cx="181" cy="152" r="5"   fill="#3a6a8c" opacity="0.6"/>

      {/* Cabin windows row 3 */}
      <circle cx="131" cy="172" r="4.5" fill="#3a6a8c" opacity="0.48"/>
      <circle cx="147" cy="170" r="4.5" fill="#3a6a8c" opacity="0.48"/>
      <circle cx="163" cy="170" r="4.5" fill="#3a6a8c" opacity="0.48"/>
      <circle cx="178" cy="172" r="4.5" fill="#3a6a8c" opacity="0.48"/>

      {/* Landing gear doors */}
      <ellipse cx="152" cy="342" rx="13" ry="6" fill="#8898aa" opacity="0.5"/>
      <ellipse cx="170" cy="342" rx="13" ry="6" fill="#8898aa" opacity="0.5"/>

      {/* Antenna */}
      <line x1="160" y1="-4" x2="160" y2="14" stroke="#a0b0c2" strokeWidth="2.5"/>
      <circle cx="160" cy="-4" r="3.5" fill="#90a0b2"/>
    </svg>
  );
}
