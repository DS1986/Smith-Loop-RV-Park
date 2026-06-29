# Smith Loop RV Park — UI/UX Overhaul Design Spec

**Date:** 2026-03-12
**Direction:** Clean & Modern with Warmth
**File:** `index.html` (single-page site)

---

## Context & Goals

Smith Loop RV Park's website serves two audiences: **short-term travelers** (nightly/weekly) and **long-term residents** (monthly). The site needs to speak to both without favoring either.

**Primary action:** Phone call to book (tel: link). The design should be future-ready for online booking integration without requiring a redesign.

### What's Changing

1. **Modernize the visual design** — refine the existing navy/orange palette, improve typography hierarchy, add warmth
2. **Improve usability & conversion** — stronger CTAs, better information hierarchy, scannable layout
3. **Add missing content** — testimonials, photo gallery, FAQ, Google Maps
4. **Fix existing issues** — cottage photo hidden by overlay, park map is a crude CSS drawing, pricing cards lack differentiation

---

## Design System

### Color Palette (refined, not replaced)

Colors are implemented as custom CSS utility classes in the `<style>` block (continuing the existing `.bg-campground-*` / `.text-campground-*` pattern). CSS custom properties (`--navy`, etc.) are defined in `:root` for use in inline styles and gradients. Tailwind CDN utility classes are used for spacing, layout, and typography — colors use the custom classes.

| Token / Class | Hex | Usage |
|---------------|-----|-------|
| `--navy` / `.bg-campground-dark` | `#0f1b32` | Primary dark — nav, hero bg, pricing bg, footer |
| `--navy-light` | `#1a2d4a` | Gradient stops, card backgrounds on dark sections |
| `--orange` / `.bg-campground-accent` | `#fe8501` | Primary accent — CTAs, highlights, badges, icons |
| `--orange-hover` | `#e57601` | Button hover state (used in `.btn-primary:hover`) |
| `--cream` / `.bg-campground-light` | `#faf8f5` | Warm light background (replaces cool #f8f9fa) |
| `--white` | `#ffffff` | Cards, content backgrounds (use Tailwind `bg-white`) |
| `--text-primary` / `.text-campground-dark` | `#1a1a2e` | Headings, strong text |
| `--text-body` / `.text-gray-dark` | `#4a5568` | Body copy |
| `--text-muted` / `.text-campground-muted` | `#878d99` | Secondary text, captions (on dark backgrounds only — see accessibility note) |
| `--coral` / `.text-campground-secondary` | `#ffa480` | Subtle accent — decorative use only |

**Accessibility note:** `--text-muted` (#878d99) only meets WCAG AA contrast on dark backgrounds (navy). On light backgrounds, use `--text-body` (#4a5568) instead.

### Typography

- **Headings:** System sans-serif stack, weight 800, tight letter-spacing (-0.3px)
- **Body:** System sans-serif stack, 18px base, weight 400, line-height 1.7
- **Labels/Badges:** Uppercase, letter-spacing 1-2px, weight 700, 10-12px
- No custom Google Fonts — keep system fonts for performance

### Spacing & Layout

- Max content width: `max-w-7xl` (1280px)
- Section vertical padding: `py-20` (80px)
- Card border-radius: 12px
- Consistent 8px spacing grid

### Interactions

- Button hover: darken + subtle lift (`translateY(-2px)`, box-shadow)
- Card hover: subtle shadow increase
- Smooth scroll for anchor links
- Mobile menu: slide-down toggle (current behavior, keep)
- FAQ: accordion expand/collapse with CSS transitions

---

## Section-by-Section Design

### 1. Navigation (keep, refine)

**Desktop:**
- Left: Logo (SVG) + "Smith Loop RV Park" + tagline
- Right: About | Amenities | Rates | Cottage | Attractions | Contact | **[Book Now]** (orange button)
- White background, subtle shadow, fixed top

**Mobile:**
- Keep centered logo cutout design (it's distinctive)
- Hamburger menu right-aligned
- Mobile menu adds "Book Now" as prominent orange button at bottom

**Nav-to-section mapping:** The nav includes links only to primary sections, not every section on the page. Sections like Photo Gallery, Testimonials, FAQ, and Park Map are reached by scrolling — they don't need direct nav links.

| Nav Link | Scrolls To | Anchor ID |
| --- | --- | --- |
| About | About Our Park | `#about` |
| Amenities | Park Amenities | `#amenities` |
| Rates | RV Site Rates | `#pricing` |
| Cottage | Cottage Rental | `#rental` |
| Attractions | Nearby Attractions | `#attractions` |
| Contact | Contact Us | `#contact` |
| Book Now (button) | `tel:501-732-9535` | n/a |

**Changes from current:**

- Remove "Park Map" from nav (it becomes part of the page flow, not a nav destination)
- Add "Attractions" to nav
- Slightly reduce nav link font-size on desktop for breathing room

### 2. Hero Section (redesign)

**Layout:**
- Full-viewport background image (`background-1.jpg`) with navy gradient overlay (not flat opacity — gradient from `rgba(15,27,50,0.7)` at top to `rgba(15,27,50,0.5)` at bottom)
- Centered content: location label, headline, subtitle, dual CTAs, quick-stats bar

**Content:**
```
[MALVERN, ARKANSAS]  (orange, uppercase, tracked)

Welcome to Smith Loop  ("Smith Loop" in orange)

Full-service RV park nestled in the natural beauty
of the Ouachita region. Nightly, weekly, and monthly
sites with complete hookups.

[Book Your Stay]  [Call (501) 732-9535]

────────────────────────────────────
  24 Sites  |  From $60/night  |  24/7 Access  |  Pet Friendly
```

**CTA targets:**
- "Book Your Stay" → scrolls to `#contact` section (future: swap to online booking URL with no layout changes)
- "Call (501) 732-9535" → `tel:501-732-9535`
- Nav "Book Now" button → `tel:501-732-9535` (same as current site)

**Quick-stats bar:** Semi-transparent row below CTAs showing key facts at a glance. This answers the traveler's first questions immediately. The "24 Sites" count matches the park map (sites 1-24).

### 3. About Section (refine)

**Keep** the 3-card layout (Full Hookups, Free WiFi, Natural Setting). Improvements:
- Warmer card styling: cream background, 12px border-radius, subtle shadow
- Orange top border on cards (keep)
- Icon circles: keep navy background with orange icon
- Add a brief intro paragraph above the cards with slightly more personality in the copy

### 4. Amenities Section (refine)

**Keep** the 4-card grid (30/50 Amp, Ample Parking, Pet Friendly, 24/7 Access). Improvements:
- Consistent icon color (currently Pet Friendly uses `--coral` while others use `--orange` — standardize to orange)
- Cards get cream background instead of light gray
- Slightly larger icon size for visual weight

### 5. Pricing Section (redesign)

**Layout:** 3-column card grid on navy background (keep), but monthly card gets special treatment.

**Monthly card differentiation:**
- Slightly larger than nightly/weekly cards
- Orange "Best Value" banner across the top
- Orange border/ring (`box-shadow: 0 0 0 3px var(--orange)`)
- Slightly larger price text

**All cards:**
- 12px border-radius
- White background
- Orange bottom border on header area
- Feature list with orange checkmarks
- "Book Now" orange CTA button (full width within card)
- Hover: lift + shadow

**Footnote:** `* Electric not included for monthly rates` (keep, style as muted centered text below cards)

### 6. Cottage Rental Section (redesign)

**Key change:** Remove the dark overlay that hides the cottage photo.

**Layout:** Side-by-side card (keep md:flex layout):
- **Left half:** Feature list and details with "Book on Airbnb" CTA
- **Right half:** Full cottage photo (`cottage-1.jpg`), no overlay, just `object-fit: cover`. Small "Airbnb Listing" badge in corner.

**Content keeps:** sleep count, kitchen, bathroom, entertainment, WiFi features. Airbnb link stays.

**Fix:** The current Airbnb URL contains hardcoded past dates (`check_in=2025-08-01`). Strip the query parameters and link to the base listing URL only.

### 7. Park Map Section (redesign for image)

**Replace** the entire CSS-drawn map with an image-ready container.

**Layout:**
- Section heading + subtitle
- Large image container with rounded corners and shadow
- Placeholder state: cream background with centered text "Site map coming soon" + icon, maintaining the legend info below
- When image is available: `<img>` tag with the site map image

**Keep the legend grid** below the map — Site Information, Amenities, Site Features, Contact Info. These are useful reference info regardless of the map format.

### 8. Nearby Attractions Section (keep, polish)

**Keep** the 3-card layout with real photos (Hot Springs, Lake Catherine, Ouachita River). Improvements:
- 12px border-radius on cards
- Slightly larger image height (h-56 instead of h-48) for more visual impact
- Add hover effect: image slight zoom, shadow increase
- Distance badges get subtle background pill styling

### 9. NEW: Testimonials Section

**Position:** After Amenities, before Pricing (builds trust before showing prices).

**Layout:**
- Section heading: "What Our Guests Say"
- 3-column card grid with guest quotes
- Each card: star rating (orange stars), quote text, guest name + stay type ("Monthly Guest", "Weekend Traveler")

**Placeholder testimonials (replace with real guest reviews):**

1. ⭐⭐⭐⭐⭐ — "Clean, well-maintained park with friendly owners. Full hookups worked perfectly and the location is great for exploring Hot Springs. We'll definitely be back!" — *Sarah M., Weekend Traveler*
2. ⭐⭐⭐⭐⭐ — "We've been staying monthly for six months now and love it. Quiet, affordable, and feels like home. The owners really care about keeping the park in great shape." — *James & Linda R., Monthly Guests*
3. ⭐⭐⭐⭐⭐ — "Perfect stopover on our road trip through Arkansas. Easy access, pet friendly, and the price is right. The kids loved being so close to the river." — *The Martinez Family, Nightly Stay*

### 10. NEW: Photo Gallery Section

**Position:** After About section (show the park visually early).
**Background:** White (`bg-white`)

**Layout:**
- Section heading: "See Our Park"
- 3-column CSS grid on desktop, 2-column on mobile
- 6 image tiles total, all uniform aspect ratio (3:2, using `aspect-ratio: 3/2; object-fit: cover`)
- Rounded corners (12px), subtle shadow on hover
- No lightbox for v1 — just a visual grid

**Image assignment (using existing assets):**

| Tile | Image | Caption/Alt |
| --- | --- | --- |
| 1 | `background-1.jpg` | Aerial view of Smith Loop RV Park |
| 2 | `cottage-1.jpg` | Cozy cottage rental |
| 3 | `6-hot_springs_national_park_102012_ach8443.jpg` | Nearby Hot Springs National Park |
| 4 | `lakecatherine_f.webp` | Lake Catherine State Park |
| 5 | `ouachita-river.webp` | Ouachita River |
| 6 | Placeholder (cream bg + camera icon + "More photos coming soon") | Placeholder |

As more park-specific photos are taken, swap out the attraction images and placeholder for shots of actual RV sites, grounds, sunsets, etc.

### 11. NEW: FAQ Section

**Position:** After Pricing, before Contact (answers remaining questions before they reach out).

**Layout:**
- Section heading: "Frequently Asked Questions"
- Accordion-style: question as clickable header, answer expands below
- Pure CSS/JS accordion (no library needed)
- Cream background section

**Initial FAQ items (placeholder answers — update with real info as needed):**

1. **What hookups are available at each site?**
   Every site includes full hookups with water, sewer, and 30/50 amp electrical service.

2. **Is the park pet friendly?**
   Yes! We welcome well-behaved pets. Please keep dogs on a leash in common areas and clean up after them.

3. **What are your check-in and check-out times?**
   Check-in is at 1:00 PM and check-out is at 11:00 AM. Please contact us if you need to arrange a different time.

4. **Is electricity included in the monthly rate?**
   Electric is not included in the monthly rate of $500/month. It is metered and billed separately. Nightly and weekly rates include electric.

5. **Do you have laundry facilities?**
   Please contact us for current laundry facility availability.

6. **How far is the park from Hot Springs?**
   Hot Springs National Park is approximately 25 miles from Smith Loop RV Park, about a 30-minute drive.

7. **Can I have visitors at my site?**
   Guests are welcome to have visitors during the day. Please check with the office regarding overnight visitor policies.

8. **What is your cancellation policy?**
   Please contact us at (501) 732-9535 to discuss cancellations or changes to your reservation.

### 12. Contact Section (enhance)

**Keep** the current 2-column layout. Additions:
- **Left column:** Contact info (keep as-is)
- **Right column:** Replace the "Park Hours & Information" box with a **Google Maps embed** showing the park location. Move office hours to the left column below contact info.

**Google Maps:** Embed iframe for "1025 Smith Loop, Malvern, Arkansas 72104". Responsive, rounded corners.

### 13. Footer (keep, minor refinements)

- Keep 4-column layout
- Warm up the background slightly (dark charcoal instead of pure gray-900)
- Ensure all links match the nav structure
- Copyright year already auto-updates (keep)

---

## Section Order & Backgrounds

Backgrounds alternate cream/white for light sections, with navy used for emphasis sections (pricing, contact). This creates visual rhythm and prevents sections from blending together.

| # | Section | Background | Notes |
| --- | --- | --- | --- |
| 1 | Navigation | White (fixed) | |
| 2 | Hero | Navy gradient over photo | |
| 3 | About | Cream (`--cream`) | |
| 4 | Photo Gallery *(new)* | White | |
| 5 | Amenities | Cream | |
| 6 | Testimonials *(new)* | White | |
| 7 | Pricing | Navy (`--navy`) | Dark section for emphasis |
| 8 | Cottage Rental | Cream | |
| 9 | FAQ *(new)* | White | |
| 10 | Park Map | Cream | |
| 11 | Nearby Attractions | White | |
| 12 | Contact | Navy (`--navy`) | Dark section for emphasis |
| 13 | Footer | Dark charcoal (`#1a1a2e`) | |

---

## Mobile Considerations

- All grids collapse to single column on mobile
- Hero text sizes reduce: `text-4xl` on mobile, `text-6xl` on desktop
- Pricing cards stack vertically; monthly card stays visually highlighted
- Cottage rental stacks: details on top, photo below
- FAQ accordion works naturally on mobile (full-width tap targets)
- Gallery grid: 2 columns on mobile, 3 on desktop
- Stats bar in hero wraps to 2x2 grid on mobile

---

## Accessibility (WCAG AA baseline)

- **Skip-to-content link:** Hidden link before nav that becomes visible on focus, jumps to `#about`
- **Focus states:** All interactive elements (buttons, links, accordion headers) get visible focus outlines
- **FAQ accordion:** Use `<button>` for headers, `aria-expanded`, `aria-controls` on triggers, `role="region"` on panels
- **Images:** All `<img>` tags get descriptive `alt` text; decorative images use `alt=""`
- **Color contrast:** `--text-muted` only used on `--navy` backgrounds (passes AA). On light backgrounds, use `--text-body`
- **Google Maps iframe:** Add `title="Smith Loop RV Park location"` and `loading="lazy"` for performance
- **Semantic HTML:** Use `<nav>`, `<main>`, `<section>`, `<footer>` landmarks

---

## What's NOT Changing

- **Tech stack:** Single HTML file, Tailwind CSS CDN, Font Awesome CDN, vanilla JS
- **Domain/hosting:** No changes
- **Booking method:** Phone calls via `tel:` links (designed for future online booking swap)
- **Content accuracy:** All prices, phone numbers, addresses, hours stay the same
- **Logo:** Keep all 3 SVG/PNG variants as-is
- **Airbnb integration:** Cottage rental keeps linking to Airbnb

---

## Implementation Notes

- This is a single `index.html` file — all changes happen in one file
- CSS stays inline in `<style>` block (current pattern)
- No build tools, no npm, no framework
- Tailwind CDN v2.2.19 stays (unless upgrade is trivial)
- New images can be added to `assets/images/` as they become available
- Google Maps embed requires no API key (basic iframe embed)
