# Design brief: "Cherry Computer", my closet app

A brief for Claude Design. It covers the frontend look and screens only. The build comes after sign-off.

---

## 1. What this is

A personal closet app inspired by Cher Horowitz's outfit computer in *Clueless* (1995). I photograph my own clothes, the app keeps them as cut-out pieces, and I flip through them to put outfits together. It tells me whether a look works and lets me save the good ones.

- **Who uses it:** just me, getting dressed in the morning.
- **Devices:** mainly my phone (iPhone width, about 390px). It needs a proper desktop version too (1440px), designed as its own layout, not a stretched phone screen.
- **What the main screen does:** show one outfit at a time, made of a top, a bottom, shoes and one accessory, that I can change piece by piece in a second or two.

---

## 2. The look in one line

**Cher's 90s outfit computer, redone in my bedroom-wall palette: cherry red, blush pink and black, with magazine-collage and poster energy.**

Keep the computer: window frames, a title bar, chunky bevelled buttons, pixel type on the "screen". Everything around it should feel like 2026 and like me: cut-out stickers, Vogue-style type, album-poster collage, a little glow, playful motion.

### Where this comes from (my two Pinterest boards)

**Room Decor board.** This is the colour and attitude source.
- Cherry red, hot pink and black dominate.
- Rap and R&B album-cover posters with heavy condensed type, grain and collage (Travis Scott, Playboi Carti, Metro Boomin, Don Toliver).
- Vogue covers with red lips, red vinyl and records.
- A pink-and-red neon "love sick" sign.
- Script-type posters: "I'm literally just a girl", "Girls just wanna have fun", "Strawberry Daiquiri".
- A red kiss-print pattern, Blair Waldorf, and magazine cut-outs pinned to the wall.

**Vision Board 2025.** This is the softness and the "that girl" mood.
- Blush pink and neutral photos: lilies, candles, an evil-eye charm, pink beauty products.
- Solo dates, travel (a plane window, a stadium concert, sky lanterns), and a laptop and city-view career life.
- Clean serif affirmation cards: "Confidence", "Solo Dates", "I got the job I wanted."

**How to mix them:** the Room Decor board sets the frame, palette and type (bold, red, poster-like). The Vision Board sets the softer surfaces: blush panels, the soft glow, the affirmation-card serif. Bold outside, soft inside.

---

## 3. Visual system

### Colour (suggested; refine the exact values)

| Token | Use | Suggested |
|---|---|---|
| `cherry` | Main accent, title bars, the "Dress me" button | #C8102E |
| `blush` | Soft panels, screen background, cards | #F7C9D4 |
| `hot-pink` | Neon glow, highlights, active state | #FF4F9A |
| `ink` | Text, outlines, desktop background | #151014 |
| `paper` | Collage paper behind stickers | an off-white with slight pink |
| `chrome` | Retro window frame and bevels | a cool silver-grey |
| `plaid` | **Small nod only**: Cher's yellow plaid as a pattern on one or two details, such as the title bar stripe or the loading screen | #F2C230 |
| `match` / `mismatch` | Verdict states. Mismatch should be cherry, so match needs a colour that clearly reads as "yes" next to it. | designer's call |

Light and dark: the phone layout can stay light (blush). The desktop layout can sit on an ink "bedroom wall" background with posters around the computer window. A dark mode is optional for v1.

### Type (three roles)

- **System / screen:** a pixel or bitmap face for anything the "computer" says: labels, reel names, the verdict, counters. For example VT323 or Pixelify Sans.
- **Display:** a high-contrast fashion serif for the Vogue-masthead moments, such as the app name and saved-look titles. For example Bodoni Moda or Playfair Display.
- **Poster accents:** a heavy condensed sans for album-cover-style labels and big verdict words. For example Anton or Bebas Neue. Optionally, one script face for small "literally just a girl"-style stickers.

Use fonts from Google Fonts only (that's all the build can load).

### Texture and modern elements

- Light film grain across the background, like the album posters.
- Clothes shown as **cut-out stickers**: a thin white outline plus a soft drop shadow, so they look peeled and stuck on.
- Collage scraps behind the computer window on desktop: torn paper edges, tape, a kiss print, a red-lips cut-out, a tiny evil-eye charm. These are drawn shapes, not real copyrighted posters.
- A soft hot-pink neon glow on the active reel and on the "Dress me" button.
- Retro bevelled buttons, but with rounded corners and press animations so they feel modern.

---

## 4. Photos of my clothes

- I shoot each piece flat on the floor against a plain background, one item per photo.
- The app removes the background, so every piece shows as a clean cut-out.
- Design for real, slightly imperfect photos: different sizes, a bit of shadow, odd crops.
- **Pieces must look right stacked:** top over bottom, shoes underneath, the accessory floating to the side. Each reel needs a fixed frame that each item scales into, so a cropped tee and a maxi skirt both sit nicely.

---

## 5. Screens

### 5.1 Boot screen (first open, about 1.5 seconds)
- A short retro boot sequence: the app name in the display serif, a pixel progress bar, and a plaid stripe.
- Skippable on tap. Shown in full once a day at most.

### 5.2 Closet: the main screen

**The heart of the app. Design this one first and in the most detail.**

A computer window titled something like `MY_CLOSET.EXE` holds four stacked reels:

1. **Tops**
2. **Bottoms**
3. **Shoes**
4. **Accessories** (bag, jewellery, sunglasses; shown smaller, beside or over the outfit)

Each reel:
- Swipe left or right on the phone; arrow buttons and keyboard arrows on desktop.
- A small pixel counter such as `03 / 14`.
- A lock toggle. A locked piece stays put when I hit "Dress me".
- A "skip" state (none), e.g. no accessory today.

Below the reels:
- **Dress me**: shuffles all unlocked reels like a slot machine and lands on a combination.
- **Verdict banner**: flashes **MATCH!** or **MISMATCH!** in pixel or poster type after each change. Make it fun, like a stamp landing.
- **Save look**: heart or camera button.

**Phone layout (390px wide):**

```
┌──────────────────────────────┐
│ ▣ MY_CLOSET.EXE        ─ □ × │  ← cherry title bar, plaid stripe
├──────────────────────────────┤
│  TOPS           ◀  03/14  ▶ 🔒│
│        [ top cut-out ]       │
│  BOTTOMS        ◀  05/09  ▶ 🔒│
│       [ bottom cut-out ]     │
│  SHOES          ◀  02/06  ▶ 🔒│
│       [ shoes ]   [ acc. ]   │  ← accessory sits beside shoes
├──────────────────────────────┤
│      ★  M A T C H !  ★       │  ← verdict stamp
│  [ ♥ SAVE ]   [ DRESS ME ✦ ] │
├──────────────────────────────┤
│ Closet │ Wardrobe │ Looks │ + │  ← bottom tab bar
└──────────────────────────────┘
```

- Everything fits in one screen on an iPhone without scrolling.
- Thumb-reachable: "Dress me" and the tab bar sit low.

**Desktop layout (1440px):**
- The computer window sits in the centre of an ink-coloured "bedroom wall" covered in collage scraps.
- Inside the window: the outfit stack on the left (large), and a side panel on the right with the verdict, "Dress me", "Save", and a strip of thumbnails for the active reel so I can jump straight to an item.
- Optional: a second small window showing today's saved looks.

### 5.3 Wardrobe: everything I own
- A grid of cut-out items with filter chips: Tops, Bottoms, Shoes, Accessories, plus colour.
- Tap an item to open its detail card: photo, name, category, colour, pattern, and a vibe tag (e.g. college, date night, work, party). Edit and delete live here.
- Phone: 2 columns. Desktop: 5–6 columns.

### 5.4 Add an item (most used after Closet; must be quick)
1. Take a photo or pick one from the gallery.
2. Preview of the cut-out with the background removed, with retry if it went wrong.
3. Choose a category: four big buttons.
4. Colour: auto-suggested from the photo, with tap to change. Pattern: solid, stripes, plaid, print, denim.
5. Optional name and vibe tag, then Save.

- Phone: full-screen steps with a progress bar styled as a pixel loading bar.
- Desktop: one dialog window with drag-and-drop for several photos at once.
- I'll be adding a lot at first, so design an "add another" loop after saving.

### 5.5 Saved looks (lookbook)
- Each saved outfit appears as a mini magazine cover: the outfit stack in the middle, a date, and an optional title in the fashion serif ("Solo date", "Monday office").
- Phone: a vertical feed or 2-column grid. Desktop: a wall of covers.
- Tap a look to load it back into the Closet.

### 5.6 Empty and edge states
- **Empty closet** (first run): a friendly screen inviting me to add my first piece, in the app's voice.
- **A reel with one item:** arrows disabled.
- **No accessories yet:** that reel shows a small "add one" sticker instead of a blank.
- **Upload or cut-out failed:** a plain message saying what went wrong and how to retry.

---

## 6. Motion

Pick a few strong moments rather than animating everything:
- **Reel change:** a quick snap with a slight overshoot, like a physical carousel.
- **Dress me:** a slot-machine spin with reels stopping one after another, top to bottom.
- **Verdict:** a stamp-in with a small shake for MISMATCH and a sparkle burst for MATCH.
- **Save look:** a camera-flash white-out, then the look flies to the Looks tab.
- **Boot screen:** a pixel progress bar.
- Respect "reduce motion": swap these for simple fades.

---

## 7. Voice and copy

Short, playful, a bit sassy. A light nod to the film without quoting whole lines. Examples to set the tone:

- Verdict: "MATCH!" / "MISMATCH!" / "Ugh, as if." (for a clash)
- Empty closet: "Your closet is giving… nothing. Add your first piece."
- Dress me button: "Dress me"
- Save: "Saved to Looks"
- Error: "Couldn't cut that one out. Try a photo with more floor around the item."

---

## 8. What I need back from Claude Design

1. **Phone frames (390 × 844)** for: Boot, Closet (default, spinning, MATCH, MISMATCH), Wardrobe, Item detail, Add item (each step), Saved looks, Empty closet.
2. **Desktop frames (1440 × 900)** for: Closet, Wardrobe, Add item dialog, Saved looks.
3. **A component sheet:** window chrome, title bar, bevelled buttons (default, pressed, disabled), reel with lock, verdict banner, filter chips, tab bar, sticker cut-out treatment, magazine-cover card.
4. **Tokens:** final colours, type scale, spacing, radii, shadows and the grain or texture approach, so the build can match exactly.

Use placeholder clothing cut-outs that look like real floor photos (a tee, jeans, a mini skirt, sneakers, heels, a shoulder bag, sunglasses).

---

## 9. Not in v1

- Weather or calendar-based suggestions.
- Sharing looks with friends.
- Shopping links.
- Multiple users or accounts.

## 10. Build notes (for after design, not for Claude Design)

- Deploy on Netlify, like my other projects.
- Items I add on my phone must also show on desktop. That means the build needs online storage for photos and items, not just the browser's memory. We'll pick the storage at build time.
- Background removal runs when I upload a photo.
- MATCH and MISMATCH rules will be my own, decided at build time (e.g. neutrals go with anything, two loud prints clash).
