# Ghost Gallery

A haunted 3D print gallery for **Lanterns**, a fictional art-print shop:
- walk a curved, candle-lit gallery hall in first person by scrolling or dragging;
- click a print to glide up to it, click again to open its product page;
- pick options, add to bag and open the bag drawer;
- switch between the 3D gallery and a list view.

One HTML file with inline CSS and JavaScript (three.js, no build step). The full site, its artwork and the prompt that builds it are in this repository.

<p><img src="docs/cover.jpg" width="820" alt="Ghost Gallery: a curved, candle-lit gallery hall of ghost paintings under the words Haunted Hall"></p>

▶ [See it live on MotionSites](https://motionsites.ai/design/print-gallery)

## Run it

```bash
git clone https://github.com/Motionsites-AI/ghost-gallery.git
cd ghost-gallery
python3 -m http.server 8000
```

Then open http://localhost:8000. It needs a local server (not a double-clicked file), because the page loads three.js as a module.

## Build your own with an agent

Open Claude Code, Codex or Cursor in an empty folder and say:

> Read https://github.com/Motionsites-AI/ghost-gallery/blob/main/PROMPT.md and follow it.

Swap in your own shop name and artwork sheet and you get the same gallery for your prints.

## What's inside

| | |
|---|---|
| `index.html` | The finished site, with its fonts built in |
| `PROMPT.md` | The prompt that builds it, with every size, colour, timing and asset spelled out |
| `assets/artwork.webp` | The artwork sheet: nine prints in a 3 × 3 grid, cropped on the page |
| `docs/cover.jpg` | The picture above |

The only outside script is [three.js](https://threejs.org) 0.160.0, loaded from jsDelivr.

## More like this

Ghost Gallery is one of 1,000+ prompts, 3D sites and templates on [MotionSites](https://motionsites.ai).

## License

MIT, code and pictures included.
