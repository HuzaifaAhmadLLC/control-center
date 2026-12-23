# Alpine Tower Ride

A scroll-driven elevator ride for **Halden Peaks**, a fictional alpine residence tower:
- it opens on a glass-and-timber tower at dusk among snowy pines;
- scrolling flies the camera under the entrance canopy, through the lobby and up the facade, while a floor counter climbs to level 32;
- the ride goes on to a sunset penthouse on level 48 and a rooftop infinity pool, with small labels that pop up on each stop;
- it ends on the tower at night, with a closing headline and a line of light growing up the tower's edge;
- the five flight clips are decoded frame by frame, so the ride follows the scroll exactly, forwards and back.

One HTML file with inline CSS and JavaScript (no framework, no build step). The full site, its pictures and clips, and the prompt that builds it are in this repository.

<p><img src="docs/cover.jpg" width="820" alt="Alpine Tower Ride: a slim glass-and-timber tower at dusk among snowy pines, under the words Live above the pines"></p>

▶ [See it live on MotionSites](https://motionsites.ai/design/alpine-tower-ride)

## Run it

```bash
git clone https://github.com/Motionsites-AI/alpine-tower-ride.git
cd alpine-tower-ride
python3 -m http.server 8000
```

Then open http://localhost:8000. It needs a local server (not a double-clicked file), because the clips are read frame by frame.

## Build your own with an agent

Open Claude Code, Codex or Cursor in an empty folder and say:

> Read https://github.com/Motionsites-AI/alpine-tower-ride/blob/main/PROMPT.md and follow it.

Swap in your own building, stills and clips and you get the same ride up your tower.

## What's inside

| | |
|---|---|
| `index.html` | The finished site, with its fonts built in |
| `PROMPT.md` | The prompt that builds it, with every size, colour, timing and asset spelled out |
| `assets/tower.webp` | The opening picture: the tower at dusk (all seven pictures are 2400 × 1357 WebP) |
| `assets/entrance.webp` | The entrance canopy |
| `assets/lobby.webp` | The double-height lobby |
| `assets/residence.webp` | The residence on level 32, seen from outside |
| `assets/penthouse.webp` | The penthouse on level 48 at sunset |
| `assets/rooftop.webp` | The rooftop pool deck |
| `assets/night.webp` | The closing picture: the tower at night |
| `assets/flight-1.mp4` | Flight from the tower down to the entrance (each clip is 1920 × 1080, 4.24 s) |
| `assets/flight-2.mp4` | Flight from the entrance into the lobby |
| `assets/flight-3.mp4` | Flight from the lobby up to level 32 |
| `assets/flight-4.mp4` | Flight from level 32 up to the penthouse |
| `assets/flight-5.mp4` | Flight from the penthouse up to the rooftop |
| `docs/cover.jpg` | The picture above |

The only outside script is [mp4box.js](https://github.com/gpac/mp4box.js) 0.5.2, loaded from unpkg inside a worker.

## More like this

Alpine Tower Ride is one of 1,000+ prompts, 3D sites and templates on [MotionSites](https://motionsites.ai).

## License

MIT, code and pictures included.
