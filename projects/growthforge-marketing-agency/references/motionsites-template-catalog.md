# MotionSites.ai Template & Prompt Catalog

**Source:** https://motionsites.ai/  
**3D collection:** https://motionsites.ai/3d-websites  
**Agency collection:** https://motionsites.ai/templates/agency  
**Sections library:** https://motionsites.ai/sections  
**Catalog captured:** 2026-12-24

This is a local discovery catalog for future agency projects. It does not copy or publish paid templates. Agents should use the links and the locally saved open-source MotionSites-AI references to study interaction patterns, then create original project-specific work.

## Categories to check before a 3D build

| Category | Best for | Interaction direction |
| --- | --- | --- |
| **3D & interactive** | Product launches, immersive brands, tech, automotive and experiential campaigns | WebGL scene, object rotation, depth layers, hotspots and guided camera movement |
| **Scroll animation** | Storytelling homepages, editorial brands and campaign sites | Scroll progress drives camera, scale, opacity, masking or scene transitions |
| **Cinematic** | Premium agencies, fashion, hospitality and cultural work | Film-like hero, atmospheric overlays, restrained copy and timed reveals |
| **Video background** | Brands with approved video assets | Video or frame sequence with accessible fallback and lightweight mobile behavior |
| **Agency & creative** | Digital agencies, studios and portfolios | Strong point of view, selected work, services, case-study transitions and contact CTA |
| **Cars & industry** | Automotive, manufacturing, architecture and engineering | Product flythrough, material detail, technical labels and controlled movement |
| **Stores & fashion** | Ecommerce, drops and product campaigns | Draggable product wall, product reveal, collection navigation and purchase CTA |
| **Travel & hotels** | Hotels, destinations and venues | Walk-in journey, location discovery, room/experience stops and booking CTA |
| **Food & drink** | Restaurants, cafes, bakeries and beverage brands | Walk-through, menu/product moments, atmosphere and reservation/order CTA |
| **Portfolios** | Creatives, photographers and studios | Gallery, project transitions, cursor/magnetic motion and case-study navigation |
| **SaaS & tech / AI** | Software, AI products and dashboards | Abstract 3D system, product UI demo, data motion and trial/demo CTA |
| **Light / Minimal / Dark / Typography** | Visual direction filters | Use as a mood constraint, not as a substitute for a content strategy |

## Public examples discovered

### Agency and creative references

- **Slhtte** — liquid/ripple agency direction
- **Sonu Studio** — bento and morphing studio layout
- **Abyssal Ink Reveal** — dramatic reveal treatment
- **Onair** — podcast/creative agency presentation
- **Tidewell** — coastal cards and editorial atmosphere
- **Crimson** — bold studio/tattoo-style visual identity
- **Kolibrie** — video-studio presentation

### General and 3D-oriented references

- **Orsa** — crane/lift motion
- **Zestwell** — print-gallery presentation
- **Zenith** — real-estate landing page
- **Haldoren** — laptop portfolio
- **Mina** — living portrait hero
- **Nord** — card tunnel
- **Folio** — book/library interaction
- **Pregap** — CD shop / product experience

The local open-source companion references are indexed in [Motionsites-AI-INDEX.md](./Motionsites-AI-INDEX.md), including `walk-in-skill`, `liquid-ripple-agency`, `pregap-cd-shop`, `infinity-zoom`, `ghost-gallery`, `gym-flythrough` and other implementation examples.

## Reusable prompt patterns

These are internal prompt templates inspired by the catalog. Replace every bracketed value before sending a prompt to a project agent.

### 1. Immersive 3D brand launch

> Build an original premium 3D website for **[brand]**, a **[industry]** brand. The first screen should establish **[world/scene]** and invite the visitor into the experience. Use a controlled camera path, layered depth, subtle lighting and scroll progress as the main navigation. Include **[3–5]** interactive moments for **[features/products]**, clear copy for **[audience]**, a reduced-motion fallback, keyboard-accessible controls and a strong **[CTA]**. Use only approved assets and keep the implementation performant on mobile.

### 2. Walk-in / physical-space experience

> Create a cinematic walk-in website for **[venue]** in **[location]**. Start outside **[entry point]**, then guide the visitor through **[stops]** using scroll or drag. Each stop must reveal one useful message, image or action: **[stop details]**. Add a persistent progress indicator, pause/replay controls, responsive mobile behavior, semantic headings, alt text and a static fallback when motion or media is unavailable. End with **[booking/order/contact CTA]**.

### 3. Agency / creative studio

> Design an original award-level agency website for **[agency]**. Use a **[light/dark]** visual system with **[palette]**, a distinctive hero statement, selected work gallery, service system, approach section, proof and contact CTA. Add **[interaction pattern: liquid cursor/card tunnel/scroll reveal]** without sacrificing readability. Keep one H1, strong contrast, visible focus states, reduced-motion support and lazy-loaded media.

### 4. Product / ecommerce 3D reveal

> Build a product-focused interactive website for **[product]**. Show the product in a controlled 3D or film-based reveal with **[rotation/zoom/hotspots]**. Let users inspect **[features/materials/variants]**, then move naturally to **[buy/configure/request quote]**. Provide a fast poster/fallback image, touch-friendly controls, loading feedback, accessible labels and an equivalent non-3D content path.

### 5. Liquid / shader agency interaction

> Create a dark, premium agency landing page for **[brand]** with an original liquid/ripple pointer or shader-inspired background. The effect must remain secondary to the message, be disabled or simplified for reduced motion and touch devices, and never block navigation or text contrast. Combine it with **[hero/work/services/contact]**, deliberate spacing, lightweight assets and an obvious **[CTA]**.

## Agent selection rules

1. Identify the project category and primary business conversion before choosing a visual reference.
2. Read the closest local reference in `references/motionsites-ai/` first.
3. Use one primary interaction pattern; do not combine every effect in the catalog.
4. Prefer real approved media. Never invent testimonials, client logos, metrics or product claims.
5. Build a static content path alongside WebGL, video or canvas effects.
6. Test mobile, keyboard navigation, contrast, loading behavior and `prefers-reduced-motion`.
7. Keep the project local until owner approval and final QA.

## GrowthForge default mapping

For the current GrowthForge agency site, start with:

- **Primary:** Agency & creative + 3D & interactive
- **Hero:** Scroll animation / cinematic city reveal
- **Work:** Expanding gallery with lazy-loaded project media
- **Optional future enhancement:** Liquid/ripple pointer treatment, only after performance testing
- **Local references:** `motionsites-ai/liquid-ripple-agency`, `motionsites-ai/infinity-zoom`, `motionsites-ai/walk-in-skill`

