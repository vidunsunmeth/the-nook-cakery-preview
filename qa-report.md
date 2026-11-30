# QA Report — The Nook Cakery & Cafe (`the-nook-cakery-cafe`)

**Audit Date:** 2026-11-30  
**QA Runner:** [`src/qa-runner.js`](file:///C:/Users/SATHAN/.gemini/antigravity/scratch/website-preview-agent/src/qa-runner.js)  
**Screenshots:** [`sites/the-nook-cakery-cafe/qa-screenshots/`](file:///C:/Users/SATHAN/.gemini/antigravity/scratch/website-preview-agent/sites/the-nook-cakery-cafe/qa-screenshots/)

---

## 1. Automated Gate Checks (390px, 768px, 1440px across all 4 pages)

- **Horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`):** **PASS** (`overflowX: false` across all 12 page/viewport pairs)
- **Hero text & CTA above the fold at `390px` and `1440px`:** **PASS**
- **Sticky phone/directions bar at `390px`:** **PASS** (rendered and fixed at bottom of mobile viewport with minimum `48px` tap targets)
- **Contrast on hero & dark cocoa sections:** **PASS** (`#1E1815` on `#F5EDE2` > 12:1; `#FBF7F2` on `#5C3A28` > 7.8:1)
- **Invented facts check (hours, prices, years open, awards):** **PASS** (Zero unconfirmed hours or prices invented; live open/closed badge omitted until hours are confirmed)
- **Banned phrases scan (`copy-rules.md`):** **PASS** (0 matches)
- **Placeholder links (`href="#"` or empty):** **PASS** (0 matches)
- **Images loaded & under 350 KB (`naturalWidth > 0`):** **PASS** (all real Google Maps photos & studio dessert plates between `61 KB` and `212 KB`)
- **Console errors (`pageerror` / `console.error`):** **PASS** (`0` console errors)

---

## 2. Visual & Rubric Score (`qa-checklist.md`)

| Criterion | Score | Notes |
| :--- | :---: | :--- |
| **1. Specificity & Swap Test** | **4 / 4** | Unmistakably The Nook at `49/1 Rosmead Place, Colombo 7`: real lowercase **`the nook.`** wordmark extracted from their wall sign and burger wax paper, real Google Maps photos (`real-nook-brunch-spread.jpg`, `real-nook-table-coloring.jpg`, `real-nook-counter.jpg`), verified counter chalkboard `"Egg Nog Available"`, and tabletop mandala coloring books. |
| **2. Visual Hierarchy & Typography** | **4 / 4** | Warm cream (`#F5EDE2`) and roasted cocoa (`#5C3A28`) color blocking inspired by the reference editorial design, paired with `Fraunces` headlines, `Plus Jakarta Sans` body copy, and small `Caveat` handwritten annotations. |
| **3. Copy Quality & Verification** | **4 / 4** | Zero banned phrases, zero invented hours or prices, real customer review quotes attributed by first name + initial (`D.R.`, `S.K.`, `A.P.`, `M.F.`, `N.W.`, `T.J.`). |
| **4. Mobile-First & Conversion UX** | **4 / 4** | Apple-caliber frosted floating navbar, custom **`the nook.`** café loading screen, interactive menu category filter pills, and sticky mobile action bar (` Rosmead Pl Directions` + `Call Counter`). |
| **5. Technical & Accessibility Polish** | **3 / 4** | Full `prefers-reduced-motion` support, semantic landmarks, single signature move (`Review-Word Marquee`), and sub-220KB image assets. (-1 minor point reserved until the owners confirm daily opening hours so the live open/closed clock badge can be enabled.) |
| **TOTAL** | **19 / 20** | **PASS (Threshold: 16/20, Zero Hard Fails)** |
