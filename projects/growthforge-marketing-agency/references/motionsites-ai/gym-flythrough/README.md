# Gym Flythrough

A scroll-driven 3D hero for **Copperline Gym**, a fictional gym:
- scrolling flies a camera down the gym floor, past the cardio rows and racks;
- the camera turns to the squat rack while frosted copper plan cards slide in;
- it then rises to an overhead cutaway of the whole gym;
- the film is decoded frame by frame, so it follows the scroll exactly, forwards and back.

One HTML file with inline CSS and JavaScript (no framework, no build step). The full site, its pictures and film, and the prompt that builds it are in this repository.

<p><img src="docs/cover.jpg" width="820" alt="Gym Flythrough: a dark copper gym aisle with timber ceiling and copper strip lights"></p>

▶ [See it live on MotionSites](https://motionsites.ai/design/gym-flythrough)

## Run it

```bash
git clone https://github.com/Motionsites-AI/gym-flythrough.git
cd gym-flythrough
python3 -m http.server 8000
```

Then open http://localhost:8000. It needs a local server (not a double-clicked file), because the film is read frame by frame.

## Build your own with an agent

Open Claude Code, Codex or Cursor in an empty folder and say:

> Read https://github.com/Motionsites-AI/gym-flythrough/blob/main/PROMPT.md and follow it.

Swap in your own gym, plans and film and you get the same fly-through of your place.

## What's inside

| | |
|---|---|
| `index.html` | The finished site, with its fonts built in |
| `PROMPT.md` | The prompt that builds it, with every size, colour, timing and asset spelled out |
| `assets/plate.webp` | The gym picture shown while the film loads |
| `assets/athletes.webp` | The four athletes on the plan cards, in one 2 × 2 sheet |
| `assets/film.mp4` | The camera film (1920 × 1080, 6 s) |
| `docs/cover.jpg` | The picture above |

The only outside script is [mp4box.js](https://github.com/gpac/mp4box.js) 0.5.2, loaded from jsDelivr inside a worker.

## More like this

Gym Flythrough is one of 1,000+ prompts, 3D sites and templates on [MotionSites](https://motionsites.ai).

## License

MIT, code and pictures included.
