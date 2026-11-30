# Design Direction — The Nook Cakery & Cafe (`the nook.`)

## 1. Variation Engine & Visual Audit Selection

- **Archetype:** `A1 · Editorial Warm` (with tactile print & handwritten touches borrowed from `A9 · Retro Print`, inspired by their real `'the nook.'` printed burger liner paper, `'Egg Nog Available'` counter chalkboard, and the uploaded cream-and-cocoa reference moodboard; `A3 Dark Luxe` explicitly avoided)
- **Hero Pattern:** `Offer-led` (7/5 asymmetric editorial split pairing the `"Down a quiet lane in Colombo 7. Worth finding."` positioning with an overhead dessert & counter collage of *Classic Tiramisu*, *Éclair Biscuit Pudding*, *Salted Caramel Chocolate Cake*, and *Cardamom Rose Matcha*)
- **Signature Move (1 only):** `#1 · Review-Word Marquee` (continuous kinetic ribbon of verbatim customer phrases from their 411 Google reviews, pausing automatically under `prefers-reduced-motion: reduce`)
- **Palette Variant:** `Tiramisu Cream & Cocoa + Fresh Matcha Accent` (extracted from real Google Maps photos + uploaded reference image)
  - `--bg`: `#F5EDE2` (Mascarpone & Oat-Milk Cream — matches uploaded inspiration canvas)
  - `--bg-pure`: `#FAF6F0` (Warm Alabaster Card Surface)
  - `--surface`: `#EBE0D0` (Brushed Beige Plaster — extracted from wall in `real-nook-counter.jpg`)
  - `--surface-contrast`: `#1E1815` (Espresso Dark — matches 3D `'the nook'` wall sign & matte charcoal plates `#272523`)
  - `--ink`: `#1E1815` (15.1:1 contrast on `--bg`)
  - `--muted`: `#594A3F` (7.1:1 contrast on `--bg`, 6.1:1 on `--surface` — exceeds WCAG AA 4.5:1)
  - `--accent`: `#5C3A28` (Tiramisu Roasted Cocoa pill button accent from uploaded inspiration image — 8.8:1 contrast with `#FAF6F0`)
  - `--accent-matcha`: `#2D5A4C` (First-Harvest Shade-Grown Matcha fresh secondary accent — 7.0:1 contrast with `#FAF6F0`)
  - `--accent-blush`: `#C89D8C` (Terracotta-Blush Limewash counter tint from `real-nook-counter.jpg`)
- **Typography:**
  - **Display Serif:** `Fraunces` (500, 600 & italic, `-0.025em` tracking — warm, friendly editorial serif echoing their real lowercase **`the nook.`** logo)
  - **Body Sans:** `Plus Jakarta Sans` (400, 500, 600 — clean, modern Apple-grade legibility)
  - **Handwritten Label Touch:** `Caveat` (600 — used sparingly on small margin notes to echo their real handwritten `'Egg Nog Available'` counter chalkboard, never on main headings)
- **Motion Tier:** `Tier 1` (Apple-caliber spring transitions `cubic-bezier(0.16, 1, 0.3, 1)`, custom **`the nook.`** café preloader curtain, and CSS review-word marquee, all respecting `prefers-reduced-motion: reduce`)

---

## 2. How the Real Photos Shaped This Direction

Inspecting the real Google Maps photos (`real-nook-brunch-spread.jpg`, `real-nook-table-coloring.jpg`, `real-nook-counter.jpg`, `real-nook-2.jpg`) confirmed every nuance of the vibe brief:
1. **The physical room is simple and unpretentious (`real-nook-2.jpg`):** As one reviewer noted, the interior itself is casual (troweled cement floor, cane chairs, simple glass door) rather than an architectural showpiece. Relying on wide room photos in the hero would undersell the brand.
2. **The food plating and tabletop rituals are the real stars (`real-nook-brunch-spread.jpg`, `real-nook-table-coloring.jpg`):** Overhead shots on dark walnut tables with matte charcoal stoneware, custom lowercase **`the nook.`** printed wax paper, rosetta lattes on wooden coasters, and actual **`Mandala`** coloring books with cups of colored pencils give the café a warm, playful, social-media-native personality.
3. **Warmth and dessert-splurge value over luxury formality:** By combining the uploaded inspiration image's creamy cocoa-and-latte warmth (`#F5EDE2` / `#5C3A28`), the lowercase **`the nook.`** wordmark, handwritten chalkboard labels, and Apple-smooth frosted glass navigation & Bento cards, the site feels like a secret Colombo 7 gem you cannot wait to tell a friend about.
