# Portfolio

Open `index.html` in a browser (or serve the folder with any static host). GSAP, ScrollTrigger and Lenis load from a CDN, so you need an internet connection.

```
index.html          page structure
css/style.css       all styles
js/projects.js      project data (edit this to add or change a project)
js/main.js          animations, the project slider and the case study view
images/<slug>/      optimized WebP images: cover.webp, hero.webp, 1.webp, 2.webp ...
audio/              menu-bubble-pop.mp3, project-view-kick.mp3, intro-hip-hop.mp3
```

## Add a project
1. Add an entry to `js/projects.js` (copy an existing one).
2. Create `images/<slug>/` and add `cover.webp` (4:3), `hero.webp` (16:9) and one numbered WebP image per entry in `shots` (16:10).
3. A missing image falls back to a line pattern, so nothing breaks.
