# Swiggy Campus Pool — Design System & Tokens (`DESIGN.md`)

> Extracted from Google Stitch project **`Swiggy Campus Pool App`** (`projects/4735893891710077211`) — Design System node `node_15941530894834389685` and desktop screens (`1. Active Campus Pool`, `2. Cutoff & Price Locked`, `3. Batch Cooking & Gate Drop`), aligned with the Swiggy.com homepage reference (`References/Screenshot 2026-12-22 113755.png`), Swiggy brand SVGs (`References/swiggy-com-logo.svg`, `References/Swiggy_id8bItcgXR_0.svg`), and Team Swiggo's Food for Thought 2.0 deck (`References/TeamSwiggo_FFT.pdf`).

---

## 1. Visual Direction & Personality

Warm, high-contrast consumer food-ordering experience built for Indian college hostel students who pool orders to unlock lower prices. Pairs Swiggy's signature energetic orange (`#FC8019` / `#FF5200` brand mark) with deep charcoal-navy (`#1C1F2E`), crisp white rounded cards over a warm off-white canvas (`#F8F7F5`), soft peach callouts (`#FFEDE4`), verified savings greens (`#147A53`), and `tabular-nums` precision across every price, countdown, and counter.

- **Tone:** Friendly, direct, transparent — zero coupon-gimmick hype.
- **Capitalisation:** Sentence case for headings, labels, and buttons (`Join pool — ₹99 or less`, `Pay ₹79 via UPI`).
- **Terminology:** Always say **pool**, **cutoff**, **tier**, **gate drop**, and **price truth**.
- **Numbers:** Whole-rupee `₹` values (`₹79`, `₹99`, `₹119`, `₹159`, `₹223`), `hh:mm:ss` countdowns, `1:00–1:15 pm` windows, `tabular-nums` everywhere.

---

## 2. Color Tokens

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `brand-orange` | `#FC8019` | Primary Swiggy Campus Pool accent: sticky navbar, progress bar fill, active tier highlight, brand badges |
| `brand-mark-orange` | `#FF5200` | Official Swiggy icon/hero reference (`swiggy-com-logo.svg` & `swiggy.com` screenshot) — used for seamless splash loader background so the white pin mark integrates cleanly |
| `on-brand-orange` | `#1C1F2E` | High-contrast text/icons placed directly on `#FC8019` surfaces |
| `light-primary` | `#C85200` | Accessible deep burnt orange for primary buttons with white text (`>= 4.5:1` contrast) and active text links |
| `light-on-primary` | `#FFFFFF` | Text/icons on `light-primary` buttons |
| `navy` | `#1C1F2E` | High-contrast urgency badges, celebration banners, active demo switcher tab, pickup code card, hero bottom strip |
| `on-navy` | `#FFFFFF` | Primary text on `#1C1F2E` |
| `navy-soft` | `#2A2E42` | Inner surface wells on dark navy cards (pickup code container, FSSAI pill, banner borders) |
| `peach-tint` | `#FFEDE4` | Soft callout backgrounds, hero subtitle on dark navy, subtle warning/demo highlights |
| `peach-strong` | `#FFDBC8` | Hover/stronger peach accent and uppercase eyebrow label on dark navy |
| `on-peach` | `#311300` | Primary button hover state & dark text on peach surfaces |
| `success` | `#147A53` | Student Rewards Verified badge, unlocked tier nodes, completed timeline stages, zero-fee lines |
| `on-success` | `#FFFFFF` | Text/icons on solid `#147A53` badges and cards |
| `success-container` | `#E8F8F1` | Soft green pill/callout tint for savings badges and verified notes |
| `on-success-container` | `#0B4A32` | Text inside `success-container` |
| `warning` | `#B45309` | Cancelled / below-20 / UPI-retry status accent |
| `warning-container` | `#FEF3C7` | Soft amber callout background |
| `light-surface` | `#F8F7F5` | Warm off-white page canvas |
| `light-surface-container-lowest` | `#FFFFFF` | Primary cards, sticky action cards, navbar pills, tab track |
| `light-surface-container-low` | `#FDFCFB` | Inactive comparison cells, upcoming timeline rows, dashed tier cards |
| `light-surface-container` | `#F3F1EE` | Progress bar track, subtle chip hover backgrounds |
| `light-surface-container-high` | `#EAE6E1` | Upcoming/locked icon circles & neutral chips |
| `light-on-surface` | `#1C1F2E` | Primary headings & body copy |
| `light-on-surface-variant` | `#5A5D6E` | Secondary metadata, descriptions, strikethrough normal prices |
| `light-outline` | `#D8D4CE` | Secondary button borders, dashed locked tier borders |
| `light-outline-variant` | `#ECE9E4` | Hairline `1px` card borders, dividers, subtle input outlines |

---

## 3. Typography

Loaded from Google Fonts with `tabular-nums` applied to all numerical readouts.

- **Display / Headline / Title / Button Labels:** `Plus Jakarta Sans` (`500`, `600`, `700`, `800`)
- **Body / Meta Labels:** `Instrument Sans` (`400`, `500`, `600`, `700`)
- **Pickup Code / MCP JSON Payloads:** `Red Hat Mono` (`500`, `600`, `700`)

| Scale Token | Size / Line Height | Letter Spacing | Weight | Family |
| :--- | :--- | :--- | :--- | :--- |
| `display-lg` | `40px / 48px` | `-0.8px` | `800` | Plus Jakarta Sans |
| `display-lg-mobile` | `28px / 34px` | `-0.5px` | `800` | Plus Jakarta Sans |
| `headline-lg` | `28px / 36px` | `-0.4px` | `700` | Plus Jakarta Sans |
| `headline-md` | `22px / 28px` | `-0.2px` | `700` | Plus Jakarta Sans |
| `title-lg` | `18px / 24px` | `-0.1px` | `700` | Plus Jakarta Sans |
| `title-md` | `16px / 22px` | `0px` | `600` | Plus Jakarta Sans |
| `body-lg` | `16px / 24px` | `0px` | `400` | Instrument Sans |
| `body-md` | `14px / 20px` | `0px` | `400` | Instrument Sans |
| `label-lg` | `14px / 20px` | `0px` | `600` | Plus Jakarta Sans |
| `label-md` | `12px / 16px` | `0.2px` | `600` | Instrument Sans |
| `label-sm` | `12px / 14px` | `0.3px` | `600` | Instrument Sans |
| `mono-lg` | `36px / 40px` | `4px` | `700` | Red Hat Mono |
| `mono-lg-mobile` | `28px / 32px` | `3px` | `700` | Red Hat Mono |

---

## 4. Layout, Spacing & Elevation

- **Reference Viewport:** `1440px` desktop, centered container `max-w-[1200px]` with `24px` horizontal padding (`16px` on `<768px` mobile), responsive down to `390px` with zero horizontal overflow.
- **Grid:** 12-column CSS Grid (`lg:grid-cols-12`, `gap-8` / `32px`), split **7 cols left** (visuals, ladder, rules, timeline, upcoming drops) / **5 cols right** (sticky action, checkout, pickup code card). Collapses to single column `<1024px`.
- **Spacing Scale (`8px` rhythm):** `gutter-xs: 4px`, `gutter-sm: 8px`, `gutter-md: 16px`, `gutter-lg: 24px`, `gutter-xl: 32px`, `section: 40px`, `page-margin: 24px`.
- **Border Radii:** `sm: 6px`, `DEFAULT: 8px` (comparison cells), `md: 12px` (tier cards, buttons, inner panels), `lg: 16px` (primary cards, hero photo card), `xl: 24px` (drawers/modals), `full: 9999px` (pills, tabs, progress track, status badges).
- **Elevation:**
  - Elevated card: `1px solid #ECE9E4` + `0 4px 20px -2px rgba(28, 31, 46, 0.06)`
  - Sticky action / pickup card: `1px solid #ECE9E4` + `0 10px 30px -4px rgba(28, 31, 46, 0.09)`
  - Floating countdown badge: `0 6px 16px rgba(28, 31, 46, 0.25)`

---

## 5. Motion & Splash Screen Timing

- **Interactive transitions:** `120ms ease-out` for buttons/tabs; `350ms cubic-bezier(0.2, 0, 0, 1)` for progress bar fill.
- **SplashLoader (~2.4s non-interactive, body scroll locked):**
  - Full-bleed `#FF5200` orange backdrop (exact match to `/assets/swiggy-icon.svg` rounded square) with subtle radial depth glow so the white Swiggy pin glides seamlessly into the crisp white app canvas.
  - `0.0s – 1.7s`: Smooth eased loading bar (`w-48 h-1.5`) fills `0% → 100%` with a subtle specular shimmer while the centered `88px` Swiggy mark breathes gently (`scale: 1 → 1.05 → 1`).
  - `1.7s – 2.4s`: Bar fades quickly (`0.15s`), then the Swiggy icon zooms smoothly toward the viewer (`scale: 1 → 35`, `ease: [0.76, 0, 0.24, 1]`, `will-change: transform`) while the backdrop fades to `0` (`overflow-hidden` prevents any scrollbar flicker). Simultaneously the main app container settles gently from `scale: 0.96 → 1`, `opacity: 0.4 → 1`.
  - Cleanly unmounts after completion and restores body scrolling.

---

## 6. Screen Hierarchy Summary (Matched to Stitch)

1. **Shared Sticky Top Navbar** (`bg-brand-orange border-b border-light-primary`):
   - Left: `/assets/swiggy-icon.svg` mark + `Swiggy` wordmark + `Campus Pool` white pill.
   - Center: White location & slot pill (`IIT Hostel 4 · Fri lunch drop, 1:00 pm`).
   - Right: Green `Student Rewards Verified` pill, 3-state Demo Switcher (`1. Live Pool`, `2. Cutoff & Pay`, `3. Gate Drop`) in white rounded track with navy active pill, and subtle `MCP Log` button with live pulsing counter dot.
   - Mobile (`<768px`): Compact navbar + sticky bottom primary CTA bar (on Screen 1/2) + floating bottom pill switcher for the 3 demo tabs.
2. **Screen 1 — Active Campus Pool:** 16:9 hero photo card with top-left navy countdown pill and bottom navy kitchen/FSSAI bar → dish header + orange social proof pill → connected 3-tier Price Ladder card → 3-step explainer strip → expandable Edge Cases & Pool Rules accordion → Upcoming Campus Pools + Phase 2 Swiggy Launchpad preview. Sticky right action card: live counter + progress bar with 20/40/80 ticks → demo strip (`+10 join`, `+25 join`, `Reset (57)`, `Drop to 15`) → 3-col Price Truth card → Join/Leave primary CTA + Share to hostel group + trust microcopy.
3. **Screen 2 — Cutoff & Price Locked:** Full-width navy celebration banner (or amber/slate cancelled banner when `<20` joins with 1-click `Simulate 82 joins`). 7-col Order Summary + pickup/verification wells + batch-only cooking assurance bar. 5-col sticky Checkout Summary with `Pay in 14:20` timer, zero-gimmick itemized breakdown, `Pay ₹{price} via UPI` spinner flow, 15-min retry note, and `Simulate UPI fail` link.
4. **Screen 3 — Batch Cooking & Gate Drop:** Order header with `Paid ₹{price} via UPI` pill & `#CP-8492` → 4-stage vertical status timeline with `Advance Stage` demo button + Pool Impact Strip. 5-col sticky column: Navy Pickup Code card (`4821` in `Red Hat Mono`) with inline SVG QR pass & gate directions → interactive 5-star Rate this pool card with tags → Next Friday's preview teaser.
