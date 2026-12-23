# Walk-In Skill

**Make your AI agent build websites people walk into.**

Your customers stop scrolling past photos and start walking into your place: down the aisle, through the doors, up the tower. One scroll and they're inside.

Six finished sites and a free skill for Claude Code, Codex, Cursor or any coding agent. Take a site as it is, or let the skill build one for your place. Everything is open source: the code, the pictures, the films and the exact prompt that builds each site.

<table>
<tr>
<td width="50%" valign="top">
<a href="https://motionsites.ai/design/bakery-tour"><img src="docs/bakery-tour.webp" alt="Bakery Tour: a walk through a Paris bakery with a counter, ovens and switches"></a>
<h3>Bakery Tour</h3>
Walk through a Paris bakery. Flip the light and oven switches, follow the minimap and fill a croissant box.<br><br>
<a href="https://motionsites.ai/design/bakery-tour">See it live</a> · <a href="https://github.com/Motionsites-AI/bakery-tour">Code</a> · <a href="https://github.com/Motionsites-AI/bakery-tour/blob/main/PROMPT.md">Prompt</a>
</td>
<td width="50%" valign="top">
<a href="https://motionsites.ai/design/gym-flythrough"><img src="docs/gym-flythrough.webp" alt="Gym Flythrough: a camera flying down a dark copper gym"></a>
<h3>Gym Flythrough</h3>
Scrolling flies a camera down the gym floor, past the plan cards and up to an overhead view of the whole gym.<br><br>
<a href="https://motionsites.ai/design/gym-flythrough">See it live</a> · <a href="https://github.com/Motionsites-AI/gym-flythrough">Code</a> · <a href="https://github.com/Motionsites-AI/gym-flythrough/blob/main/PROMPT.md">Prompt</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://motionsites.ai/design/print-gallery"><img src="docs/ghost-gallery.webp" alt="Ghost Gallery: a walk along a curved candle-lit gallery of ghost paintings"></a>
<h3>Ghost Gallery</h3>
Walk a curved, candle-lit hall of ghost paintings. Open a print, pick its options and add it to the bag.<br><br>
<a href="https://motionsites.ai/design/print-gallery">See it live</a> · <a href="https://github.com/Motionsites-AI/ghost-gallery">Code</a> · <a href="https://github.com/Motionsites-AI/ghost-gallery/blob/main/PROMPT.md">Prompt</a>
</td>
<td width="50%" valign="top">
<a href="https://motionsites.ai/design/tea-house"><img src="docs/chaverse-tea-house.webp" alt="Chaverse Tea House: a tea house site with a bowl of matcha, a gold sun and falling petals"></a>
<h3>Chaverse Tea House</h3>
A short film walks down a lantern-lit lane into a Japanese tea house, then six teas switch with an ink-brush sweep.<br><br>
<a href="https://motionsites.ai/design/tea-house">See it live</a> · <a href="https://github.com/Motionsites-AI/chaverse-tea-house">Code</a> · <a href="https://github.com/Motionsites-AI/chaverse-tea-house/blob/main/PROMPT.md">Prompt</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://motionsites.ai/design/barbershop-walk-in"><img src="docs/barbershop-walk-in.webp" alt="Barbershop Walk-In: a walk from the street into a barbershop, up to the barber's chair"></a>
<h3>Barbershop Walk-In</h3>
Scrolling walks you from the night street, through the brass doors and down the aisle to the barber's chair.<br><br>
<a href="https://motionsites.ai/design/barbershop-walk-in">See it live</a> · <a href="https://github.com/Motionsites-AI/barbershop-walk-in">Code</a> · <a href="https://github.com/Motionsites-AI/barbershop-walk-in/blob/main/PROMPT.md">Prompt</a>
</td>
<td width="50%" valign="top">
<a href="https://motionsites.ai/design/alpine-tower-ride"><img src="docs/alpine-tower-ride.webp" alt="Alpine Tower Ride: an elevator ride up a glass-and-timber alpine tower"></a>
<h3>Alpine Tower Ride</h3>
Scrolling rides the elevator of an alpine tower, from the lobby to the penthouse and the rooftop pool.<br><br>
<a href="https://motionsites.ai/design/alpine-tower-ride">See it live</a> · <a href="https://github.com/Motionsites-AI/alpine-tower-ride">Code</a> · <a href="https://github.com/Motionsites-AI/alpine-tower-ride/blob/main/PROMPT.md">Prompt</a>
</td>
</tr>
</table>

## Two ways to use it

### Option 1: Take one of the six sites

Copy one line, paste it into Claude Code (or Codex, Cursor, any coding agent), and the whole site is on your computer with a preview open.

**Bakery Tour**

```
Clone https://github.com/Motionsites-AI/bakery-tour and preview it.
```

**Gym Flythrough**

```
Clone https://github.com/Motionsites-AI/gym-flythrough and preview it.
```

**Ghost Gallery**

```
Clone https://github.com/Motionsites-AI/ghost-gallery and preview it.
```

**Chaverse Tea House**

```
Clone https://github.com/Motionsites-AI/chaverse-tea-house and preview it.
```

**Barbershop Walk-In**

```
Clone https://github.com/Motionsites-AI/barbershop-walk-in and preview it.
```

**Alpine Tower Ride**

```
Clone https://github.com/Motionsites-AI/alpine-tower-ride and preview it.
```

Then just tell it what to change:

- *"Make it my barbershop, Kings & Co, in Austin. Change the prices to mine."*
- *"Swap the film for my own video: walk.mp4 in my Downloads."*

Every site is one HTML file, so you can also open it and edit it by hand.

### Option 2: Let the skill build yours

Ask your agent for a site for your shop, cafe, gym, salon, hotel or showroom, and it will:

1. **Pick the right walk** out of the six above for your kind of place.
2. **Plan your walk** stop by stop: where it starts, what you pass, where it ends, and the button waiting there.
3. **Sort out the film.** It uses your own walk-through video, tells you exactly which pictures and clips to make, or builds with stand-in footage so you see a working site today.
4. **Build it** with the same scroll engine the six sites use, so the film follows the scroll frame by frame, forwards and back.
5. **Check it like a visitor,** then tell you what to swap in.

#### Install

**Claude Code**

```
/plugin marketplace add Motionsites-AI/walk-in-skill
/plugin install walk-in@walk-in-skill
```
No GitHub SSH key? Use `/plugin marketplace add https://github.com/Motionsites-AI/walk-in-skill.git` instead.

**Claude.ai and Claude desktop**

1. Download **`walk-in.zip`** from the [latest release](../../releases/latest).
2. In Claude, open **Customize → Skills → + → Create skill → Upload a skill**, choose the zip, and switch the skill on.

**Codex, Cursor or any other agent**

Tell it:

> Read https://github.com/Motionsites-AI/walk-in-skill/blob/main/plugins/walk-in/skills/walk-in/SKILL.md and follow it. Then build a walk-in website for my [place].

**By hand**

Copy `plugins/walk-in/skills/walk-in` into `~/.claude/skills/`.

#### Try it

- *"Build a walk-in website for my barbershop, Kings & Co. People should be able to book a cut."*
- *"Make a site for our climbing gym where you fly through the hall and see the membership plans."*
- *"I have a 10 second video walking into my cafe. Turn it into a website you scroll through."*
- *"A site for a new apartment tower: ride up from the lobby to the rooftop."*

## All six repositories

| Site | Repository |
|---|---|
| Bakery Tour | [Motionsites-AI/bakery-tour](https://github.com/Motionsites-AI/bakery-tour) |
| Gym Flythrough | [Motionsites-AI/gym-flythrough](https://github.com/Motionsites-AI/gym-flythrough) |
| Ghost Gallery | [Motionsites-AI/ghost-gallery](https://github.com/Motionsites-AI/ghost-gallery) |
| Chaverse Tea House | [Motionsites-AI/chaverse-tea-house](https://github.com/Motionsites-AI/chaverse-tea-house) |
| Barbershop Walk-In | [Motionsites-AI/barbershop-walk-in](https://github.com/Motionsites-AI/barbershop-walk-in) |
| Alpine Tower Ride | [Motionsites-AI/alpine-tower-ride](https://github.com/Motionsites-AI/alpine-tower-ride) |

## More like this

These are six of 1,000+ prompts, 3D sites and templates on [MotionSites](https://motionsites.ai/?utm_source=github&utm_medium=walk-in-skill).

## License

MIT: the skill, the six sites, their pictures and their films. See [LICENSE](LICENSE).
