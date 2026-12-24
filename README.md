# Animated ASCII Scene

Loads your image directly from `assets/` on startup — no "Choose a photo" screen and no blank startup prompt.

## Quick Start

1. Run any of the following inside `ascii-portrait/`:
   - **Double-click** `start.command` (macOS), **or**
   - **Terminal**: `npm start` (or `node server.js`), **or**
   - **VS Code Live Server / static server**: serve this folder over HTTP (`python3 -m http.server 3000`).
2. Your image in `assets/image.jpg` opens and renders directly in the browser.

## Swapping the Image

- **Using `npm start` / `start.command`**: put any `.jpg`, `.png`, or `.webp` image in `assets/` (and remove the old one) — `server.js` automatically detects it.
- **Using Live Server / static hosting**: save your image in `assets/` and update `src` in `config.js` (or overwrite `assets/image.jpg`).

## Controls

| Action | Effect |
|---|---|
| Move cursor | Spotlight & gentle ripples |
| Click / tap | Expanding ripple |
| `T` | Toggle dark / paper theme |
| `S` | Save current frame as PNG |
| `R` | Replay reveal animation |
| `C` | Optional eye/chin calibration (for portrait photos) |
| `D` | Debug overlay |
# shivam
