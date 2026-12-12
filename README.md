# Smith Loop RV Park

Marketing website for [Smith Loop RV Park](https://smithlooprvpark.org) — a family-run full-service RV park in Malvern, Arkansas.

## About

Single-page static site built with HTML, Tailwind CSS 2 (a trimmed copy in `assets/css/`), and inline SVG icons from Font Awesome Free (defined once at the top of `<body>` in `index.html`). The primary conversion action is a phone call to **(501) 732-9535**.

See [PRODUCT.md](PRODUCT.md) for brand voice, audience, and design principles.

## Project structure

```
├── index.html          # Main site (single page)
├── assets/css/         # Trimmed Tailwind stylesheet
├── assets/images/      # Logos and image assets
├── assets/js/          # Contact form script
├── _headers            # Cloudflare cache rules for images
├── .assetsignore       # Files Cloudflare must not publish (docs, config)
├── PRODUCT.md          # Product and brand guidelines
└── docs/               # Design specs and documentation
```

## Local preview

Open `index.html` in a browser, or serve the folder with any static file server:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

Then visit `http://localhost:8080`.

## Deployment

This is a static site — deploy the repository root to any static host (GitHub Pages, Cloudflare Pages, Netlify, etc.). No build step required.

One manual step: `assets/css/tailwind.min.css` holds only the Tailwind classes the site uses. After adding a Tailwind class that is not yet used anywhere, rebuild it from the repository root (needs Node.js), or the new class will do nothing:

```bash
npx tailwindcss@2.2.19 --purge "index.html,assets/js/*.js" --minify -o assets/css/tailwind.min.css
```

For GitHub Pages: enable Pages from the `main` branch, root directory (`/`).

## License

Private — all rights reserved unless otherwise noted.
