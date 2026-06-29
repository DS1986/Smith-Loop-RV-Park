# Smith Loop RV Park

Marketing website for [Smith Loop RV Park](http://www.smithlooprvpark.com) — a family-run full-service RV park in Malvern, Arkansas.

## About

Single-page static site built with HTML, Tailwind CSS (CDN), and Font Awesome. The primary conversion action is a phone call to **(501) 732-9535**.

See [PRODUCT.md](PRODUCT.md) for brand voice, audience, and design principles.

## Project structure

```
├── index.html          # Main site (single page)
├── assets/images/      # Logos and image assets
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

For GitHub Pages: enable Pages from the `main` branch, root directory (`/`).

## License

Private — all rights reserved unless otherwise noted.
