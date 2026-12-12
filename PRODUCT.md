# Product

## Register

brand

## Users

Two distinct audiences who share the same decision moment — a phone call to reserve:

**Short-term travelers** (nightly / weekly): RV road-trippers or weekend adventurers using Malvern as a base for Hot Springs National Park, Lake Catherine, and the Ouachita River. They're making a quick decision while planning a route — they want reassurance that the park is clean, the hookups work, and the area is worth their time.

**Long-term residents** (monthly): People who live in their RV — remote workers, retirees, and folks between housing situations looking for an affordable, stable place to put down roots for a while. They care more about quiet, community feel, and whether the park is well-managed than about nearby tourist attractions.

Both audiences are practical decision-makers. Neither needs to be sold a dream. They need to trust that this park delivers on what it says.

## Product Purpose

Smith Loop RV Park's website is the primary trust-building surface for a family-run park in Malvern, Arkansas. It exists to answer the two questions every potential guest asks — "Is this a decent place?" and "What does it cost?" — and then get them to pick up the phone.

The primary conversion action is a phone call via `tel:501-732-9535`. The design should make that call feel like the natural next step, not a sales pressure moment.

Secondary purpose: showcase the Ouachita region as a genuine draw. The park's location near Hot Springs, Lake Catherine, and the Ouachita River is a real differentiator. The site should evoke that setting — the light through the trees, the river at dusk — not just list it as a bullet point.

## Brand Personality

Peaceful, scenic, outdoorsy. The park earns trust through understated confidence: no hard sell, no inflated promises. The tone is honest and warm — like talking to the owner, not a marketing department. The landscape does the emotional work; the copy just needs to stay out of the way.

## Anti-references

- **Corporate resort chains** — Polished, impersonal, templated. Smith Loop is family-run; the design should feel human in scale.
- **Rustic clip-art campground sites** — Pine-tree logos, log-cabin display fonts, dated "outdoorsy" visual clichés. These signal "this site hasn't been updated since 2009."
- **Tech startup / SaaS aesthetic** — Dark-mode gradients, neon color pops, glassmorphism, app-shell layouts. Completely wrong register for an Arkansas RV park.
- **Coupon-site energy** — Stacked badges, "LIMITED TIME" banners, flashing CTAs, too many competing visual priorities. Kills trust with the exact audience this park attracts.

## Design Principles

1. **The land speaks first.** The Ouachita landscape — the river, the trees, the warm afternoon light — is the park's strongest asset. Let photography carry emotional weight. Don't bury it under layout chrome.

2. **Earn trust before asking for action.** The phone number is the only CTA that matters. It should appear everywhere, but never feel pressured. Trust accumulates through honest copy, real photography, and a site that simply works well.

3. **Simple things done beautifully.** This is a single HTML page about an RV park. The goal isn't complexity — it's execution. Spacing, hierarchy, and image quality matter more than features.

4. **Both audiences in the same breath.** The traveler and the long-term resident are reading the same page. Don't alternate between "adventure" and "affordability" — find the voice where those coexist naturally: a quiet, well-kept place in a beautiful part of Arkansas.

5. **Future-ready without redesign.** The site currently books by phone. It should be designed so that swapping a `tel:` link for an online booking URL requires zero layout changes.

## Accessibility & Inclusion

- WCAG AA baseline minimum
- Reduced motion support already implemented (`prefers-reduced-motion`) — maintain it
- Skip-to-content link in place — keep and verify it works
- `--text-muted` (#5f6b7a) is the lightest grey used for text and passes AA on white; body copy uses `--text-body` (#4a5568)
- All images require meaningful alt text; decorative images use `alt=""`
- No accessibility requirements beyond AA have been specified
