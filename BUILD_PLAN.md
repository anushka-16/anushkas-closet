# Anushka's Closet: build plan

The design is signed off: the Claude Design canvas "Anushka's Closet — Cherry Computer", 55 artboards. This file covers how it gets built.

## Decisions

| Area | Choice | Status |
|---|---|---|
| App type | A web app you can add to your iPhone and iPad home screens, so it opens full screen like a real app. The same site works on the Mac. | Decided |
| Code | Kept in a private GitHub repo. Every push makes Netlify redeploy on its own. | Decided |
| Hosting | Netlify | Decided |
| Clothes and photos storage | Netlify's own storage (Netlify Blobs), reached through small Netlify Functions that check your passcode. No extra accounts. Phone, iPad and Mac share one closet. | Decided |
| Background removal | A free library that runs in the browser on your device. Photos don't leave the device for this step. "Crop in close" fixes misses. | Decided |
| AUTO DRESS v1 | Collage overlay: mark your body points once in Photo setup, then the cut-outs snap onto your photo | Decided. A realistic AI try-on can come later. |
| MATCH / MIS-MATCH rules | Your own rules | Waiting on you |

### Why not GitHub for storing clothes
GitHub is good for keeping the code, so we'll use it for that. It's a poor fit for the app's live data:
- To save a photo from your phone, the app would have to carry a GitHub key that can write to the repo. Anyone who opened the site could take that key.
- Every new item would become a commit. That's slow, and photos bloat the repo over time.
- Every save would set off a Netlify redeploy.

Instead, photos and outfits are kept in Netlify's own storage. The secret key sits on Netlify's side, never in the app.

## What never goes into the app
The moodboard pins and the Clueless stills stay in this repo as references only. They are copyrighted, so they never ship in the app. Everything on screen is the design's own drawing (the records, kiss print, gingham, neon and so on) or your own photos.

## Phases

Each phase ends with something you can open on your phone.

1. **Skeleton.** Set up the project; add the colours, fonts and textures from the design; create every page at all three sizes (iPhone 17, iPad 10.2" portrait and landscape, MacBook Air 13.6"); make it installable to the home screen; first Netlify deploy.
2. **Storage and unlock.** Netlify storage behind a passcode on the Unlock screen; the phone remembers you after the first unlock. Data shapes: items with category, subcategory, colour, pattern, name and vibe; saved looks; your photo and its body points.
3. **Add item.** Photo, then the cut-out step (on device, with "crop in close" as the fix), then category, subcategory and details, then "Saved to Wardrobe!".
4. **Wardrobe and category pages.** The Polaroid grid, filters, item detail, edit and delete.
5. **Closet.** Reels for tops and bottoms (All / Skirts / Jeans), shoes, and the four accessory tabs, plus locks, DRESS ME shuffle, the record spin and the neon. Then saving a look as a magazine, album or newspaper cover.
6. **Verdict.** MATCH! / MIS-MATCH! using your rules, with the comic burst. Until you send the rules, this shows no verdict.
7. **AUTO DRESS.** Photo setup (upload a photo, mark shoulders, neck, waist, wrists and feet), then the collage overlay on all four sizes.
8. **Polish.** Motion, burgundy dark mode, empty and error states, and testing on your real iPhone, iPad and Mac.

## What I need from you
- A passcode you choose. You'll type it into Netlify's settings yourself; I never see it.
- A private GitHub repo. You can create it, or I can use `gh` if you're logged in.
- 2–3 real clothing photos shot on the floor, to test cut-outs in phase 3.
- Your match rules, before phase 6.
- A full-length photo of yourself, before phase 7. It's only stored in your private storage.
