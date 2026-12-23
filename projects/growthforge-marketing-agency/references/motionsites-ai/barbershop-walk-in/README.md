# Barbershop Walk-In

A scroll-driven walk-in landing page for **Harlow & Sons**, a fictional barbershop:
- scrolling walks the camera from the night street, through the brass doors and down the aisle to the barber's chair;
- the film is decoded frame by frame, so it follows the scroll exactly, forwards and back;
- at the chair a looping shave clip takes over and "Your chair is ready." rises in with three buttons;
- a bone-coloured sheet slides up over the scene with the shop's story and four haircut cards;
- in the pinned price list, three receipts print out of three desk calculators as you scroll.

One HTML file with inline CSS and JavaScript (no framework, no build step). The full site, its pictures and films, and the prompt that builds it are in this repository.

<p><img src="docs/cover.jpg" width="820" alt="Barbershop Walk-In: the night street front of Harlow &amp; Sons, with open brass doors and a long walnut room behind them"></p>

▶ [See it live on MotionSites](https://motionsites.ai/design/barbershop-walk-in)

## Run it

```bash
git clone https://github.com/Motionsites-AI/barbershop-walk-in.git
cd barbershop-walk-in
python3 -m http.server 8000
```

Then open http://localhost:8000. It needs a local server (not a double-clicked file), because the walk film is read frame by frame.

## Build your own with an agent

Open Claude Code, Codex or Cursor in an empty folder and say:

> Read https://github.com/Motionsites-AI/barbershop-walk-in/blob/main/PROMPT.md and follow it.

Swap in your own shop, prices and films and you get the same walk-in for your place.

## What's inside

| | |
|---|---|
| `index.html` | The finished site, with its fonts built in |
| `PROMPT.md` | The prompt that builds it, with every size, colour, timing and asset spelled out |
| `assets/street.webp` | The street front, shown while the walk film loads |
| `assets/walk.mp4` | The walk film, from the street to the chair (1920 × 1080, 4.2 s) |
| `assets/idle.mp4` | The shave loop that plays at the chair (1920 × 1080, 4.2 s) |
| `assets/shave.webp` | The razor picture in the story card, shown under its loop |
| `assets/razor.mp4` | The razor loop in the story card (1664 × 1248, 4.2 s) |
| `assets/portraits.webp` | The four haircut portraits, in one 2 × 2 sheet |
| `docs/cover.jpg` | The picture above |

The outside scripts are [Lenis](https://github.com/darkroomengineering/lenis) 1.1.13 for smooth scrolling and [mp4box.js](https://github.com/gpac/mp4box.js) 0.5.2 inside a worker, both loaded from unpkg.

## More like this

Barbershop Walk-In is one of 1,000+ prompts, 3D sites and templates on [MotionSites](https://motionsites.ai).

## License

MIT, code and pictures included.
