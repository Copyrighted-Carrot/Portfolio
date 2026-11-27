# BELOW — Belindo Samson S · Portfolio V4

An ocean-inspired, buildless personal portfolio: eight project field notes, interactive finite-field/QCA research geometry, browser demos, the Living Reef, and a new ambient music control.

## Open locally

Extract this ZIP and run in its root folder:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`. No application build tools or package installs are needed for the published site; Python is only a convenient local web server. Open over HTTP rather than `file://` for reliable local media loading.

## Website structure

```text
index.html         Single-page entrypoint, embedded illustration assets
app.js             Project field notes, the Reef, gallery lightbox and audio control
styles.css         Responsive layouts, animations, image zoom UI
marine.js          Fish animation fallback helpers
data/              Project catalog, circuit coordinates and local interactive demo inputs
assets/
  audio/           One looping MP3 soundtrack (see licensing note)
  previews/        Three CivicFlow dashboard screenshots
  qca/             Original native QCADesigner layout files retained as research assets
  video/           Six HLS-style demonstration video renditions
  *.webp, *.woff   Illustrations, sprites, photographs and web fonts
  Belindo_Resume.pdf
assets/font-license.txt



```

## Project links

Each field note has **View repository** at its end. URLs live in `data/projects.js`:

- Meal Planner — https://github.com/Copyrighted-Carrot/Meal-planner
- Cropify — https://github.com/Copyrighted-Carrot/Cropify
- Adaptive Streaming / KaratCast — https://github.com/Copyrighted-Carrot/karatcast
- Orderly — https://github.com/Copyrighted-Carrot/Orderly
- Orbit Rides — https://github.com/Copyrighted-Carrot/Orbit-Rides
- CivicFlow — https://github.com/Copyrighted-Carrot/Civic-Flow
- Retail Operations Command Center — https://github.com/Copyrighted-Carrot/Retail-Ops
- Quantum Garden / QCA AES — https://github.com/Copyrighted-Carrot/QCA-Designer-for-AES

The PDF opened by **CV** is `assets/Belindo_Resume.pdf`.

## New behavior in V4

- **Sound on** is the default state. Audio loops after the first permitted play. **Sound off** pauses at the current timestamp; turning sound back on resumes it. Browsers block audible autoplay until a real click, tap or key press (scrolling does not count). The site tries to play immediately and retries on every input, so music starts at the first click/tap/key.
- In each field note, **View repository** occupies the former share/copy action position.
- CivicFlow and Retail Ops now show their artworks over the same photographic underwater reef as other project specimens.
- CivicFlow displays three full-resolution dashboard images. Selecting one opens a lightbox in the same page, with arrow navigation, Escape/close, mobile swipe and a zoom-to-inspect option.
- Retail Ops links directly to the repository instead of the previous standalone dashboard HTML, and the Quantum Garden no longer shows a direct `.qca` download action. The native source files remain in the project repository and in this archive's `assets/qca/` folder.

## Licensing and source integrity

**Soundtrack:** the MP3 was supplied by the portfolio owner and is identified as music from *Clash of Clans*. Including it in this local ZIP does **not** establish permission to publish or redistribute the recording. Before publishing the website publicly, secure the necessary audio rights or substitute appropriately licensed audio. The filename to replace is `assets/audio/below-soundtrack.mp3`.

The CivicFlow and Retail Ops demonstrations use their corresponding project analysis/reporting datasets. They should not be represented as live municipal or retail-service measurements without independent evidence. Quantum Garden displays native QCA cell positions; finite-field calculations are mathematical browser demonstrations, not physical QCA device simulation.

## Deploy

Upload the folder contents to any static host (GitHub Pages works; `.nojekyll` is included).
