# IIT RCC Blog

A practice college blog website for **IIT RCC**, built with **vanilla HTML5, CSS3, and JavaScript**—focusing on clean glassmorphism aesthetics, responsive layout, and a custom real-time loading experience without heavy frontend frameworks.

---

## ✨ Features

- **Real-Time Asset Preloader (`Fetch API` + `ReadableStream`)**
  - Downloads `hero.webp` via `fetch()` and reads `response.body.getReader()` chunk-by-chunk against `Content-Length` to power a live `0%–100%` progress bar.
  - Converts the downloaded chunks into a `Blob` and waits for `Image.decode()` so the preloader disappears only after the animated WebP is fully downloaded and decoded into memory.
- **Scientific Particle Nebula Loader**
  - Uses inline critical CSS and lightweight vanilla JS to render instantly on page load with 75 floating white SVG icons across Physics, Chemistry, Math, and Engineering/Tech.
- **Animated WebP Hero Section**
  - Full-viewport hero section backed by an optimized animated `hero.webp` with a dark glassmorphism overlay.
- **Responsive UI & Sections**
  - Sticky blurred navbar on scroll, mobile navigation toggle, smooth anchor scrolling, and sections for **Home**, **Articles**, **About**, and **Contact**.

---

## 📁 Project Structure

```text
IIT-RCC/
├── index.html          # Page markup, inline critical loader styles, and particle nebula script
├── style.css           # Design tokens, dark glassmorphism styling, and responsive layouts
├── script.js           # Fetch stream progress loader, Image.decode() handoff, and UI interactions
├── hero.webp           # Optimized animated WebP hero background
├── optimize_webp.py    # Python script (FFmpeg / imageio-ffmpeg) for WebP optimization
├── convert_to_webp.py  # Media conversion helper script
└── archive/            # Original source assets (HERO IIT RCC.mp4, logo.png)
```

---

## 🚀 Running Locally

Because the preloader uses the `fetch()` API to stream `hero.webp`, serve the project over a local HTTP server instead of opening `index.html` directly via `file://`:

```bash
python -m http.server 3000
```

Then open `http://localhost:3000` in your browser.

---

## 👤 Author

Practice project made by **Soumik De** ([@soumik2007](https://github.com/soumik2007)) — [soumik2007/IIT-RCC](https://github.com/soumik2007/IIT-RCC).
