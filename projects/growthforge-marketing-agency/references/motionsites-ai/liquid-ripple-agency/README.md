# Liquid Ripple Agency

A one-screen black and white page for **slhtte**, a fictional creative agency:
- three black and white photos stand in a row on pure black, under a large lowercase wordmark that mixes sans and serif letters;
- move the pointer and the photos melt like liquid: their edges pull into the black gaps and break into drops, then settle again in under two seconds;
- the wordmark and the small text invert live against whatever passes behind them;
- thin dashed circles and lines lie over the page like a drafting guide, and a white bar slides along the link list to the row you point at;
- on load one ripple sweeps across the three photos by itself, and on a phone the photos stand in a zigzag and a finger does the melting.

One HTML file with inline CSS and JavaScript (no framework, no build step). The full site, its pictures and the prompt that builds it are in this repository.

<p><img src="docs/cover.jpg" width="820" alt="Liquid Ripple Agency: three black and white photos on black, two of them melting like liquid, under the large wordmark slhtte"></p>

▶ [See it live on MotionSites](https://motionsites.ai/design/liquid-ripple-agency)

## Run it

```bash
git clone https://github.com/Motionsites-AI/liquid-ripple-agency.git
cd liquid-ripple-agency
python3 -m http.server 8000
```

Then open http://localhost:8000. It needs a local server (not a double-clicked file), because the liquid effect reads the photos through WebGL, and browsers only allow that for pictures that come from a server.

## Build your own with an agent

Open Claude Code, Codex or Cursor in an empty folder and say:

> Read https://github.com/Motionsites-AI/liquid-ripple-agency/blob/main/PROMPT.md and follow it.

Swap in your own three photos and name and you get the same liquid page for your studio.

## What's inside

| | |
|---|---|
| `index.html` | The finished site, with its fonts built in |
| `PROMPT.md` | The prompt that builds it, with every size, colour, timing and asset spelled out |
| `assets/cape.webp` | The left photo: a small figure under an enormous pleated cape on a salt flat (all three photos are 1050 × 1406 WebP) |
| `assets/flower.webp` | The middle photo: a black flower folded from pleated fabric |
| `assets/braids.webp` | The right photo: a woman in profile with sculptural braids |
| `docs/cover.jpg` | The picture above |

It loads no outside scripts. The liquid effect is plain WebGL 2, written in the page.

## More like this

Liquid Ripple Agency is one of 1,000+ prompts, 3D sites and templates on [MotionSites](https://motionsites.ai).

## License

MIT, code and pictures included.
