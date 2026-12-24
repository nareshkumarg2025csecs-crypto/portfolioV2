# Paste one prompt at a time
1. Read AGENTS.md and docs/BRIEF.md. Set up tokens, fonts, Lenis, src/lib/content.ts (the only reader of src/data) and the menu rail. Stop.
2. Build the Hero exactly as in the brief, including reduced motion. Stop.
3. Build About with the 30/60/10 layout, callouts and liquid capsule button. Stop.
4. Build the pixel-box wipe and the Skills section. Stop.
5. Build Projects parts a, b and c. Lazy-load images with next/image. Stop.
6. Build the Certifications carousel and Contact collage. Stop.
7. Polish: test mobile, keyboard and reduced motion, fix jank, add metadata and an OG image, run the build, report Lighthouse scores.

Later (admin panel): replace the file reads inside src/lib/content.ts with a database and add a protected /admin with image upload.
