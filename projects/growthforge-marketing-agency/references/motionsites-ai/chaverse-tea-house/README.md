# Chaverse Tea House

A landing page with a walk-in film and an ink-sweep tea slider for **Chaverse**, a fictional Japanese tea house:
- on load, a short film walks down a lantern-lit lane, through a red curtain and up to the counter, then zooms out so its matcha bowl lands on the same bowl on the opening screen;
- the wordmark rises in letter by letter while pink petals fall, then the screen dissolves in place into the first tea;
- six teas switch with an ink-brush sweep from left to right, then the title types in, the ingredients pop one by one and gold rings ripple under the bowl;
- arrows, thumbnails, drag or swipe, the wheel, the keyboard and an autoplay all step the slider;
- a menu of six bowl cards reveals on scroll.

One HTML file with inline CSS and JavaScript (no framework, no build step). The full site, its pictures and film, and the prompt that builds it are in this repository.

<p><img src="docs/cover.jpg" width="820" alt="Chaverse Tea House: a bowl of whisked matcha on a wooden counter in front of a gold sun, red sky and ink mountains, under the word Chaverse"></p>

▶ [See it live on MotionSites](https://motionsites.ai/design/tea-house)

## Run it

```bash
git clone https://github.com/Motionsites-AI/chaverse-tea-house.git
cd chaverse-tea-house
python3 -m http.server 8000
```

Then open http://localhost:8000. A local server is not required here: double-clicking `index.html` works too, because the page only loads plain pictures and one film.

## Build your own with an agent

Open Claude Code, Codex or Cursor in an empty folder and say:

> Read https://github.com/Motionsites-AI/chaverse-tea-house/blob/main/PROMPT.md and follow it.

Swap in your own tea house, teas and pictures and you get the same walk-in and slider for your place.

## What's inside

| | |
|---|---|
| `index.html` | The finished site, with its fonts, ingredient cut-outs and ink texture built in |
| `PROMPT.md` | The prompt that builds it, with every size, colour, timing and asset spelled out |
| `assets/walk.mp4` | The walk-in film (1920 × 1080, 10 s, played at 2.5× speed) |
| `assets/poster.webp` | The first frame of the film, shown until it plays |
| `assets/hero.webp` | The opening scene: red sky, gold sun, ink mountains and a wooden counter |
| `assets/plate-matcha.webp` | Background for Uji Matcha (cream paper, plum branch), also cropped for the menu's plum corners |
| `assets/plate-hojicha.webp` | Background for Kyoto Hojicha (amber, gold sun, mountains) |
| `assets/plate-sencha.webp` | Background for Shizuoka Sencha (indigo dawn, Mount Fuji) |
| `assets/plate-genmaicha.webp` | Background for Tokyo Genmaicha (toasted gold, moon) |
| `assets/plate-sakura.webp` | Background for Nara Sakura-yu (blush pink, blossoms) |
| `assets/plate-kuro.webp` | Background for Kagoshima Kuro (charcoal, gold ring) |
| `assets/bowl-matcha.webp` | The matcha bowl, cut out on a clear background |
| `assets/bowl-hojicha.webp` | The hojicha bowl, cut out |
| `assets/bowl-sencha.webp` | The celadon sencha cup, cut out |
| `assets/bowl-genmaicha.webp` | The genmaicha bowl, cut out |
| `assets/bowl-sakura.webp` | The porcelain sakura-yu bowl, cut out |
| `assets/bowl-kuro.webp` | The black kintsugi bowl, cut out |
| `assets/ingredients.png` | The sheet of 18 ingredients on blue. The page has the cut-outs built in; the prompt makes them from this sheet |
| `assets/ink-brush.png` | The brush stroke the ink sweep is made from. Used by the prompt, not loaded by the page |
| `docs/cover.jpg` | The picture above |

The page loads no outside scripts.

## More like this

Chaverse Tea House is one of 1,000+ prompts, 3D sites and templates on [MotionSites](https://motionsites.ai).

## License

MIT, code and pictures included.
