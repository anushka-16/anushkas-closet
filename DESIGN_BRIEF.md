# Design brief: "Cherry Computer", my closet app

A brief for Claude Design. It covers the frontend look and screens only. The build comes after sign-off.

---

## 1. What this is

A personal closet app inspired by Cher Horowitz's outfit computer in *Clueless* (1995). I photograph my own clothes, the app keeps them as cut-out pieces, and I flip through them to put outfits together. It tells me whether a look works and lets me save the good ones.

- **Who uses it:** just me, getting dressed in the morning.
- **Devices:** three layouts, each designed for its screen, not stretched from another.
  - **Phone (main): iPhone 17**, about 402 × 874 points. Portrait only. Respect the Dynamic Island at the top and the home indicator at the bottom.
  - **Tablet: iPad 9th generation (10.2")**, 810 × 1080 points portrait and 1080 × 810 landscape. It has a home button, so no notch or home-indicator area. Design both orientations.
  - **Laptop: MacBook Air**, in Safari or Chrome. Design at **1470 × 956**, the 13.6" MacBook Air's default screen size. The browser's own bars take roughly the top 80–100 points, so keep the key content (the outfit, the verdict, Dress me) inside the visible page area of about 1470 × 860. Any wider screen just adds more kiss-print wall around the computer window.
- **What the main screen does:** show one outfit at a time, made of a top, a bottom, shoes and one accessory, that I can change piece by piece in a second or two.

---

## 2. The look in one line

**Cher's vintage outfit computer as the frame. Everything else comes from my two Pinterest boards, with cherry red as the lead colour.**

Two sources only:
1. **Cher's computer (from the film):** the old computer window, title bar, chunky bevelled buttons, pixel type on the screen, flipping through clothes, and the match/mismatch verdict.
2. **My boards:** the colours, fonts, textures, decorations, motion ideas and copy.

**Rule for the designer:** don't add decorations, motifs or styles that come from neither source. Nothing from generic "Clueless merch" either: no yellow plaid, no 90s clip art. If an idea isn't in the pin references below, leave it out.

### Cher's computer: the original

<img src="references/cher-computer-closeup.jpg" width="480">
<img src="references/cher-computer-mismatch.jpg" width="480">

The first image is a close-up of the real screen from the film. The second shows the whole screen with the "MIS-MATCH!" banner; its greyscale and lime background were added by the magazine, so take colours from the first image only.

<img src="references/my-cher-stills/browse-then-dressed-sequence.jpg" width="320">

This third still is a sequence from the film: browsing a top and skirt, Cher at the computer in her room, then the finished outfit shown on a full-length photo of her with **AUTO DRESS** and **DRESS ME** buttons. <img src="references/my-cher-stills/plaid-set-browse-and-dressed.jpg" width="320">

This fourth still is the clearest view of the screen: the yellow plaid blazer and skirt browsed as a matching set (top) and the same outfit dressed on her (bottom). Use it for exact button positions, the title strip and the category strip.

My own stills are in `references/my-cher-stills/`. Read every image in that folder.

What to keep from it:
- **Layout:** a title strip at the top ("CHER'S WARDROBE", plus a field naming the collection, "FALL FASHIONS"). A centre column shows the **top above the bottom**. Patterned panels fill both sides, and a strip of category words runs along the bottom ("SHOES  JEWELRY  SCARVES  PANTYHOSE  UNDERWEAR  PANTS  SWEATERS  MORE").
- **Controls:** rewind, play and fast-forward buttons between the top and the bottom. A **BROWSE** button bottom left and a **DRESS ME** button bottom right. Both are chunky, bevelled and periwinkle blue.
- **Verdict:** a wide bevelled banner across the middle of the outfit, in pixel caps, reading **"MIS-MATCH!"**.
- **Type:** blocky pixel caps everywhere.
- **Touch:** she taps the screen with a finger, which suits a phone and an iPad perfectly.

How ours changes it:
- **Side panels:** the original has leopard print there. Ours uses the kiss-print pattern from my board. The structure stays the same.
- **Colours:** periwinkle and beige become cherry, blush and ink from my palette. The bevels, the pixel caps and the banner shape stay exactly like the original.
- **Category strip:** becomes TOPS · BOTTOMS · SHOES · ACCESSORIES, and jumps to that reel when tapped.
- **Collection field:** shows the active vibe, e.g. "DATE NIGHT" or "COLLEGE", instead of "FALL FASHIONS".

### Pin references

The actual pins are saved in the `moodboard/` folder next to this file. Look at every image before designing: match their colours, type and textures, not just the descriptions.

| Pin | Your pin | Where it goes in the app |
|---|---|---|
| <img src="moodboard/red-vinyl.jpg" width="140"> <img src="moodboard/black-red-vinyl.jpg" width="140"> <img src="moodboard/pink-heart-vinyl.jpg" width="140"> | Red, black and pink vinyl | Spins while "Dress me" shuffles the outfit. Pink record on light screens, black-and-red on dark. |
| <img src="moodboard/love-sick-neon.jpg" width="140"> <img src="moodboard/glitch-neon-spider.jpg" width="140"> | "love sick" neon sign, glitchy neon logo | MATCH! glows in the sign's violet and MIS-MATCH! flickers in its orange-red, with a quick glitch, like these two |
| <img src="moodboard/music-player-collage.jpg" width="140"> <img src="moodboard/music-card-collage-red.jpg" width="140"> | Music player and song-card collages | The rewind, play and forward buttons under each reel look like a music player. The item detail card looks like a "now playing" card, with the piece as the cover art. |
| <img src="moodboard/vogue-red-lips.jpg" width="140"> | Vogue red-lips covers | Saved looks as magazine covers; the app name styled as a masthead |
| <img src="moodboard/newspaper-life-is-better-in-pink.jpg" width="140"> | "The New York Press" pink newspaper | A third cover style for saved looks: a newspaper front page with a big serif headline, e.g. "Life is better in this fit" |
| <img src="moodboard/album-poster-red.jpg" width="140"> <img src="moodboard/album-poster-pink.jpg" width="140"> <img src="moodboard/poster-hardstone-tracklist.jpg" width="140"> <img src="moodboard/poster-bw-tracklist.jpg" width="140"> <img src="moodboard/album-tracklist.jpg" width="140"> | Album posters with tracklists | Saved looks as album covers, with your pieces listed like a tracklist. Also the source for the condensed poster type, grain and photocopy texture. |
| <img src="moodboard/poster-big-serif-overlap.jpg" width="140"> <img src="moodboard/poster-pink-blur-type.jpg" width="140"> | Big serif type over photos, blurred pink type | Big headings: huge serif words overlapping the outfit, sometimes blurred in pink, e.g. on the Looks screen and the boot screen |
| <img src="moodboard/clipped-photo-wall.jpg" width="140"> | White wire grid with Polaroids and hanging dried flowers | Wardrobe on the MacBook Air: your clothes as Polaroids clipped to a white wire grid, with dried flowers hanging below |
| <img src="moodboard/butterfly-collage.jpg" width="140"> | Butterfly-shaped corkboard covered in pinned flyers | Empty closet: an empty dark butterfly corkboard where your first pieces get pinned |
| <img src="moodboard/kiss-print.jpg" width="140"> <img src="moodboard/red-lipstick-collage.jpg" width="140"> | Kiss prints and red lipstick | The kiss-print pattern behind the computer (the side panels). Lipstick and handwritten notes as small details. |
| <img src="moodboard/red-gingham-cherries-collage.jpg" width="140"> <img src="moodboard/pink-cherry-collage.jpg" width="140"> | Cherries, red gingham, pink cherry collage | Cherries as the app's little icon motif (favicon, loading dots, the lock on a reel). Red gingham as a texture on one or two surfaces, e.g. the tab bar. Sticky notes for notes on an item. |
| <img src="moodboard/comic-collage-pow.jpg" width="140"> | Comic collage | Comic speech bubbles and "POW"-style bursts for the fun moments, e.g. a MIS-MATCH burst. Use the style only, no comic characters. |
| <img src="moodboard/literally-just-a-girl.jpg" width="140"> <img src="moodboard/girls-just-wanna-have-fun.jpg" width="140"> <img src="moodboard/strawberry-daiquiri.jpg" width="140"> | Script posters | Small stickers and the app's voice ("literally just a girl") |
| <img src="moodboard/lilies.jpg" width="140"> <img src="moodboard/candles-blush-beauty.jpg" width="140"> <img src="moodboard/pink-beauty.jpg" width="140"> | Lilies, candles, blush beauty | The soft pink panels inside the screen |
| <img src="moodboard/affirmation-confidence.jpg" width="140"> <img src="moodboard/affirmation-solo-dates.jpg" width="140"> <img src="moodboard/champagne-serif-affirmation.jpg" width="140"> | Affirmation cards and serif quotes on photos | Titles for saved looks ("Solo date") and short serif lines over photos |
| <img src="moodboard/burgundy-luxury-collage.jpg" width="140"> <img src="moodboard/gossip-girl-limo.jpg" width="140"> | Dark burgundy luxury collage, Gossip Girl night out | The mood for dark mode: deep burgundy, gold and night-out glamour. Dark mode is optional for v1, but design the Closet screen in it too. |

### Make each reference look exactly like the pin

**This matters more than anything else in the brief.** When a pin is used, the screen element should look like that pin: the same materials, colours, details and finish. Something that just has the same idea isn't enough. Open each image and match it. If something can't be matched exactly, get as close as possible and note what's different.

Draw everything as original artwork in the style of the pin. Never use the actual photos, artist faces, album art, brand logos or comic characters.

**Spinning records** (`red-vinyl`, `black-red-vinyl`, `pink-heart-vinyl`)
- **Red record:** translucent cherry-red vinyl. You can see light through it, with a glossy highlight sweeping across. Fine concentric grooves, a small pale label with tiny curved text, and a silver tonearm with a black headshell on a silver turntable.
- **Black record:** glossy black vinyl with visible groove rings, a red label with red serif lettering, and a dark matte turntable.
- **Pink record:** a soft dusty-pink record with tiny dark hearts scattered across it, a cream label, and a chrome tonearm with a heart-shaped headshell.
- **All three:** they should feel physical. They spin at record speed with the highlight staying still while the grooves turn, and the tonearm lowers onto the record before it starts.

**Neon verdict** (`love-sick-neon`, `glitch-neon-spider`)
- Real neon tubes: rounded glass strokes with a white-hot core and a wide coloured glow bleeding onto a dark wall.
- MATCH uses the sign's violet tube colour. MIS-MATCH uses the orange-red script colour.
- The words keep the film's banner layout (wide, centred, pixel caps). Draw them as tubes, with the small dark gaps where neon letters connect.
- The glitch on MIS-MATCH copies the spider logo: RGB channels split into magenta, cyan and yellow, with jagged horizontal slices offset for a few frames.
- Optional: a strand of pink tinsel under the banner, as under the sign.

**Magazine cover** (`vogue-red-lips`)
- A tall black high-contrast serif masthead across the top, with tight letter spacing.
- Behind everything, a faded background of dense newspaper text.
- The outfit cut-outs sit where the lips are, with glossy, high-shine highlights.
- Small details: a barcode bottom right, a boxed "LIMITED EDITION" label, and a block of stacked, rotated serif letters bottom left.
- Red, black and newsprint grey only.

**Newspaper cover** (`newspaper-life-is-better-in-pink`)
- A pale pink newsprint page with a thin black frame.
- A blackletter-style masthead ("The New York Press" style; name it after me), a small ear box top left, a dateline under a rule, and a little barcode.
- A huge black italic serif headline over three or four lines, with the outfit overlapping it the way the pink heels do.
- A short body column in small serif under a subheading.

**Album cover with tracklist** (`album-poster-pink`, `album-poster-red`, `poster-hardstone-tracklist`, `poster-bw-tracklist`, `poster-big-serif-overlap`, `poster-pink-blur-type`)
- **Duotone photo:** one strong colour wash with crushed blacks, magenta-pink (Travis poster) or red-orange (Carti poster).
- **Logo type:** chrome or graffiti-style lettering at the top, or tall condensed serif caps.
- **Tracklist:** small, numbered and left-aligned in a narrow column ("1. White baby tee 2. Black mini…"). Add a tiny black-and-white advisory-style label in a corner; make our own wording, don't copy the real logo.
- **Black-and-white variant** (`poster-bw-tracklist`): high-contrast photocopy grain, a torn-paper border, a boxed tracklist on the right, and a small film-strip row along the bottom.
- **Big-serif variant:** huge serif words in cream behind and in front of the outfit, overlapping it (`poster-big-serif-overlap`). Or blurred hot-pink serif on black with a motion smear (`poster-pink-blur-type`).

**Music player controls and "now playing" card** (`music-player-collage`, `music-card-collage-red`, `album-tracklist`)
- Copy a phone music app's UI as it appears in these collages:
  - A rounded grey "Play" pill and a "Shuffle" pill.
  - A numbered track list with thin dividers.
  - A mini-player bar with rewind, pause and forward icons.
  - A tab bar along the bottom.
- Collaged on top: cream paper, ransom-note text strips (white type on black boxes), a strip of red tape with a white label, and a CD or vinyl peeking out.
- The "now playing" item card: a square cover (the clothing cut-out), a song-title line (the item name), an artist line (the category and vibe), a thin progress bar and the three controls.

**Kiss print and red lipstick** (`kiss-print`, `red-lipstick-collage`)
- Real lipstick prints, not drawn lip icons: deep brick-red marks with the cracked, streaky texture of real lips pressed on paper, the edges fading out.
- Packed close and overlapping at slight angles on cream paper.
- On the side panels they repeat as a seamless pattern.
- Small extras from the lipstick collage: a gold lipstick tube, a cursive handwritten note in red ink, and a torn book page.

**Wire grid Wardrobe** (`clipped-photo-wall`)
- A thin white metal wire grid with square cells, on a warm off-white wall.
- Each item is a white-bordered Polaroid (wider bottom margin) held with a tiny black binder clip.
- Fresh and dried flowers (pink gerberas, white daisies, small greenery) tucked into the grid. Dried flowers hang upside down below on thin threads at different lengths.

**Butterfly corkboard** (`butterfly-collage`)
- A butterfly-shaped board in very dark brown-burgundy felt or cork, mounted in a room corner.
- In the pin it's covered in flyers, tickets, stickers, small black-and-white prints and a gingerbread charm, pinned at casual angles.
- In the empty state the board is bare, with two or three pins waiting. As I add items, they pin onto it.

**Script posters** (`literally-just-a-girl`, `girls-just-wanna-have-fun`, `strawberry-daiquiri`)
- **"Literally just a girl" frame:** baby-pink background, a hand-drawn wavy ribbon border in deep red, a bow tied at the top centre, and a soft deep-red script. Use this frame for stickers and small cards.
- **"Girls just wanna have fun" type:** chunky rounded 70s bubble letters in bright pink on pale pink, tightly stacked.
- **Strawberry Daiquiri tin sign:** a vintage metal sign with rounded corners and rust worn into the edges. Small caps header "COCKTAIL" with a number ("003"), a recipe list in condensed caps, little four-point sparkle stars, then a pink script word over a bubble display word. Use this for the outfit "recipe" on the item or look detail ("1 white baby tee, 1 black mini…").

**Cherries, gingham and the pink collage** (`red-gingham-cherries-collage`, `pink-cherry-collage`)
- **Cherries:** two glossy dark-red cherries on a joined stem, with a white highlight dot on each.
- **Gingham:** deep red and maroon checks with soft edges, slightly worn.
- **Pink collage details:**
  - A pale yellow sticky note with handwriting.
  - A ring-pull can top.
  - Pink lip-gloss tubes.
  - A round sticker label.
  - Kiss marks in pink lipstick.
- Use these as small cut-outs, never as a busy background.

**Comic burst** (`comic-collage-pow`)
- Halftone dots, a thick black outline, a yellow jagged starburst with red block letters, and speech bubbles with black borders and slightly wobbly lettering.
- Used once at a time and quickly, e.g. on MIS-MATCH.

**Soft pink panels** (`lilies`, `candles-blush-beauty`, `pink-beauty`)
- **Light:** a soft natural window light, slightly hazy.
- **Colour:** creamy whites with blush pink and warm candlelight.
- **Feel:** a matte, powdery finish.
- **Glow:** the candle glow on the active reel is warm and amber, not neon.

**Serif affirmations** (`affirmation-confidence`, `affirmation-solo-dates`, `champagne-serif-affirmation`)
- **Cards:** an elegant, slightly quirky display serif in black caps or title case on textured cream paper, with plenty of space around it.
- **Over photos:** small cream serif in a stacked block, set over a dark, warm photo.

**Dark mode mood** (`burgundy-luxury-collage`, `gossip-girl-limo`)
- Deep wine and black, glossy like a car finish.
- Thin gold rules and small gold serif text.
- Night-city lights out of focus.
- Champagne-glass highlights.
- Warm, low lighting with rich shadows.

### Where this comes from (my two Pinterest boards)

Overview screenshots of both boards (the latest pins on each):

<img src="moodboard/board-overview-room-decor.jpg" width="480">
<img src="moodboard/board-overview-vision-board.jpg" width="480">

**Room Decor board.** This is the colour and attitude source.
- Cherry red, hot pink and black dominate.
- Rap and R&B album-cover posters with heavy condensed type, grain and collage (Travis Scott, Playboi Carti, Metro Boomin, Don Toliver).
- Vogue covers with red lips, red vinyl and records.
- A neon "love sick" sign: a violet broken-heart outline with orange-red script, and pink tinsel below.
- Script-type posters: "I'm literally just a girl", "Girls just wanna have fun", "Strawberry Daiquiri".
- A red kiss-print pattern, red lipstick and handwritten notes, Blair Waldorf, and magazine cut-outs pinned to the wall.
- Vinyl in three colours: cherry red, black with red, and pink with tiny hearts.
- Music-player and song-card collages: play buttons, progress bars, tracklists and red tape.
- Posters with tracklists, black-and-white photocopy grain, huge serif words overlapping photos, and blurred pink type.
- A pink newspaper front page ("The New York Press") with a big italic serif headline.
- Cherries, red gingham and a pink collage with lip gloss, Cherry Coke and sticky notes.
- Comic collage with "POW" bursts and speech bubbles, and a glitchy neon logo.
- A dark burgundy luxury collage (red car, Vogue, champagne, gold) and a Gossip Girl night-out mood.

**Vision Board 2025.** This is the softness and the "that girl" mood.
- Blush pink and neutral photos: lilies, candles, pink beauty products.
- Solo dates, travel (a plane window, a stadium concert, sky lanterns), and a laptop and city-view career life.
- Clean serif affirmation cards: "Confidence", "Solo Dates", "I got the job I wanted." Also short serif lines set over photos, like the champagne pin.

**How to mix them:** the Room Decor board sets the frame, palette and type (bold, red, poster-like). The Vision Board sets the softer surfaces: blush panels, the soft glow, the affirmation-card serif. Bold outside, soft inside. The burgundy collage sets the dark mode.

---

## 3. Visual system

### Colour (suggested; refine the exact values)

| Token | Use | Suggested |
|---|---|---|
| `cherry` | Main accent, title bars, the "Dress me" button | #C8102E |
| `blush` | Soft panels, screen background, cards | #F7C9D4 |
| `hot-pink` | Neon glow, highlights, active state | #FF4F9A |
| `ink` | Text, outlines, desktop background | #151014 |
| `paper` | Collage paper behind cut-outs | an off-white with slight pink |
| `chrome` | Retro window frame and bevels | a cool silver-grey |
| `burgundy` | Dark mode background and deep panels, from the burgundy luxury collage | a deep wine red |
| `gold` | Small luxe details in dark mode only: a thin rule, the record label, a masthead underline | a muted antique gold |
| `newsprint` | Background of the newspaper cover style | a pale pink newsprint |
| `neon-violet` / `neon-red` | Verdict neon, taken from the "love sick" sign. MATCH glows violet (the heart tube), MIS-MATCH flickers orange-red (the script tube). | sample both from the pin |

Light and dark: light mode is blush and cherry (the pink pins). Dark mode is black, cherry red and silver chrome (the black-and-red vinyl). Never burgundy, never gold or yellow, in dark mode. Design the Closet screen in both. The rest of the screens can be light only for v1.

### Type (three roles)

- **System / screen:** a pixel or bitmap face for anything the "computer" says: labels, reel names, the verdict, counters. For example VT323 or Pixelify Sans.
- **Display:** a high-contrast fashion serif for the Vogue-masthead and newspaper-headline moments, such as the app name and saved-look titles. Use it huge and overlapping photos, like the "not like us" poster, and sometimes motion-blurred in pink, like the "deja vu" poster. Its italic is for newspaper headlines. For example Bodoni Moda or Playfair Display.
- **Poster accents:** a heavy condensed sans for album-cover-style labels and big verdict words. For example Anton or Bebas Neue. Optionally, one script face for small "literally just a girl"-style stickers.

Use fonts from Google Fonts only (that's all the build can load).

### Texture and modern elements

- Film grain across the background, like the album posters.
- Clothes shown as **magazine cut-outs**, like the collage posters: a thin white edge and a soft shadow.
- Desktop background: a cherry or ink wall with the kiss-print pattern and a few collage scraps (torn paper, tape). Draw these as original shapes. Don't use the actual posters or artist photos.
- Neon glow in the "love sick" sign's violet and orange-red on the verdict, and a softer version on the "Dress me" button.
- The computer's bevelled buttons stay true to Cher's machine. They get press animations, but not a modern restyle.
- Black-and-white photocopy grain on album-cover elements, like the tracklist posters.
- Red tape strips holding cut-outs and cards in place, like the music-player collage.
- Cherries as the app's small icon: favicon, loading dots, the lock on a reel.
- Red gingham as a texture on one or two surfaces only, e.g. the tab bar.
- Sticky notes for any note I write on an item.
- Comic speech bubbles and "POW"-style bursts for a few fun moments. Use the style only, no comic characters.

---

## 4. Photos of my clothes

- I shoot each piece flat on the floor against a plain background, one item per photo.
- The app removes the background, so every piece shows as a clean cut-out.
- Design for real, slightly imperfect photos: different sizes, a bit of shadow, odd crops.
- **Pieces must look right stacked:** top over bottom, shoes underneath, the accessory floating to the side. Each reel needs a fixed frame that each item scales into, so a cropped tee and a maxi skirt both sit nicely.

---

## 5. Screens

### 5.1 Boot screen (first open, about 1.5 seconds)
- A short retro boot sequence on the kiss-print background: the app name as a Vogue-style masthead, a pixel progress bar, and a red record spinning up.
- Skippable on tap. Shown in full once a day at most.

### 5.2 Closet: the main screen

**The heart of the app. Design this one first and in the most detail.**

Build this screen on the original's layout (see "Cher's computer: the original" above): a title strip, an outfit column in the centre, patterned side panels where the screen is wide enough, BROWSE and DRESS ME buttons, and the category strip at the bottom. On the phone the side panels shrink to thin borders.

The window holds four stacked reels:

1. **Tops**
2. **Bottoms** (skirts and jeans)
3. **Shoes**
4. **Accessories** (bangles, earrings, necklaces and hair clips)

**How accessories work in an outfit:** an outfit can wear one of each accessory type at once, e.g. earrings + a necklace + bangles + a hair clip. The accessories reel has four small tabs (BANGLES · EARRINGS · NECKLACE · HAIR CLIP). Each tab flips through its own items and can be set to "none". The chosen ones sit in their natural places around the outfit: the hair clip near the top, earrings and necklace by the neckline, bangles by the wrist. They're shown smaller than the clothes.

**Bottoms:** one reel holds both skirts and jeans. A small toggle (ALL · SKIRTS · JEANS) narrows what it flips through.

Each reel:
- Swipe left or right on phone and iPad; arrow buttons and keyboard arrows on desktop.
- Rewind, play and fast-forward buttons, as on Cher's screen, styled like a music player's controls (from the music-player collages). Play opens the item's detail card.
- A small pixel counter such as `03 / 14`, shown like a track number.
- A lock toggle. A locked piece stays put when I hit "Dress me".
- A "skip" state (none), e.g. no accessory today.

Below the reels:
- **Dress me**: a red record spins while all unlocked reels shuffle, then lands on a combination.
- **Verdict**: **MATCH!** or **MIS-MATCH!** appears after each change in the film's banner shape, lit like the "love sick" neon sign. MIS-MATCH! also gets a quick glitch, like the neon spider logo, and can pop with a small comic "POW" burst.
- **Save look**: a heart button with a cherry charm.
- **AUTO DRESS**: a bevelled button, as on Cher's screen, that shows the current outfit on a full-length photo of me (see 5.7).

**Phone layout (iPhone 17, 402pt wide):**

```
┌──────────────────────────────┐
│ ANUSHKA'S WARDROBE  [DATE NIGHT]│  ← title strip + vibe field
├──────────────────────────────┤
│  TOPS        ◀◀  ▶  ▶▶ 03/14 🍒│  ← player controls, cherry lock
│        [ top cut-out ]       │
│  BOTTOMS     ◀◀  ▶  ▶▶ 05/09 🍒│
│       [ bottom cut-out ]     │
│  SHOES       ◀◀  ▶  ▶▶ 02/06 🍒│
│  ACC [BNGL·EAR·NECK·CLIP]  ◀◀▶▶│  ← accessory tabs
│       [ shoes ]  [ jewellery ]│
├──────────────────────────────┤
│        M A T C H !           │  ← verdict as a neon sign
│ [BROWSE] [AUTO DRESS] [DRESS ME]│  ← bevelled, like the film
│            [♥ SAVE]            │
├──────────────────────────────┤
│ TOPS·BOTTOMS·SHOES·ACC  │ MORE │  ← category strip
├──────────────────────────────┤
│ Closet │ Wardrobe │ Looks │ + │  ← tab bar, red gingham
└──────────────────────────────┘
```

- Everything fits in one screen on an iPhone without scrolling.
- Thumb-reachable: "Dress me" and the tab bar sit low.

**MacBook Air layout (1470 × 956):**
- The computer window sits in the centre of a "bedroom wall" with the kiss-print pattern and a few collage scraps.
- Inside the window: the outfit stack on the left (large), and a side panel on the right with the verdict, "Dress me", "Save", and a strip of thumbnails for the active reel so I can jump straight to an item.
- Optional: a second small window showing today's saved looks.

**iPad layout (10.2"):**
- **Portrait (810 × 1080):** the phone stack, larger, with room for the outfit to be shown big. The thumbnail strip for the active reel sits under the outfit, and the tab bar stays at the bottom.
- **Landscape (1080 × 810):** close to the desktop layout. The outfit on the left, the verdict, "Dress me" and thumbnails on the right, and a little kiss-print wall showing around the window.
- Touch targets stay finger-sized (no hover-only controls), since it's a touchscreen like the phone.

### 5.3 Category pages

Each category and subcategory gets its own page, so I can see everything of one kind at once:

| Category | Subcategories (each has its own page) |
|---|---|
| Tops | (none for now) |
| Bottoms | Skirts · Jeans |
| Shoes | (none for now) |
| Accessories | Bangles · Earrings · Necklaces · Hair clips |

Each page has:
- **A header in the poster style**, with the category name in huge serif type over a collage strip and a count, e.g. "EARRINGS · 12 pieces".
- **The items** in the same Polaroid / wire-grid style as the Wardrobe.
- **Subcategory tabs**, where a category has them (e.g. on Accessories: ALL · BANGLES · EARRINGS · NECKLACES · HAIR CLIPS).
- **An "add to this category" button**, which opens Add item with the category already picked.
- **"Dress me with this":** tap any item to send it to the Closet, locked into its reel.

**Getting there:**
- Tap a word on the category strip at the bottom of the Closet (TOPS · BOTTOMS · SHOES · ACCESSORIES, as on Cher's screen).
- Or use the Wardrobe filter chips.

**Accessories need their own look:**
- Jewellery is small, so the cards are smaller.
- Earrings show as a pair.
- Bangles can be shown as a stack.
- Accessories get a tighter grid than clothes, e.g. 3 columns on the phone instead of 2.

**Adding categories later:** design the category and subcategory pages so new subcategories (e.g. shorts or dresses later) fit as more tabs, with no redesign.

### 5.4 Wardrobe: everything I own
- A grid of cut-out items with filter chips: Tops, Skirts, Jeans, Shoes, Bangles, Earrings, Necklaces, Hair clips, plus colour.
- Tap an item to open its detail card, styled as a "now playing" card like the song-card collages. The piece is the cover art, the name is the song title, and the category and vibe sit where the artist and album would. It also shows colour, pattern, a sticky-note for notes, and edit and delete.
- Phone: 2 columns of Polaroid-style cards, each with a small black binder clip at the top.
- iPad: 3 columns in portrait, 4 in landscape, with the clip detail.
- MacBook Air: items as Polaroids clipped to a white wire grid, with dried flowers tucked in and hanging below, exactly like the wire-grid pin on my board.

### 5.5 Add an item (most used after Closet; must be quick)
1. Take a photo or pick one from the gallery.
2. Preview of the cut-out with the background removed, with retry if it went wrong.
3. Choose a category with four big buttons, then a subcategory where there is one: Bottoms → Skirts or Jeans; Accessories → Bangles, Earrings, Necklaces or Hair clips. Jewellery photos are small, so let me crop in close before the cut-out.
4. Colour: auto-suggested from the photo, with tap to change. Pattern: solid, stripes, plaid, print, denim.
5. Optional name and vibe tag, then Save.

- Phone: full-screen steps with a progress bar styled as a pixel loading bar.
- iPad: the phone steps inside a centred dialog window, and picking several photos from the gallery at once.
- MacBook Air: one dialog window with drag-and-drop for several photos at once.
- I'll be adding a lot at first, so design an "add another" loop after saving.

### 5.6 Saved looks (lookbook)
- Each saved outfit becomes a cover, and I pick the style when saving:
  - **Magazine cover:** a Vogue-style masthead, the outfit in the middle, and a title in the affirmation-card serif ("Solo date", "Monday office").
  - **Album cover:** condensed poster type with photocopy grain, and the pieces listed as a tracklist, like the Hardstone and black-and-white tracklist posters.
  - **Newspaper front page:** pink newsprint, a masthead and a big italic serif headline about the look, like "The New York Press" pin.
- Phone: a vertical feed or 2-column grid. iPad: 3–4 covers per row. MacBook Air: a wall of covers.
- Tap a look to load it back into the Closet.

### 5.7 AUTO DRESS: the outfit on me

**This is the last frame of my Cher stills** (`references/my-cher-stills/plaid-set-browse-and-dressed.jpg`, bottom half). The outfit appears on a full-length photo of her, in the centre column between the patterned side panels, with **AUTO DRESS** bottom left and **DRESS ME** bottom right. Copy that frame's layout exactly, with my photo and my palette.

What the page shows:
- My full-length photo standing in the centre column, wearing the current outfit: top, bottoms, shoes and any accessories worn.
- The kiss-print side panels, the title strip with the vibe field, and the category strip, the same as the Closet.
- The verdict (MATCH! / MIS-MATCH!) over the photo, as on the Closet.
- Buttons: **BACK TO CLOSET**, **DRESS ME** (shuffle again, seen on me), and **SAVE LOOK**.
- Flipping still works here: swipe on the top half of my body to change the top and the lower half to change the bottoms, or use the reel controls tucked under the photo.

How the outfit gets onto my photo is a **build decision for later**. Design it so the clothes look like they're on me, either as clean cut-outs placed on my body like Cher's screen or as a realistic picture. Show a loading state too ("Getting you dressed…" with the record spinning) in case it takes a few seconds.

**No photo yet:** if I haven't uploaded my photo, AUTO DRESS opens the photo setup (5.8) instead.

### 5.8 My photo (setup, from Settings)

A short guided screen for uploading or replacing the photo AUTO DRESS uses.

- **A how-to card** with a simple outline figure showing the pose:
  - Full length, head to feet, facing the camera, standing straight.
  - A plain wall and good, even light.
  - Fitted, plain clothes (e.g. a tank top and leggings).
  - Arms slightly away from the body.
  - The phone at waist height, using a timer or a friend.
- **Take a photo or choose one**, then a preview of me cut out from the background, with "Use this photo" and "Try again".
- **A note that the photo stays private**, behind the unlock screen like the rest of my closet.
- **Replace or remove** the photo at any time.

### 5.9 Empty and edge states
- **Empty closet** (first run): an empty dark butterfly-shaped corkboard, like the one on my board, inviting me to pin my first piece.
- **A reel with one item:** arrows disabled.
- **No accessories yet:** that reel shows a small "add one" script sticker instead of a blank.
- **An empty category page** (e.g. no hair clips yet): the poster header stays, with a script sticker inviting me to add the first one.
- **Upload or cut-out failed:** a plain message saying what went wrong and how to retry.

---

## 6. Motion

Pick a few strong moments rather than animating everything:
- **Reel change:** a quick flip, like Cher scrolling through her clothes on the computer.
- **Dress me:** a record spins while the reels shuffle (pink with hearts in light mode, black with red in dark mode), then the reels stop one after another, top to bottom.
- **Verdict:** the neon sign flickers on. MATCH glows steady violet, MIS-MATCH buzzes, flickers orange-red and glitches for a split second.
- **Save look:** the outfit drops onto a magazine or album cover, held on with a strip of red tape, then moves to the Looks tab.
- **Boot screen:** a pixel progress bar and the record spinning up.
- Respect "reduce motion": swap these for simple fades.

---

## 7. Voice and copy

Short, playful, a bit sassy, in the voice of the script posters on my board. Examples:

- Verdict: "MATCH!" / "MIS-MATCH!" (hyphenated, like the film)
- Script stickers: "literally just a girl", "girls just wanna have fun"
- Empty closet: "Your closet is giving… nothing. Add your first piece."
- Dress me button: "Dress me"
- Save: "Saved to Looks"
- Error: "Couldn't cut that one out. Try a photo with more floor around the item."

---

## 8. Every page and every size

This is the full list of pages the app needs (25 in total). Design each one at every size marked ●. A ○ means that page, or that state, only needs one example frame there; the build will follow the same pattern.

**Frame sizes**

| Device | Frame | Notes |
|---|---|---|
| iPhone 17 | 402 × 874 | Portrait only. Keep clear of the Dynamic Island (top) and the home indicator (bottom). |
| iPad 9th gen 10.2", portrait | 810 × 1080 | Has a home button, so no notch or home-bar area. |
| iPad 9th gen 10.2", landscape | 1080 × 810 | |
| MacBook Air 13.6" | 1470 × 956 | Visible page about 1470 × 860 inside the browser. |

**Pages**

| # | Page | States to show | iPhone | iPad portrait | iPad landscape | MacBook Air |
|---|---|---|:-:|:-:|:-:|:-:|
| 1 | **Boot screen** | Loading (record spinning up) | ● | ○ | ○ | ● |
| 2 | **Unlock** | Passcode or Face ID prompt, so only I can open my closet (it's online so my devices sync) | ● | ○ | ○ | ● |
| 3 | **Closet** (main) | Default · Dress me spinning · MATCH! · MIS-MATCH! · a reel locked · accessories worn (earrings, necklace, bangles, hair clip) · Bottoms toggled to Skirts | ● all | ● | ● | ● |
| 4 | **Closet, dark mode** | Default · MATCH! · MIS-MATCH! | ● | ○ | ○ | ● |
| 5 | **Wardrobe** (everything) | All items · filtered (e.g. Earrings) · colour filter open | ● | ● | ● | ● |
| 6 | **Category page: Tops** | Full | ● | ○ | ○ | ○ |
| 7 | **Category page: Bottoms** | ALL · SKIRTS · JEANS tabs | ● | ● | ○ | ● |
| 8 | **Category page: Shoes** | Full | ● | ○ | ○ | ○ |
| 9 | **Category page: Accessories** | ALL · BANGLES · EARRINGS · NECKLACES · HAIR CLIPS tabs (show ALL and EARRINGS) | ● | ● | ○ | ● |
| 10 | **Item detail** ("now playing" card) | View · edit · delete confirmation · outfit "recipe" card | ● | ● | ○ | ● |
| 11 | **Add item: choose photo** | Camera or gallery; several at once on iPad and Mac (drag and drop on Mac) | ● | ● | ○ | ● |
| 12 | **Add item: cut-out preview** | Success · cut-out failed (retry) · crop in close for jewellery | ● | ○ | ○ | ○ |
| 13 | **Add item: category and subcategory** | Four big buttons, then subcategory | ● | ○ | ○ | ○ |
| 14 | **Add item: colour, pattern, name, vibe** | Auto colour suggested | ● | ○ | ○ | ○ |
| 15 | **Add item: saved** | "Saved" with an "add another" button | ● | ○ | ○ | ● |
| 16 | **Save look** | Pick a cover style (magazine · album · newspaper) and a title | ● | ● | ○ | ● |
| 17 | **Saved looks** (lookbook) | A wall of mixed covers | ● | ● | ● | ● |
| 18 | **Look detail** | Full cover in each style · album tracklist "back" · "wear this again" loads it into the Closet | ● | ● | ○ | ● |
| 19 | **Empty closet** (first run) | Bare butterfly corkboard | ● | ○ | ○ | ● |
| 20 | **Empty category page** | E.g. no hair clips yet | ● | ○ | ○ | ○ |
| 21 | **No saved looks yet** | Empty lookbook | ● | ○ | ○ | ○ |
| 22 | **Settings** (small) | Light/dark mode, my vibe tags (add, rename, remove), my photo, sign out | ● | ○ | ○ | ● |
| 23 | **Errors** | Couldn't save (offline) · couldn't sync · photo too large | ● | ○ | ○ | ○ |
| 24 | **AUTO DRESS** (outfit on me) | Dressed in the current outfit · MATCH! · MIS-MATCH! · getting dressed (loading) · accessories worn | ● | ● | ● | ● |
| 25 | **My photo setup** | How-to card · preview with "Use this photo" / "Try again" · photo saved | ● | ○ | ○ | ● |

**Navigation (show how it works on each device)**
- **iPhone:** a bottom tab bar: Closet · Wardrobe · Looks · + (add). Category pages open from the Closet's category strip or the Wardrobe chips. Settings sits behind a small icon in the title strip.
- **iPad:** the same tab bar in portrait. In landscape the tabs can move to a slim side rail.
- **MacBook Air:** the computer window's own menu along the title strip (Closet · Wardrobe · Looks · Add), like an old desktop app. Category pages open as the window's content. Keyboard: arrows flip the active reel, Space runs Dress me, S saves the look.

**Also hand back**

1. **A component sheet:** window chrome, title bar, bevelled buttons (default, pressed, disabled), reel with lock, neon verdict sign, AUTO DRESS button and the dressed-on-me frame, pose guide figure, filter chips, subcategory tabs, tab bar and side rail, magazine cut-out treatment, magazine, album and newspaper cover cards, "now playing" item card, music-player reel controls, Polaroid and binder clip, wire grid, spinning records (pink and black), cherry icons, red tape, sticky note, comic burst.
2. **Tokens:** final colours (light and dark), type scale for each device, spacing, radii, shadows and the grain or texture approach, so the build can match exactly.
3. **A short prototype** linking the main flow: boot → Closet → Dress me → MATCH → AUTO DRESS → Save look → Looks.

Use placeholder cut-outs that look like real floor photos: a tee, a top, jeans, a mini skirt, sneakers, heels, a pair of earrings, a necklace, a stack of bangles and a hair clip.

---

## 9. Not in v1

- Weather or calendar-based suggestions.
- Sharing looks with friends.
- Shopping links.
- Multiple users or accounts.

## 10. Build notes (for after design, not for Claude Design)

- Deploy on Netlify, like my other projects.
- Items I add on my phone must also show on the iPad and desktop. That means the build needs online storage for photos and items, not just the browser's memory. We'll pick the storage at build time.
- Background removal runs when I upload a photo.
- MATCH and MISMATCH rules will be my own, decided at build time (e.g. neutrals go with anything, two loud prints clash).
