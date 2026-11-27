<!--
BELOW — A living archive
README assets live in ./docs. Keep the folder when updating GitHub.
-->

<div align="center">

<img src="docs/below-cover.jpg" width="100%" alt="BELOW — an underwater portfolio by Belindo Samson S, with a sunlit kelp forest and deep teal reef" />

<br />

### Not a page to scroll. A world to descend into.

**An immersive, ocean-inspired portfolio by [Belindo Samson S](https://github.com/Copyrighted-Carrot)**  
*Software engineering · Machine learning · Data systems · Quantum-dot cellular automata*

<br />

[**◉ ENTER THE OCEAN**](https://portfolio-k2a.pages.dev/) &nbsp;&nbsp;·&nbsp;&nbsp; [**EXPLORE THE CODE**](https://github.com/Copyrighted-Carrot/Portfolio) &nbsp;&nbsp;·&nbsp;&nbsp; [**SAY HELLO**](mailto:belindosamson@gmail.com)

<br />

![HTML5](https://img.shields.io/badge/HTML5-10393B?style=flat-square&logo=html5&logoColor=E8D7B4)
![CSS3](https://img.shields.io/badge/CSS3-10393B?style=flat-square&logo=css&logoColor=E8D7B4)
![JavaScript](https://img.shields.io/badge/Vanilla_JavaScript-10393B?style=flat-square&logo=javascript&logoColor=E8D7B4)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-10393B?style=flat-square&logo=cloudflarepages&logoColor=E8D7B4)
![No framework](https://img.shields.io/badge/Build_step-none-BDA476?style=flat-square&labelColor=10393B)

</div>

---

## `00 / THE SURFACE` — The idea

> *The most interesting things aren't always on the surface.*

**BELOW** is a portfolio disguised as an underwater expedition. The visitor begins beneath rippling sunlight, follows the current through a living reef of projects, descends into the geometry of nanoscale computing, and eventually finds the person behind the work.

It was designed around one question: **What if exploring someone's work felt like discovering an ecosystem instead of reading a résumé?**

This is a fully client-side site. No JavaScript framework, database, API server, or installation ritual is necessary to experience it.

<div align="center">
  <a href="https://portfolio-k2a.pages.dev/">
    <img src="docs/site-preview.webp" width="100%" alt="Actual BELOW homepage showing its underwater reef, floating fish, custom typography, and depth navigation" />
  </a>
  <sub>↑ Actual website preview · <a href="https://portfolio-k2a.pages.dev/">Explore the interactive version</a></sub>
</div>

<br />

## `01 / THE DIVE MAP` — Five chapters, one current

| Depth | Destination | What lives here |
| :--- | :--- | :--- |
| **00 · Surface** | The opening | A sunlit kelp forest, animated marine life, introduction, and an invitation to descend. |
| **01 · Living Reef** | The body of work | Eight clickable project specimens, detailed field notes, and hands-on browser demos. |
| **02 · Deep Water** | Quantum Garden | Actual QCADesigner circuit geometry, 6-/7-cell XOR structures, and AES finite-field arithmetic. |
| **03 · The Maker** | Behind the work | Experience, education, skills, and the person connecting these disciplines. |
| **04 · Next Current** | Where to next | Ways to connect, explore repositories, and return to the surface. |

### Details that make it feel alive

- **A layered ocean:** reef art, canopy movement, light rays, fish, bubbles, and drifting particles combine into a single scene.
- **Scroll as storytelling:** the ocean changes with depth; parallax and darkness track the page's journey rather than acting as isolated effects.
- **Explore, don't just read:** projects open as interactive field notes with demonstrations and engineering decisions.
- **A reef with a memory:** discovery progress is kept locally so explored work can be revisited.
- **Controls, not compromises:** optional sound, a motion toggle, reduced-motion support, responsive layouts, and keyboard-friendly interactions.
- **Native where it matters:** browser-native scroll timelines synchronize the reef when supported, with a JavaScript fallback for compatibility.

---

## `02 / THE LIVING REEF` — Eight specimens

Every project is part of the same ecosystem, but each solves a different kind of problem.

| Specimen | What it explores | Built with |
| :--- | :--- | :--- |
| **[01 · Meal Planner](https://github.com/Copyrighted-Carrot/Meal-planner)** | Meals, recipes, nutrition, and weekly planning | React · Express · MongoDB |
| **[02 · Cropify](https://github.com/Copyrighted-Carrot/Cropify)** | Crop recommendations and plant-disease recognition | Python · Scikit-learn · TensorFlow |
| **[03 · Adaptive Streaming](https://github.com/Copyrighted-Carrot/karatcast)** | An asynchronous video pipeline with HLS delivery | Node.js · FFmpeg · Redis · Socket.IO |
| **[04 · Orderly](https://github.com/Copyrighted-Carrot/Orderly)** | Reversible, configurable local file organization | Python · Desktop GUI · Thread pools |
| **[05 · Orbit Rides](https://github.com/Copyrighted-Carrot/Orbit-Rides)** | Vehicle discovery, trip estimates, and booking workflows | Next.js · TypeScript · Supabase |
| **[06 · Quantum Garden](https://github.com/Copyrighted-Carrot/QCA-Designer-for-AES)** | QCA XOR gates and GF(2⁸) arithmetic for AES research | QCADesigner · Finite-field arithmetic |
| **[07 · CivicFlow](https://github.com/Copyrighted-Carrot/Civic-Flow)** | Citizen issue reporting, audit trails, SLA analytics | Flutter · FastAPI · PostgreSQL · Power BI |
| **[08 · Retail Ops](https://github.com/Copyrighted-Carrot/Retail-Ops)** | ETL, dimensional modeling, and business dashboards | Python · SQL · Power BI · DAX |

The in-site demos are **illustrative portfolio experiences**, not live connections to every project's backend. CivicFlow and Retail Ops use example data in their portfolio exhibits.

---

## `03 / DEEP WATER` — Quantum Garden

The deepest part of BELOW tells a different story: **what happens when a handful of quantum-dot cellular automata cells become building blocks for cryptographic arithmetic?**

The archive contains original **6-cell and 7-cell XOR-gate** layouts and saved **×04 / ×08 Xtime multiplier** layouts over GF(2⁸), together with comparison variants built from 8-, 9-, and 15-cell XOR bases.

Visitors can explore circuit geometry, switch between the saved bases, inspect cell counts, and experiment with the XOR truth table and 8-bit arithmetic in the browser. The underlying `.qca` layout files are included in [`assets/qca/`](assets/qca/).

> **Research boundary:** the browser renders saved circuit geometry and mathematically checks finite-field examples; it does **not** establish physical QCA switching, polarization stability, delay, or energy performance. Those require separate simulator validation.

---

## `04 / UNDER THE HOOD` — Engineering the experience

**The stack:** semantic HTML · modern CSS · vanilla JavaScript · Canvas 2D · local media assets · Cloudflare Pages.

| Layer | Approach |
| :--- | :--- |
| **World-building** | Large reef imagery, animated canopy, marine sprites, canvas particles, and custom typography. |
| **Motion** | CSS animation and scroll-linked reef parallax; the visual scene retains its full-resolution assets. |
| **Interaction** | Project dialogs, a discovery index, field-note demos, keyboard support, and local preference storage. |
| **Research viewer** | Real saved QCA cell coordinates rendered as SVG, alongside JavaScript arithmetic examples. |
| **Delivery** | Static files served directly from the repository root by Cloudflare Pages. |
| **Adaptability** | Mobile-aware layout, motion/sound controls, and browser reduced-motion preference support. |

### Repository chart

```text
Portfolio/
│
├── index.html                # The complete single-page document
├── styles.css                # Reef visual language, layout and animation
├── app.js                    # Ocean canvas, interactions and browser demos
├── marine.js                 # Fish sprite and fin animation helpers
│
├── data/
│   ├── projects.js           # Portfolio projects and profile information
│   └── archive.js            # Research and in-browser demonstration data
│
├── assets/
│   ├── qca/                  # Native .qca research layouts
│   ├── video/                # Adaptive streaming demo renditions
│   ├── previews/             # CivicFlow dashboard screenshots
│   ├── audio/                # Optional soundtrack asset
│   └── ...                   # Reef art, sprites, fonts and résumé
│
├── docs/                     # README cover + genuine site screenshot
├── README.md
└── .nojekyll
```

### Run it locally

```bash
git clone https://github.com/Copyrighted-Carrot/Portfolio.git
cd Portfolio
python -m http.server 8000
```

Open **http://localhost:8000**. That's it — no `npm install`, bundler, or server-side dependencies. Use an HTTP server rather than opening `index.html` with `file://`, because media and assets behave more consistently over HTTP.

### Deployments / Cloudflare Pages

The published version uses **Cloudflare Pages**, with GitHub as its source of truth.

| Setting | Value |
| :--- | :--- |
| Framework preset | `None` |
| Production branch | `main` |
| Build command | `exit 0` |
| Output directory | `.` |

Commit → push to `main` → Cloudflare Pages deploys the static site. Check the **[live ocean](https://portfolio-k2a.pages.dev/)** after the build completes. If an update looks stale, refresh your browser cache.

---

## A note on assets, credits & accuracy

- **Fonts:** usage information is documented in [`assets/font-license.txt`](assets/font-license.txt).
- **Audio:** the included soundtrack has been described as originating from *Clash of Clans*. Its presence in the source does **not** grant redistribution rights. Verify permission or replace it with audio you have the right to publish before distributing the repository or site.
- **Research and demos:** mathematical demonstrations, example datasets, and visualizations are differentiated from verified live services or physical hardware results.
- **Reuse:** source availability does not imply that the artwork, music, fonts, research layouts, or other third-party assets are available for unrestricted reuse.

---

<div align="center">

### Every project starts with a little curiosity.

**And some of the best discoveries happen below the surface.**

[**Dive into BELOW**](https://portfolio-k2a.pages.dev/) &nbsp;·&nbsp; [**Find me on GitHub**](https://github.com/Copyrighted-Carrot) &nbsp;·&nbsp; [**Connect on LinkedIn**](https://linkedin.com/in/belindo-samson-s)

<sub>Designed & developed by Belindo Samson S · Coimbatore, India</sub>

</div>
