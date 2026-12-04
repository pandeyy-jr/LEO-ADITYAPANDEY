# LEO / Aditya Ajay Pandey — Portfolio

A single-page personal portfolio adapted to the page rhythm of [landonorris.com](https://landonorris.com/), with LEO's own identity, every supplied photo, all portfolio details, a soft painted cursor reveal, and a draggable 3D cylinder project archive over an animated agentic-build network.

## Run locally

Open `index.html` directly or serve this folder with any static web server. The hero reveal is a local Canvas 2D effect, so the supplied lion appears through an irregular brush sweep on scroll and through a fading cursor trail without relying on a remote module. The supplied portrait remains as a fallback if the canvas cannot initialize. The page uses native browser scrolling and supports reduced-motion preferences.

## Publish with GitHub Pages

This is a static site; it needs no build step or package installation. In the repository settings, open **Pages**, select **Deploy from a branch**, then choose `main` and `/ (root)`. GitHub Pages will publish `index.html` and the referenced assets.

## Project files

- `index.html` — fixed controls, hero, story collage, split section, one-page project cylinder, and portfolio chapters.
- `styles.css` — responsive layout, topographic stages, liquid reveal, cylinder geometry, lime controls, and motion styling.
- `script.js` — menu, project data and filters, carousel drag/keyboard control, scroll-led rotation, and agentic network animation.
- `scene.js` — local canvas compositing for the scroll reveal and fading cursor-painted lion reveal.
- `assets/hero/` — supplied portrait versions, supplied lion PNG, and the transparent pixel portrait used behind the alter-ego quote.
- `assets/achievements/` — original recognition photos from the earlier conversation.

Portfolio content keeps unverified project scope and event details marked as such. The recommendation-letter scan is not included in the public assets because it contains a third-party signature and company contact details.
