# iCraft Studios — Website

A static photography & creative-studio portfolio for **iCraft Studios** (Doha, Qatar),
built in a minimal black-and-white cinematic editorial style (inspired by avagyanphoto.com),
using the real content and imagery from icraftstudios.com.

## What's inside

```
icraftstudio/
├── index.html          Home (hero, statement, featured collections, category grids, AI band, CTA)
├── gallery.html        Data-driven gallery + lightbox (?cat=<slug>)
├── about.html          Studio story + stats + services
├── contact.html        Contact details + WhatsApp message form
├── css/style.css       All styling (design system + responsive)
├── js/main.js          Nav, scroll reveals, dynamic grids, gallery, lightbox
├── data/
│   ├── site.js         Image/category data the pages read (loaded as <script>)
│   └── site.json       Same data as JSON (reference / re-generation)
└── assets/img/<category>/   203 photos across 14 categories + logo.png
```

## Categories (203 images)
Portfolio, Portraits, Fashion, Headshots, Kids & Family, Nursery Photography,
Food, Events, Corporate Branding, Logo Design, Publishing, Graphic Design, Photography, About.

## Running it
It's a plain static site — no build step.

- **Quick view:** open `index.html` in a browser. *(The gallery reads data from `data/site.js`,
  which is loaded as a script, so it works from `file://` too.)*
- **Local server (recommended):**
  ```
  cd "D:/Website Projects/icraftstudio"
  python -m http.server 8000
  ```
  then visit http://localhost:8000

## Deploying
Drag the whole folder to **Netlify Drop**, or push to **GitHub Pages / Vercel** — no config needed.

## Editing content
- **Add/remove photos:** drop files into `assets/img/<category>/`, then update the
  list for that category in `data/site.js` (and `data/site.json`).
- **Change text/headlines:** edit the relevant `.html` file directly.
- **Phone/email:** search for `wa.me/974` and `hello@icraftstudios.com` and replace
  with the real WhatsApp number and email.
- **Colors/fonts:** the design tokens live at the top of `css/style.css` (`:root`).

## Hero & motion
- **Hero intro:** on first visit (per browser session) a film-reel of service photos
  races across, dissolves, and expands into a fullscreen **slideshow** that cycles
  through the service categories (label updates under the headline). It plays once per
  session and is skipped for visitors who prefer reduced motion.
- **"The Studio" section:** animated word/line reveals, a red/ink underline swipe on
  *move* / *further*, a giant faint "iCraft" watermark, and four floating moodboard
  photos. To change the hero/slideshow images, edit the `HERO` array near the top of
  `js/main.js`.

## Note on image size
Images have been optimized for web (max 1920px, progressive JPEG) — the whole photo
set is now ~53 MB (down from ~1.5 GB). Re-run the optimizer if you drop in new
full-res files. Originals remain available on the source site if ever needed.
