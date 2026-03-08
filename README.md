# Poems4Films

> Every film has a hidden poem. This site reveals them.

A cinematic poetry web experience — original poems written for 18 iconic films, presented through an immersive, scroll-driven interface built with Astro, GSAP, and Lenis.

**Live site:** [poems4films.com](https://poems4films.com)

---

## What It Is

Poems4Films pairs each film with an original poem that distills its emotional core — not a review, not a summary, but a verse that tries to capture what the film *feels like*. The site presents these poems through a visually rich, cinematic interface with parallax scrolling, animated transitions, and a global background music player.

**18 films featured**, including:
Perfect Days · Drive My Car · The Dark Knight · April Story · Requiem for a Dream · Pulp Fiction · Koyaanisqatsi · The Boy and the Heron · One Flew Over the Cuckoo's Nest · Titanic · After Life · Forrest Gump · The Shawshank Redemption · and more.

---

## Tech Stack

| Tool | Purpose |
| ---- | ------- |
| [Astro](https://astro.build) | Static site framework (SSG) |
| [GSAP](https://gsap.com) + ScrollTrigger | Animations & scroll-driven effects |
| [Lenis](https://github.com/studio-freight/lenis) | Smooth scroll |
| Cloudflare Workers | Deployment via `wrangler` |

---

## Features

- **Film carousel** on homepage with four cinematic transition styles (split, vertical, zoom, wipe)
- **Parallax & idle zoom** on background imagery
- **Staggered text animations** driven by scroll position
- **Per-film detail pages** with image gallery, original poem, and YouTube trailer embed
- **Global BGM player** with audio persistence across page transitions
- **Custom animated preloader** and cursor
- **Mobile-responsive** with touch swipe support
- Deployed as a fully static site (no server required)

---

## Project Structure

```text
src/
├── components/
│   ├── Cursor.astro        # Custom cursor
│   ├── Preloader.astro     # Animated loading screen
│   └── SplashLoader.astro  # Splash screen
├── data/
│   └── films.js            # All film data (poems, metadata, image counts)
├── layouts/
│   └── Layout.astro        # Root layout with audio player & Lenis init
├── pages/
│   ├── index.astro         # Homepage film carousel
│   ├── about.astro         # About page
│   └── films/[slug].astro  # Dynamic film detail pages
└── styles/
    ├── global.css
    └── variables.css
public/
├── audio/bgm.mp3           # Background music
└── content/                # Film images (organized by slug)
```

---

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Deploy to Cloudflare Workers

```bash
npm install -g wrangler
wrangler deploy
```

The `wrangler.jsonc` is pre-configured to serve the `dist/` directory as a static asset bundle.

---

## Adding a Film

Edit [`src/data/films.js`](src/data/films.js) to add a new entry:

```js
{
    title: "Film Title",
    slug: "film-slug",           // used for URL and image folder name
    director: "Director Name",
    year: "YYYY",
    image: "/content/film-slug/p1.jpg",
    verse: "Short tagline<br/>displayed on homepage",
    text: "Two-line prose summary.\nShown on detail page.",
    poem: [
        "Stanza one...",
        "Stanza two...",
        // ...
    ],
    videoId: "YouTube_Video_ID", // trailer embed
    imageCount: 6                // number of images (p1–p6)
}
```

Place images in `public/content/film-slug/` named `p1.jpg`, `p2.jpg`, etc.

---

## Image Optimization

A utility script is included to compress images in bulk:

```bash
node scripts/optimize-images.js
```

Requires `sharp` (already in devDependencies). Resizes to 1920×1080 max at quality 75, skips images under 150 KB.

---

## License

[MIT](LICENSE)

---

## Notes on Content

The film stills used in this project are sourced for editorial/artistic purposes. The original poems are the author's own work. YouTube trailer embeds are standard public embeds and remain the property of their respective rights holders.
