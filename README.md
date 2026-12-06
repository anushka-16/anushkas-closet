# Anushka's Closet

A personal Clueless-style outfit computer. Phone-first web app, deployed on Netlify.

- Live: https://anushkas-closet.netlify.app
- Design brief: `DESIGN_BRIEF.md`; build plan: `BUILD_PLAN.md`
- Run locally: `npm install`, then `netlify dev` (http://localhost:8888). It runs the app and `netlify/functions/api.mts` together. Put a test `CLOSET_PASSCODE` in `.env` (gitignored).
- Storage: Netlify Blobs (`closet` for items, looks, settings and images; `closet-auth` for wrong-guess lockouts). The real passcode is the `CLOSET_PASSCODE` environment variable on Netlify.

`moodboard/` and `references/` are private design references (Pinterest pins, film stills). Only one pin ships in the app, by choice: `moodboard/kiss-print.jpg`, copied to `public/textures/kiss-print.jpg` as the kiss-print background.
