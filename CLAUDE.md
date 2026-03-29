@AGENTS.md
# Project: Rods Exports Website
# Agency: TrueGroundSites
# Budget tier: $10,000 premium delivery

---

## Business Context

Rods Exports is an international export/import company based in India.
- **Goal**: Attract both international buyers AND suppliers
- **Target markets**: Sri Lanka, Maldives, Dubai/UAE, USA/Europe
- **Product categories**: Agricultural goods, Textiles, Manufactured goods, Raw materials
- **Audience**: B2B — procurement managers, trade buyers, supply chain partners

---

## Tech Stack

- Next.js 14 (App Router)
- TypeScript (strict mode)
- Tailwind CSS
- GSAP + ScrollTrigger (for hero animation)
- Lenis (smooth scroll)
- Sanity CMS (content management)
- Vercel (deployment)
- React Hook Form + Zod (inquiry form)

---

## Visual Identity

- **Direction**: Clean & corporate — trust-focused, globally credible
- **Palette**: Deep Crimson (#8B1A1A), Antique Gold (#C9A84C), Off-White (#F5F0E8), Charcoal (#2C2C2C)
- **Typography**: Pair a sharp serif display font (e.g. Playfair Display, Cormorant) with a clean sans body (e.g. DM Sans, Neue Haas). Never use Inter, Roboto, or Arial.
- **Tone**: Authoritative, global, premium — like a Bloomberg or Reuters-grade trade platform
- **Never**: Purple gradients, generic SaaS aesthetics, stock-photo feel, cramped layouts

---

## Site Sections

Build these sections in order:

1. **Hero** — Full-viewport animated hero. GSAP scroll-driven entrance. Bold headline establishing global trade credibility. Subtle cargo/logistics motion (plane, shipping routes, or particle map). CTA: "Request a Quote" + "View Products"
2. **Products / Categories** — Grid showcasing 4 categories: Agricultural Goods, Textiles, Manufactured Goods, Raw Materials. Each card has an icon, short description, and "Enquire" CTA.
3. **Industries Served** — Visual section showing target markets: Sri Lanka, Maldives, Dubai/UAE, USA/Europe. Use a subtle world map or flag/region cards.
4. **Why Rods Exports** — Trust signals: years in business, volume shipped, certifications, on-time delivery rate. Use bold stat counters animated on scroll.
5. **Inquiry / Contact Form** — Full inquiry form: Name, Company, Country, Product Interest (dropdown), Message. Validated with Zod. Submits to email or CRM webhook.

---

## Design Rules

Before writing any UI code, commit to a clear aesthetic direction. Then:

- Use CSS variables for all colors and spacing — never hardcode hex values inline
- Typography scale: display (clamp 48px–96px), heading (32px–48px), body (16px–18px)
- Animations: one well-orchestrated page load with staggered GSAP reveals. Scroll-triggered section entrances. No random micro-animations.
- Layouts: generous whitespace, asymmetric grids where appropriate, full-bleed sections alternating light/dark
- Every section must feel intentional — not templated
- Mobile-first. Every component tested at 375px, 768px, 1280px, 1920px

---

## Frontend Design Skill

This skill guides creation of distinctive, production-grade frontend interfaces that avoid generic "AI slop" aesthetics. Implement real working code with exceptional attention to aesthetic details and creative choices.

### Design Thinking

Before coding, understand the context and commit to a BOLD aesthetic direction:
- **Purpose**: What problem does this interface solve? Who uses it?
- **Tone**: Pick an extreme: brutally minimal, maximalist chaos, retro-futuristic, organic/natural, luxury/refined, playful/toy-like, editorial/magazine, brutalist/raw, art deco/geometric, soft/pastel, industrial/utilitarian
- **Constraints**: Technical requirements (framework, performance, accessibility)
- **Differentiation**: What makes this UNFORGETTABLE? What's the one thing someone will remember?

**CRITICAL**: Choose a clear conceptual direction and execute it with precision. Bold maximalism and refined minimalism both work — the key is intentionality, not intensity.

Then implement working code that is:
- Production-grade and functional
- Visually striking and memorable
- Cohesive with a clear aesthetic point-of-view
- Meticulously refined in every detail

### Aesthetics Guidelines

- **Typography**: Choose fonts that are beautiful, unique, and interesting. Avoid Arial, Inter, Roboto, system fonts. Pair a distinctive display font with a refined body font.
- **Color & Theme**: Commit to a cohesive aesthetic. Use CSS variables for consistency. Dominant colors with sharp accents outperform timid, evenly-distributed palettes.
- **Motion**: Prioritize CSS-only solutions for HTML. Use GSAP for React. Focus on high-impact moments — one well-orchestrated page load with staggered reveals creates more delight than scattered micro-interactions.
- **Spatial Composition**: Unexpected layouts. Asymmetry. Overlap. Diagonal flow. Grid-breaking elements. Generous negative space OR controlled density.
- **Backgrounds & Visual Details**: Create atmosphere and depth. Gradient meshes, noise textures, geometric patterns, layered transparencies, dramatic shadows, decorative borders.

NEVER use: Inter/Roboto/Arial, purple gradients on white, predictable layouts, cookie-cutter components, generic SaaS card grids.

**IMPORTANT**: Match implementation complexity to the aesthetic vision. Elegance comes from executing the vision well, not from adding more effects.
```

---


