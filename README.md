# Asifa Afzal — Portfolio Website

Personal portfolio website for **Asifa Afzal**, Software Engineer | Backend Developer | AI/ML based in Faisalabad, Pakistan.

Live URL: https://asifaafzal.netlify.app/ _(verify against your real Netlify site URL)_

---

## Tech Stack

| Layer               | Technology                                                         |
| ------------------- | ------------------------------------------------------------------ |
| **Structure**       | HTML5 (semantic markup — all content readable without JS)          |
| **Styling**         | CSS3 (custom properties, grid, flexbox, responsive)                |
| **Interactions**    | Vanilla JavaScript (ES6 modules)                                   |
| **Forms**           | Netlify Forms (with honeypot spam field)                           |
| **Package manager** | npm (dev tooling only — zero runtime dependencies)                 |
| **Hosting**         | [Netlify](https://netlify.com) — continuous deployment from GitHub |

> **No frameworks.** No React, Vue, Next.js, or Tailwind. The entire site is plain HTML + CSS + JS.

---

## npm Dev Dependencies

| Package       | Version | Why it's here                                                                           |
| ------------- | ------- | --------------------------------------------------------------------------------------- |
| `http-server` | ^14.1.1 | Zero-config local dev server — mirrors a static file server like Netlify in development |
| `prettier`    | ^3.3.3  | Consistent code formatting across HTML, CSS, JS, and JSON                               |

---

## Project Structure

```
portfolio_website/
│
├── index.html                    # Single page — all sections & static content
├── sitemap.xml                   # Search engine sitemap
├── robots.txt                    # Crawler directives & sitemap reference
├── package.json                  # Dev tooling only
├── netlify.toml                  # Netlify build + HTTP header config
├── README.md                     # This file
│
└── assets/
    ├── cv.pdf                    # Downloadable CV/Resume PDF
    │
    ├── css/
    │   ├── main.css              # Imports Google Fonts + all CSS partials
    │   ├── _variables.css        # Design tokens (colors, fonts, spacing)
    │   ├── _reset.css            # CSS reset / normalize
    │   ├── _layout.css           # Global layout, containers, breakpoints, reveal animations
    │   ├── _utilities.css        # Buttons, tags, back-to-top, shared helpers
    │   ├── _navbar.css           # Navigation bar & mobile menu
    │   ├── _hero.css             # Hero section
    │   ├── _about.css            # About Me section
    │   ├── _skills.css           # Skills grid
    │   ├── _projects.css         # Project cards
    │   ├── _experience.css       # Experience timeline
    │   ├── _education.css        # Education section
    │   ├── _contact.css          # Contact section & Netlify form
    │   └── _footer.css           # Footer
    │
    ├── js/
    │   ├── main.js               # Entry point — icon fallbacks, Netlify form submit, init
    │   ├── nav.js                # Hamburger menu + active-link scroll spy
    │   └── scroll.js             # Scroll-reveal observer + back-to-top button
    │
    └── images/
        ├── profile.webp          # Optimized profile photo (680×680 WebP)
        ├── favicon-48.png        # 48×48 PNG favicon
        ├── apple-touch-icon.png  # 180×180 PNG touch icon
        ├── og-image.jpg          # 1200×630 Open Graph / Twitter share image
        └── projects/
            ├── securevault.jpg
            ├── student-performance-predictor.jpg
            ├── web-scraper-project.jpg
            └── website-traffic-analysis.jpg
```

---

## Local Development

```bash
# Install dev tools
npm install

# Start local dev server at http://localhost:3000
npm run dev

# Format code
npm run format
```

> **Note:** Netlify Forms submissions (`POST /`) only succeed when deployed on Netlify. Locally, submitting the form shows the fallback error message with the email address.

---

## Deployment

This site deploys automatically to Netlify on every push to `main`.

**Netlify settings:**

- Build command: _(none)_
- Publish directory: `.` (repo root)
- Branch: `main`

Every pull request gets a **deploy preview URL** automatically.

---

## Updating Content

All portfolio content lives directly in `index.html` so it stays readable and indexable even with JavaScript disabled.

- **Add/edit a skill, project, or experience item:** edit the corresponding `<section>` in `index.html`.
- **Add Spice Garden screenshot:** place `assets/images/projects/spice-garden.jpg` and add a `<div class="project-image">` block with `<img>` (`width`, `height`, `loading="lazy"`, `decoding="async"`) inside the Spice Garden `<article class="project-card">`.
- **Update CV:** replace `assets/cv.pdf`.
- **Update live URL (if different):** replace `https://asifaafzal.netlify.app/` in `index.html`, `sitemap.xml`, `robots.txt`, and regenerate `assets/images/og-image.jpg`.

---

## License

MIT © 2026 Asifa Afzal
