<div align="center">

# BELOW 🌊
### My work, beneath the surface.

**An interactive underwater portfolio by Belindo Samson S**  
Software · Machine Learning · Electronics · Quantum-Dot Cellular Automata

**[Explore the live website](https://portfolio-k2a.pages.dev/)** · **[GitHub profile](https://github.com/Copyrighted-Carrot)** · **[Get in touch](mailto:belindosamson@gmail.com)**

</div>

---

## The idea

**BELOW** is a living archive rather than a conventional portfolio page. Scroll from the sunlit surface into a reef of projects, descend into nanoelectronics research, then meet the maker and find a way to connect. The ocean scene includes layered reef artwork, moving marine life, ambient particles, optional soundtrack, and responsive interactions.

Everything runs as a **static site**, with no database, server process, framework build, or sleeping backend. GitHub stores the source; **Cloudflare Pages** serves it from its global network.

## Explore the site

| Chapter | What you'll find |
| --- | --- |
| **Surface** | Introduction, ocean scene, project route and motion/sound controls |
| **The Living Reef** | Eight interactive project specimens and detailed field notes |
| **Deep Water** | Quantum Garden, native QCA gate layouts, and GF(2⁸) demonstrations |
| **The Maker** | Experience, education, skills, continuing learning, and maker identity |
| **The Next Current** | Contact links and return-to-surface navigation |

### Projects

| Project | Repository |
| --- | --- |
| Meal Planner | [Meal-planner](https://github.com/Copyrighted-Carrot/Meal-planner) |
| Cropify | [Cropify](https://github.com/Copyrighted-Carrot/Cropify) |
| Adaptive Streaming / KaratCast | [karatcast](https://github.com/Copyrighted-Carrot/karatcast) |
| Orderly | [Orderly](https://github.com/Copyrighted-Carrot/Orderly) |
| Orbit Rides | [Orbit-Rides](https://github.com/Copyrighted-Carrot/Orbit-Rides) |
| CivicFlow | [Civic-Flow](https://github.com/Copyrighted-Carrot/Civic-Flow) |
| Retail Operations Command Center | [Retail-Ops](https://github.com/Copyrighted-Carrot/Retail-Ops) |
| Quantum Garden / QCA AES | [QCA-Designer-for-AES](https://github.com/Copyrighted-Carrot/QCA-Designer-for-AES) |

The CivicFlow and Retail Ops showcases use project/demo datasets, not live municipal or retail measurements. Quantum Garden visualizes QCA cell geometry and finite-field calculations; it is not a physical QCA device simulation.

## Run locally

Clone the repository and start a static server in its root:

```bash
git clone https://github.com/Copyrighted-Carrot/Portfolio.git
cd Portfolio
python -m http.server 8000
```

Visit **http://localhost:8000**. No `npm install` or build step is required. A local HTTP server is recommended rather than opening `index.html` directly, so media and assets load consistently.

## Repository guide

```text
Portfolio/
├── index.html             # Single-page document and embedded art
├── styles.css             # Visual design, responsive layout, animation
├── app.js                 # Navigation, interactions, demos, ocean canvas
├── marine.js              # Fish sprite/fin animation helpers
├── data/                  # Project catalog and browser demo data
├── assets/
│   ├── audio/             # Optional background soundtrack
│   ├── video/             # Adaptive-streaming demo media
│   ├── previews/          # Dashboard gallery images
│   ├── qca/               # Native QCADesigner research layouts
│   ├── Belindo_Resume.pdf
│   └── ...                # Fonts and marine artwork
├── .nojekyll
└── README.md
```

## Hosting and updates

This website is deployed with **Cloudflare Pages** using the `main` branch of this repository.

| Cloudflare Pages setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `exit 0` |
| Build output directory | `.` (repository root) |
| Production branch | `main` |

After changing a file, **commit and push to `main`** in GitHub Desktop or Git. Cloudflare Pages automatically creates a new production deployment. Check [the live site](https://portfolio-k2a.pages.dev/) after deployment. A hard refresh can help if browser-cached assets temporarily appear older.

## Performance and accessibility

- Mobile scroll-driven ocean effects update only the backdrop rather than invalidating styles throughout the entire page.
- Canonical and social preview metadata reference the production `pages.dev` domain.
- The ocean canvas avoids unnecessary backing-buffer reallocations from mobile browser address-bar movement; artwork and sprites retain their original resolution.
- On narrow screens, the maker signature is presented **after** the education and continuing-learning section without changing the desktop composition.
- Animated fish, canopy sway, reef illustrations, visual effects, and interactive demos remain available; visitors can choose **Motion off** and **Sound off**.
- Navigation, descriptive labels, keyboard interactions, and reduced-motion preferences are supported.

## Media, research, and licensing

**Music:** The supplied `assets/audio/below-soundtrack.mp3` is described as originating from *Clash of Clans*. Its inclusion here **does not establish a license to publish or redistribute it**. The repository owner must confirm permissions or replace it with appropriately licensed music for public deployment. Browser autoplay policies may require a tap or click before sound starts.

The `assets/font-license.txt` file documents font licensing. Project assets, QCA layouts, illustrations, and research files should not be assumed to be licensed for unrestricted reuse merely because this repository is public.

---

<div align="center">

**Made with curiosity, somewhere beneath the surface.**

</div>
