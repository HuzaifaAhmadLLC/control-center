# Street Drop: prompt

Copy everything below the line into Claude Code, Codex, Fable or Cursor, opened in an empty folder. Fill the three
lines at the top, or leave them as they are and the agent will build the OFFFORM® demo exactly.

---

Build me a "Street Drop" fashion store page. It is one HTML file with plain CSS and vanilla JavaScript (no libraries,
no build step), described in full below.

```
BRAND:     [YOUR BRAND NAME]            (default: OFFFORM®)
LOOKS:     [ATTACH YOUR PRODUCT PHOTOS] (full-length cut-outs on a transparent background; default: the 10 looks below)
HERO FILM: [ATTACH A VIDEO]             (16:9; default: the film below)
```

How to use my inputs:
- If I give a brand name, use it everywhere the spec says "OFFFORM". Set the wordmark in a heavy extended grotesque
  as an SVG and keep the same mask technique, sizes and positions.
- If I attach photos, use them in place of the looks and write matching names, prices and copy in the same tone.
  Keep the 40-figure wall by repeating my looks.
- If I attach a film, scrub it the same way and keep every timing. Only adjust the clap frames to my footage.
- Change nothing else. Recreate every other value, string and behaviour exactly as written.

Work like this. Keep messages short. Ask me only what you cannot work out yourself, then build it, open it in a
browser and check the hero scroll, the draggable wall and the product view before you say it is done.

---

# Street Drop — scroll-scrubbed fashion film hero, draggable look wall and fly-open product view under a CRT screen

Build a streetwear drop site as a single HTML page with plain CSS and vanilla JavaScript modules (no libraries, no build step). It has four parts: (1) a pinned full-screen hero whose film is scrubbed frame by frame by scroll while a giant wordmark shrinks, rises and is "clapped" shut between the model's hands; (2) a cream archive wall of 40 standing model cut-outs that slides up over the hero — every row and every column can be dragged and wraps around endlessly with motion blur; (3) a product view where the clicked figure flies from its grid place to a large stage while a white panel slides in; (4) a white spec-sheet footer. The whole page sits under a fixed CRT-screen overlay (dot mask, vignette, grain). The brand is the invented label "OFFFORM®". Recreate every value, string and asset below exactly.

## 1. Font, colour tokens, unit system

- One typeface: **Inter variable** (weights 100–900), loaded as a single woff2 and registered under the family name "Inter OF": https://cdn.jsdelivr.net/npm/@fontsource-variable/inter@5.3.0/files/inter-latin-wght-normal.woff2 (font-display swap; preload it). Fallbacks "Helvetica Neue", Arial, sans-serif. Body weight 400, antialiased, text-rendering geometricPrecision.
- Colours: bar / paper white `#ffffff`; cream `#f7f3e6` (page background, archive wall, product ground, hero text colour); ink `#141515`; hero ground `#0b0d10`; hero film dim overlay black at 14 %; rule lines ink at 16 %; contact shadow ink at 20 %; hover tag ground `#fdfdfc`, tag ink `#262727`; footer type `#222322`, soft type `#343533`, placeholder `#666764`; legal strip type `#ecede9`.
- **Unit `u` = viewport width / 1440.** Almost every desktop dimension below is given in `u` (written as e.g. "64u") so the whole layout scales with the window like an artboard 1440 wide.
- Type sizes (each is max(minimum px, n·u)): hero nav max(12px, 17u); hero micro labels max(10px, 14u); hero link max(12px, 17.5u); fixed bar max(12px, 14u); hover tag max(9px, 8.6u); manifesto max(10px, 13u); footer titles and lists max(9px, 10.4u); legal max(9px, 9.2u); legal links max(8.2px, 8.2u).
- Letter-spacing: tagline 0.117em; drop label 0.138em; manifesto 0.005em; footer titles 0.029em; footer lists 0.03em; legal 0.083em.
- Rule thickness max(1px, 1.5u). Screen height token = max(560px, 100svh). Fixed bar height max(44px, 52u); bar wordmark width max(112px, 144u).
- Easings: out-expo cubic-bezier(0.16, 1, 0.3, 1); out cubic-bezier(0.22, 0.8, 0.3, 1); symmetric cubic-bezier(0.45, 0, 0.55, 1); product cubic-bezier(0.76, 0, 0.24, 1).
- html and body clip horizontal overflow and disable overscroll bounce. Links inherit colour, no underline. Focus-visible outline 1px solid currentColor, offset 4px. Page title "OFFFORM® — Drop 001"; meta description "OFFFORM. Uniform for the undefined. Drop 001, 2026."

## 2. Assets

- **Hero poster (first frame of the film), 1920 × 1080:** https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/272ffdc3-f3f9-4f09-b52e-c1e7560f1674.webp — a blonde woman in white wraparound sunglasses sticks out her tongue and reaches both open hands toward the camera, silver rings on her fingers, blue sky behind her. Preload it.
- **Hero film, 1920 × 1080, 24 fps, 121 frames (about 5 s), muted:** https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/a19d2de7-d7fa-46d0-a512-c09ac6ed1475.mp4 — starting on the poster frame, her hands pull back and clap together in front of her (around frames 30–36), then the camera pulls far back into a round fisheye view with black corners, her standing with hands pressed together in a car park under a blue sky.
- **Wordmark** — a custom heavy extended grotesque drawing of "OFFFORM" with a registered mark, aspect ratio 2729 : 416. It is used four times (hero, fixed bar, footer, product view) as a CSS mask over a block filled with the current text colour, so it takes the colour of its context. Use exactly this vector:

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="81 82 2729 416">
    <path fill-rule="evenodd" d="M330 82C451 82 525 145 525 245C525 389 421 497 285 497C161 497 81 422 81 313C81 181 190 82 330 82ZM318 147C390 147 434 188 434 256C434 355 371 422 288 422C214 422 171 378 171 308C171 214 232 147 318 147Z"/>
    <path d="M540 89H829L826 159H611L608 266H815L813 336H603L593 493H504Z"/>
    <path d="M838 89H1145L1143 158H918L916 264H1137L1135 334H915L913 493H815Z"/>
    <path d="M1155 89H1445L1442 158H1231L1229 262H1440V332H1228L1224 494H1141Z"/>
    <path fill-rule="evenodd" d="M1631 83C1767 83 1861 169 1861 292C1861 414 1766 497 1634 497C1503 497 1414 416 1414 292C1414 170 1501 83 1631 83ZM1632 145C1712 145 1768 204 1768 290C1768 375 1713 431 1635 431C1558 431 1505 375 1505 290C1505 204 1556 145 1632 145Z"/>
    <path fill-rule="evenodd" d="M1865 89H2128C2205 90 2246 134 2246 205C2246 268 2206 307 2135 317C2170 326 2191 348 2214 377L2302 493H2177L2085 367C2066 342 2056 336 2035 336L1947 338V493H1861ZM1947 156L2090 155C2135 156 2156 178 2156 209C2156 243 2132 263 2090 264L1947 266Z"/>
    <path d="M2246 89H2415L2491 342L2565 89H2690L2802 494H2697L2632 172L2556 494H2456L2338 165L2360 494H2268Z"/>
    <path fill-rule="evenodd" d="M2765 89a45 45 0 1 1 0 90a45 45 0 1 1 0-90ZM2765 97a37 37 0 1 0 0 74a37 37 0 1 0 0-74Z"/>
    <path fill-rule="evenodd" d="M2750 112H2769C2779 112 2785 117 2785 125C2785 131 2781 135 2776 137L2787 156H2777L2768 139H2759V156H2750ZM2759 120V132H2768C2773 132 2776 130 2776 126C2776 122 2773 120 2768 120Z"/>
</svg>
```

- **Ten looks**, each a full-length standing model photographed on transparent background (webp), in three files. All 30 URLs are listed in section 6 with the product copy.
- CRT dot mask: a 6 × 6 px PNG tile (data URI) — `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAGCAIAAABvrngfAAAAFklEQVR42mP439MDRD1IFAM1hUIwAACCu0SbOMNBgAAAAABJRU5ErkJggg==`.
- Grain: an inline SVG data URI, 240 × 240, fractalNoise turbulence baseFrequency 0.9, 3 octaves, stitched tiles, colour matrix that copies the red channel into R, G and B with full alpha.

## 3. CRT overlay (fixed, above everything, pointer-events none, hidden in print)

Three fixed full-viewport layers:
1. **Glass** (z 48): inset −3 % on every side, the dot-mask tile repeated at 3.04px × 3.04px, rotated 0.15°, mix-blend-mode multiply, opacity 0.58.
2. **Lens** (z 49): three stacked gradients — an elliptical glare (46 % × 30 % at 28 % 14 %) of white at 7.5 % fading to transparent; a radial vignette (120 % × 95 % at 50 % 46 %) transparent until 58 % then `rgb(0 0 18 / 0.34)` at 100 %; a 118° linear sheen of white at 3 % fading to transparent by 34 %.
3. **Grain** (z 50): the noise SVG tiled, mix-blend-mode overlay, opacity 0.5.

## 4. Hero (pinned, scroll-scrubbed)

**Structure.** A tall scroll track contains a sticky hero (top 0, height = screen token, overflow clipped, background `#0b0d10`, text cream, z 1). The track's height is set by script to (3.85 + 1) × hero height — the hero stays pinned for 3.85 screen-heights of scroll. (Fallback before script: 485svh; with reduced motion: 2 screens and no scrubbing.)

**Film box.** Inside the hero an absolutely positioned 16:9 box, horizontally centred: height ph = max(56.25vw, hero height), width ph × 16/9. It is lifted so the model's chin clears the wordmark: chin = ph × 0.635 + 12px; wordmark top = hero height − wordmark gap − wordmark height; lift = clamp(0, chin − wordmark top, ph − hero height); box top = −lift. Poster image and video both fill the box (object-fit cover, transform-origin 50 % 55 %). The video starts at opacity 0 and becomes opacity 1 the moment it is ready (no fade). A black 14 % overlay covers the film.

**Text on the film** (all absolutely positioned, no wrapping, z 1):
- Nav, vertically centred on y = 64u, left 61.5u, flex row gap 45.5u, nav size, line-height 1.2: "Shop", "Collections", "About", "Bag (0)".
- Tagline, top 43.5u, right 46u, uppercase micro size, tracking 0.117em, line-height 18/14, two lines: "Uniform for" / "the undefined".
- Drop label, left 51u, centred on the line 53u above the wordmark top, uppercase micro size, tracking 0.138em: "Drop 001 — 2026".
- Link, right 46u, bottom edge 37.5u above the wordmark top: "Explore the drop" followed by a small up-right arrow icon (11.5u wide, stroke 1.5, a diagonal line with an arrowhead corner), spaced apart across a min-width of 159u, gap 10u, padding-bottom 8u, bottom border of rule thickness in the text colour, link size.
- **Giant wordmark**, cream, left 40.5u, width 1364.5u (height 207.5u), its bottom at "wordmark gap" above the hero bottom, where gap = clamp(24u, hero height − 948.5u, 75.5u). It carries the page's h1 (visually hidden text "OFFFORM®").

**Scroll story.** Let s = scroll position / hero height, clamped 0…3.85. A spring (stiffness 26, damping 10, integrated at fixed 1/240 s steps, at most 0.25 s per frame, rest threshold 0.0005) chases s; its output is additionally clamped to within ±0.55 of the raw scroll so it can never lag far. The spring value is the "story" position.
- **Story → film frame** through a monotone cubic Hermite curve over the points (0 → frame 0), (0.75 → 29), (1.10 → 36), (1.75 → 78), (2.25 → 120); tangents are harmonic means of neighbouring slopes, zero at the end. Past 2.25 the film holds on frame 120.
- **Frame-accurate scrubbing.** Download the whole mp4 with fetch into a Blob and play from an object URL so every seek is instant. Never play the video: set currentTime = (frame + 0.5) / 24, one seek at a time (wait for "seeked" before issuing the next), and track the frame actually on screen with requestVideoFrameCallback. If the video fails, keep the poster.
- **Text exit.** When raw scroll passes 0.05 screens the four text items leave: opacity 0, translateY −14px, blur 12px, over 0.7 s (opacity symmetric ease, transform and blur ease-out), staggered 0 / 70 / 140 / 210 ms (nav, tagline, drop, link), then hidden. Scrolling back above 0.03 screens brings them back over 1.1 s out-expo with the same stagger.
- **Wordmark rise.** From frame 0 to frame 29 (smoothstep), the wordmark moves from its big bottom position to a small position above the model's head and scales down about its own centre: end width = min(48 % of film width, 62 % of hero width, (room above the head) / (416/2729)); end centre x = hero centre; end centre y = film top + 9.5 % of film height, kept at least 20px from the top and 12px above the head line (head line = film top + 18.5 % of film height).
- **Clap.** From frame 30 to 36 the wordmark is clipped shut from both sides toward a seam at 53 % of the film width — exactly where the hands meet — using an inset clip whose left and right amounts are (progress^1.8) × the seam's position inside the wordmark (clamped 5–95 %). The clip progress is locked to the frame actually displayed so the hands and the wordmark stay in sync. At full close the wordmark is hidden.
- **Fixed bar.** Once the wordmark is hidden and the story is at least 0.2 screens past the clap point (story 1.10) the white bar slides in (it leaves again below 0.15 past).
- **Push-in.** From story 2.25 to 2.85 the poster and video scale up smoothly from 1 to 1.045.
- **Cover.** From story 2.85 to 3.85 (the last screen of the track) the archive wall slides up over the still-pinned hero.

## 5. Fixed bar

Fixed at the top, z 10, white, ink text, height = bar height, three-column grid (1fr auto 1fr), padding 0 60.5u 0 61.5u, bar text size. Left: "Shop", "Collections" (gap 36u). Centre: the wordmark in ink (bar wordmark width, 6px vertical padding, links to top). Right: "About", "Bag (0)". Links underline on hover (offset 0.3em).
- Hidden state: translated −101 % up and invisible; leaving takes 0.3 s symmetric ease.
- Entering: slides down in 0.46 s out-expo. The centre wordmark is wiped open from its middle — clip inset 0 50 % 0 50 % → 0 0 0 0 over 0.7 s out-expo after a 0.07 s delay (closes in 0.3 s).
- "Shop", "Collections" and "Explore the drop" smooth-scroll to the archive wall; "About" to the footer manifesto (offset by the bar height); the wordmark to the top.

## 6. Archive wall

**Section.** Cream, z 2, height = 1572u + bar height, pulled up by one screen (negative top margin) so it overlaps the end of the hero track, and sticky with top = min(0, 100svh − its height) so its bottom pins while the footer follows. The grid area starts below the bar height and clips overflow; nothing is selectable.

**Grid.** 5 rows × 8 columns of figures. Column centres at x = 106u + column × 174.7u; each figure is 265u tall (width auto from the image) and stands on a floor line at y = 305u + row × 308.5u (so top = floor − 265u). Initial arrangement by look number:

| row | col 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 2 | 3 | 4 | 9 | 5 | 8 | 6 |
| 2 | 3 | 7 | 6 | 10 | 8 | 1 | 4 | 9 |
| 3 | 10 | 8 | 9 | 5 | 2 | 7 | 6 | 3 |
| 4 | 2 | 5 | 7 | 1 | 6 | 10 | 9 | 4 |
| 5 | 1 | 3 | 8 | 2 | 5 | 4 | 7 | 10 |

Each figure is a button (aria-label "Name, price USD") showing the front image, with a soft contact shadow under the feet: an ellipse from 12 % to 88 % of the width, 8u tall, 3u below the feet, radial gradient of ink 20 % to transparent. Cursor grab (grabbing while dragging).

**Hover.** The front image is swapped instantly (no fade) for the half-turn image of the same look, centred on the figure, and a small tag appears beside it: background `#fdfdfc`, text `#262727`, uppercase, weight 450, tag size, line-height 1.35, min 142u × 36.5u, padding 5u 8.5u, two lines — the look name, then "price USD". The tag sits 16u right of the figure's centre line and 125u below its top (for the last column it flips to the left side). Half-turn images are loaded lazily after page load; hovering also preloads that look's large image.

**Drag any row or column.** Press on a figure and move more than 6px: the dominant direction picks the line — horizontal drags move that figure's whole row, vertical drags its whole column. While held, the line follows the pointer through a stiff spring (stiffness 300, damping 34.6); offset is measured in pitches (174.7u or 308.5u). The line wraps around endlessly: each figure has a hidden clone that is shown one full line-length away whenever the figure is within one pitch of the leading edge, so figures leaving one side re-enter from the other. On release, the throw velocity (from the last 100 ms of movement, capped at 14 pitches/s) projects the landing point by velocity × 0.22 s, rounded to a whole pitch, and a softer spring (stiffness 90, damping 18) settles there; the new order is then committed. Starting a drag on the other axis snaps any moving line home first.
- **Motion blur.** While a line moves, its figures get a directional Gaussian blur through an SVG filter (horizontal-only or vertical-only): blur radius = speed in px/s ÷ 230, capped at 8, and off below 0.6.
- While anything moves, hover swaps and the tag are suppressed; when it settles the tag returns for the figure under the pointer.
- Arrow keys on a focused figure shift its row or column by one. On touch, only horizontal drags are captured (vertical swipes scroll the page) and a tap opens the product.

**Click (no drag)** opens the product view for that look.

**The ten looks** (name, price, images, copy):

**Look 1 — Washed Graphic Tee — 160 USD** (front image intrinsic size 290 × 800)
- Front (grid): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/0d2f1e82-f59d-4f2f-ac44-7339d15f7646.webp
- Half-turn (grid hover, and the small image that flies open): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/d1a82f18-5bd5-40af-8822-6c26e17be2e5.webp
- Half-turn, large (swapped in once decoded on the product view): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/dd2f1057-8a2b-4679-b70b-a756335a6762.webp
- Description: An oversized washed-black T-shirt with a large faded graphic across the front. Shown with wide dark cargo trousers.
- Material: Heavyweight cotton jersey with a washed finish. Wash cold, inside out; do not iron the print.
- Fit: Oversized through the body, with dropped shoulders and wide elbow-length sleeves.
- Notes list: Faded front graphic, Washed black finish, Dropped shoulder, Wide crew neckline

**Look 2 — Technical Shell Jacket — 480 USD** (front image intrinsic size 265 × 800)
- Front (grid): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/c733b142-7f20-4ee8-a10c-15deed013393.webp
- Half-turn (grid hover, and the small image that flies open): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/6f1ae751-5b1d-4e04-b2d3-ddfefaefec3c.webp
- Half-turn, large (swapped in once decoded on the product view): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/b70fe05b-9cfd-401b-9f8e-f48aef054390.webp
- Description: A black zip-through shell with a stand-up hood and a small label on the chest. Shown with layered cargo trousers.
- Material: Lightweight technical nylon with a soft sheen. Wipe clean or wash cold; hang to dry.
- Fit: Roomy and slightly cropped, gathered at the hem and cuffs. Space for a layer underneath.
- Notes list: Full front zip, High hood and collar, Zipped side pockets, Gathered hem and cuffs

**Look 3 — Heavyweight Boxy Tee — 120 USD** (front image intrinsic size 263 × 800)
- Front (grid): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/babfe53e-b7c7-496c-9711-8760d257d7f6.webp
- Half-turn (grid hover, and the small image that flies open): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/6c7c0190-f800-4b67-9279-1ea5692b0304.webp
- Half-turn, large (swapped in once decoded on the product view): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/50f99ba0-7ca6-42b9-ae32-36389e7f11eb.webp
- Description: A plain off-white T-shirt cut long and wide. Shown with washed, ripped wide-leg jeans.
- Material: Dense cotton jersey with a dry hand feel. Wash cold with similar colours.
- Fit: Boxy and oversized, with dropped shoulders and a longer line over the hips.
- Notes list: Plain front, Ribbed crew neck, Dropped shoulder, Wide half sleeves

**Look 4 — Maxi Cargo Skirt — 290 USD** (front image intrinsic size 205 × 800)
- Front (grid): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/14e2b728-0a8d-4d4c-b62d-5a518eb5aaba.webp
- Half-turn (grid hover, and the small image that flies open): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/39d4d127-4582-4548-856d-0a4541c50378.webp
- Half-turn, large (swapped in once decoded on the product view): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/d5f848be-0786-4db2-a4d3-426718e4df86.webp
- Description: A long black skirt with a buttoned front placket and patch cargo pockets. Shown with a fitted brown long-sleeve top.
- Material: Midweight cotton twill. Wash cold, inside out; line dry.
- Fit: Sits at the waist and falls straight to the ankle, with an opening at the front.
- Notes list: Ankle length, Buttoned front, Cargo side pockets, Contrast trim at the pockets

**Look 5 — Distressed Denim Jacket — 420 USD** (front image intrinsic size 267 × 800)
- Front (grid): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/4eda0da4-d4c8-40d1-9c7f-f35c3cb4aef5.webp
- Half-turn (grid hover, and the small image that flies open): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/1bbd8cd9-2f05-4cff-b604-a3b2cbae42e0.webp
- Half-turn, large (swapped in once decoded on the product view): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/4c296dc9-40de-4747-af57-6c24d340fef3.webp
- Description: A light-blue denim jacket with heavy abrasion and frayed openings. Shown with matching shredded wide-leg jeans.
- Material: Rigid cotton denim, hand-distressed. Wash rarely, cold and inside out; fraying will develop.
- Fit: Boxy and cropped to the hip, with dropped shoulders and long sleeves.
- Notes list: Frayed, open abrasions, Two flap chest pockets, Button front, Every piece wears differently

**Look 6 — Coated Trench Coat — 690 USD** (front image intrinsic size 259 × 800)
- Front (grid): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/9ed8d5dc-6fef-4712-99fa-2f9fcfc8fdfb.webp
- Half-turn (grid hover, and the small image that flies open): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/005fffcb-e416-44aa-a45f-f497198882d1.webp
- Half-turn, large (swapped in once decoded on the product view): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/92c2008d-cda4-4ff9-ad55-fa99b0c7cb52.webp
- Description: A long black trench with a wide collar, worn open. Shown over a black shirt and wide grey trousers.
- Material: Coated woven fabric with a matte sheen. Wipe clean; do not tumble dry.
- Fit: Long and oversized, falling below the knee, with room through the shoulder and sleeve.
- Notes list: Below-knee length, Notched wide collar, Double-breasted front, Deep side pockets

**Look 7 — Cropped Rib Tank — 90 USD** (front image intrinsic size 203 × 800)
- Front (grid): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/8d781b12-7799-4034-bf0d-4bde3d471996.webp
- Half-turn (grid hover, and the small image that flies open): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/205dee61-5181-4a46-930f-439c2ea18b82.webp
- Half-turn, large (swapped in once decoded on the product view): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/a093e684-4ee7-4b88-b80e-e732f647356c.webp
- Description: A white ribbed tank with a short hem and a worn tan panel at one side. Shown with wide pleated black trousers.
- Material: Stretch cotton rib. Wash cold; reshape and dry flat.
- Fit: Close to the body and cropped above the waist.
- Notes list: Cropped length, Fine rib, Distressed side panel, Round neckline

**Look 8 — Oversized Raw Hoodie — 240 USD** (front image intrinsic size 254 × 800)
- Front (grid): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/89ad9e4b-322c-4f9e-a021-c9fcb1f76ef3.webp
- Half-turn (grid hover, and the small image that flies open): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/bc65a1b4-afad-4b00-8e09-9121c31ddfb6.webp
- Half-turn, large (swapped in once decoded on the product view): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/0ae8f38a-5178-4292-b87f-70e0d97a987e.webp
- Description: A heather-grey hoodie with a deep hood and a front pocket. Shown with long black cargo shorts.
- Material: Heavy loopback cotton fleece, raw finish. Wash cold, inside out; dry flat.
- Fit: Oversized and wide, with dropped shoulders and a gathered hem.
- Notes list: Deep hood with drawcords, Front pouch pocket, Ribbed cuffs, Drawcord hem

**Look 9 — Cropped Nylon Bomber — 390 USD** (front image intrinsic size 234 × 800)
- Front (grid): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/62e03460-1ece-4670-87d7-efcc82803010.webp
- Half-turn (grid hover, and the small image that flies open): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/25374b7c-2612-4343-9de0-e21cf258832d.webp
- Half-turn, large (swapped in once decoded on the product view): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/3954921f-70a5-41d9-a3c9-f7472f18c687.webp
- Description: A short black bomber with a collar, a front zip and zipped details. Shown with a beige top, a mini skirt and tall boots.
- Material: Technical woven shell with a dry matte surface. Wipe clean or wash cold; hang to dry.
- Fit: Cropped above the waist with full sleeves and a gathered hem.
- Notes list: Cropped length, Two chest flaps, Zip on the sleeve, Elasticated hem

**Look 10 — Cream Cargo Shell — 460 USD** (front image intrinsic size 271 × 800)
- Front (grid): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/835d2cfc-8f84-460c-865d-9e5e0538636f.webp
- Half-turn (grid hover, and the small image that flies open): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/4bd7f365-385c-47e0-8014-9ec867cfcffc.webp
- Half-turn, large (swapped in once decoded on the product view): https://d2ol7oe51mr4n9.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/4f1dcfc2-98f8-4673-a6b0-40cc0576362d.webp
- Description: A cream hooded jacket covered in flap pockets. Shown with matching wide trousers and a cap.
- Material: Crisp technical cotton blend. Wash cold; dry away from direct heat.
- Fit: Oversized, with a high collar and generous sleeves. Layers easily.
- Notes list: Hood and high collar, Flap cargo pockets, Snap front, Tonal hardware

Shipping text for every look: "Delivery options, costs and return terms are not published yet. They will appear here before the store opens."

## 7. Product view (shared-element fly-open)

A fixed full-screen dialog (z 20, below the CRT layers). Opening locks page scroll and makes the page behind inert.
- **Ground:** cream, fades in linearly in 0.28 s (on close it fades out over the final 0.3 s of the 0.7 s close). The ink wordmark sits top-left at the panel padding, bar wordmark width.
- **Figure:** the clicked figure's half-turn image is placed at its final box and then transformed back onto the exact grid position and scale of the source figure (which is hidden meanwhile), then animated to identity over **0.85 s** with the product easing — so the model appears to fly out of the wall and grow. If the source was partly hidden under the bar or the footer, the same portion is clipped at the start and the clip opens during the flight. Final box on desktop: height 92 % of the viewport, top at 5 %, horizontally centred in the stage left of the panel, width limited to 90 % of the stage. When the large image has decoded it replaces the small one invisibly. A contact shadow under the feet (12–88 % wide, 3 % tall) fades in.
- **Panel:** white, right edge, full height, width clamp(380px, 33vw, 600px), padding clamp(20px, 2vw, 36px), 12px text, line-height 1.5, tracking 0.02em, scrolls internally. It slides in from the right over 0.85 s with the product easing (out in 0.7 s). Top to bottom:
  - Row: breadcrumb "Archive / {look name}" ("Archive" is a text button that closes) on the left; "BAG (0)" and a "CLOSE" text button on the right (uppercase, gap 20px).
  - Head (margin-top clamp(40px, 9vh, 88px), uppercase): look name at 19px weight 500, then "price USD" at 19px.
  - Size row (margin-top clamp(24px, 4.5vh, 40px)): five equal cells XS, S, M, L, XL, 44px tall, hairline rules above, below and between; hover underlines; the selected cell turns ink with white text.
  - "ADD TO BAG" button: full width, 46px tall, ink background, white uppercase text, 12px below the sizes. With no size selected it reads "Select a size" for 1.8 s and the size rules turn ink. With a size it increments every "Bag (n)" label on the page and reads "Added — size M" for 1.8 s.
  - Four accordion sections separated by hairlines (only one open at a time, the first open by default), each header a 44px numeral column plus an uppercase label: "I. Description", "II. Material", "III. Fit", "IV. Shipping & returns"; body text in soft type, max 44 characters wide, indented 44px.
  - Pinned to the bottom: the look's notes list, indented 44px.
- **Close** (Close, Archive, Escape, or browser Back — opening pushes a history entry): the figure flies back to its grid place in 0.7 s with the same easing, the panel slides out, then the source figure reappears.

## 8. Footer

Above the wall (z 3), uppercase.
- **White sheet**, 722u tall, laid out on the 1440 artboard. Six thin registration crosses (16u, 1px strokes) centred at (69.5, 71), (69.5, 359), (396.5, 359), (736.5, 359), (1104, 359), (69.5, 662).
- Manifesto at left 63.5u, first line centred on y = 104u, manifesto size, line-height 16.8u, three paragraphs separated by one blank line: "We don’t follow trends. / We redefine them." — "OFFFORM exists for those / who move differently. / For the creators, the outsiders, / the ones who see a bigger picture." — "Clothes as a tool for expression, / not conformity. / This is OFFFORM."
- Newsletter at left 971.25u, width 405.75u: title "Join our newsletter" (weight 600) centred on y = 98u; an underlined field row at y = 122u, 30u tall, placeholder "Your email address", with an arrow submit button at the right. Submitting shows a status line at y = 162u: "Enter a valid email address." or, when valid, "Sign-up isn’t connected yet. Nothing was sent."
- Four link columns, titles (weight 600) centred on y = 394.5u, lists starting at y = 428.5u with 21.35u rows in soft type: at x 63.5u **Customer support** — Contact us, FAQ, Size guide, Track order; at x 389.75u **Shipping & returns** — Shipping info, Returns & exchanges, Order status, Support; at x 731u **Collections** — All collections, New arrivals, Best sellers, Archive; at x 1096u **Follow us** — Instagram, TikTok, YouTube, X (Twitter). Links underline on hover.
- Ink wordmark at left 626u, top 564u, width 764u.
- **Legal strip**, ink background, 90u tall, legal type: "© 2025 OFFFORM. All rights reserved." at left 63u, and "Terms", "Privacy", "Cookies" at right 60.5u (gap 20.5u), both centred on y = 32u.

## 9. Phone layout (below 768px)

Fixed sizes replace the artboard unit: nav / link / bar 13px, micro 11px, bar height 52px, bar wordmark 108px, 16px side edges. Hero: nav spread across the top at 28px, tagline moved to the left under it, wordmark full width minus the edges and 20px above the bottom (plus the browser toolbar allowance), film not lifted, soft dark halo behind the text. The wall uses a 524.1-wide artboard with the first column centred at half a pitch (so about three figures across; drag rows to see the rest), no hover tag. The footer becomes a two-column grid with a single cross, normal-flow manifesto, newsletter, columns with 34px rows and a full-width wordmark. The product panel becomes a bottom sheet (46 % of the height, minimum 310px) sliding up, with the figure fitted in the space above it.

## 10. Reduced motion

No scroll scrubbing (hero track two screens tall, poster only), no spring animation on the wall (lines snap), no fly animation on the product view, and the bar appears once the wall covers 80 % of the screen.
