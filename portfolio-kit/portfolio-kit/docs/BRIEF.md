# Portfolio brief: "Decrypted"
Naresh Kumar G, full stack developer and cybersecurity student.
Idea: everything arrives encrypted or pixelated and resolves into focus. Light, minimal copy, large type.

## Stack (latest stable)
Next.js App Router, TypeScript, Tailwind CSS, GSAP (ScrollTrigger, ScrambleTextPlugin), Motion, Lenis.
Use CSS 3D transforms for the drum; no WebGL.

## Tokens
Paper #F3EFE6, Ink #16151A, Mauve #A8938F (surfaces, not small text), Signal #D9432B (focus, active state, sparingly).
Bricolage Grotesque (headings, 800), Instrument Sans (body), JetBrains Mono (only for decrypting text and code).
Signature shape: viewfinder corner brackets. Square pixels for transitions. No gradient washes or heavy shadows.

## Layout
Desktop: content 90%, menu rail 10% fixed on the RIGHT, always visible, active section marked.
Mobile: rail becomes a bottom bar; columns stack.

## Sections in order
1. Hero: NARESH KUMAR G fills the width. Characters scramble through symbols and lock left to right (under 2s).
   Viewfinder overlay with corner brackets that tighten on the name when it locks. Screen readers get the real name at once.
2. About: 30% photo (public/images/profile.jpg), 60% text, 10% rail.
   Callout transition: thin lines draw from the photo to 3 short labels: Full stack, Cybersecurity, Team lead.
   Below the text, a liquid capsule button "See my skills" (SVG goo filter, follows the pointer).
3. Skills: clicking the capsule runs a pixel-box wipe (grid of squares covers, jumps to Skills, uncovers).
   Normal scrolling must still work. Interactive list: choosing a group expands its tools.
4. Projects:
   a. Full-bleed video frame: featured screenshots cross-fade inside it (swap in a demo video later).
   b. 3D cylindrical drum of the 5 featured screenshots; drag, arrows and keyboard. Name and one line below.
   c. Interactive list of other projects; hover or focus shows a tilted preview that rotates toward the pointer.
      Projects without a screenshot get a large typographic tile.
   Screenshots have different palettes: frame each in the same thin ink border and corner brackets. Never recolor them.
5. Certifications: card carousel using data/certificates.ts.
6. Contact: floating photo collage (profile and project shots) drifting behind email, GitHub, LinkedIn, resume download.
