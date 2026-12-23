# DESIGN.md — Flowdeck (SaaS landing)

## Concept
- Product: Flowdeck, a fictional project-management SaaS.
- Audience: product and engineering teams shipping weekly.
- Journey: hero promise → features → pricing → social proof → FAQ → sign up.
- Visual personality: dark product UI, calm and fast; one green accent as signal.

## Tokens (styles.css :root)
| Role | Value |
|---|---|
| bg | #0b0f14 |
| surface / surface-2 | #111823 / #16202e |
| ink / muted | #e8eef4 / #93a3b4 |
| accent | #4ade80 (buttons, icons, active states only) |
| accent-ink | #052e13 (text on accent) |

Type: display "Space Grotesk", body "Inter". Radius 14px blocks, pill buttons. Motion: transform/opacity only, 150–400ms ease-out, respects prefers-reduced-motion.

## Rules
- One accent colour; no gradients, no emoji icons (Font Awesome only).
- Sections: hero (GSAP intro) → bento features → pricing (monthly/yearly toggle) → testimonials slider → FAQ accordion → CTA band → footer.
- Demo links show honest feedback, never fake pages. No invented metrics or reviews beyond clearly fictional sample testimonials.
- Check 390px after every change; mobile menu replaces nav links under 900px.

## Files
- index.html: all sections. styles.css: tokens then components. app.js: nav, GSAP intro, toggle, slider, reveals.