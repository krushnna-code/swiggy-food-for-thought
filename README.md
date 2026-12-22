# Swiggy Campus Pool — Pooled Price Unlock (Prototype)

Frontend-only, judge-ready interactive web prototype built for **Team Swiggo — Food for Thought 2.0**.

> **Disclaimer:** This is a **frontend-only simulation**. It does **not** connect to a backend, live Swiggy account, OAuth flow, or real payment gateway. All **Swiggy Food MCP** tool calls (`POST mcp.swiggy.com/food`) shown in the **MCP Log** drawer are simulated locally in the browser.

## What's Inside

- **Fluid Intro Splash (`SplashLoader`)**: Non-interactive ~2.4s animated Swiggy loader (`#FF5200` radial orange backdrop, `/assets/swiggy-icon.svg`, eased GPU `scaleX` bar with shimmer, breathing pulse, and `scale(1 → 35)` zoom into the settling app shell). Re-trigger anytime with **Replay Intro** in the footer.
- **Screen 1 — Active Campus Pool**: Live ticking countdown (`03:42:10`), 16:9 hero photo card (`/assets/biryani.jpg`), connected 3-tier Price Ladder (`20 → ₹119`, `40 → ₹99`, `80 → ₹79`), interactive demo controls (`+10 join`, `+25 join`, `Reset (57)`, `Drop to 15`), 3-column Price Truth card, join/leave toggle, WhatsApp hostel invite copy, Edge Cases & Pool Rules accordion, Upcoming Campus Pools, and Phase 2 Launchpad preview.
- **Screen 2 — Cutoff & Price Locked**: Dynamic banner reacting to Screen 1's live count (locked tier vs cancelled `<20` state with 1-click `Simulate 82 joins`), zero-gimmick itemized checkout (`₹0` coupon, `₹0` hidden fee), simulated UPI spinner flow, and a `Simulate UPI fail` 15-minute retry window test.
- **Screen 3 — Batch Cooking & Gate Drop**: Interactive 4-stage status timeline with **Advance Stage**, Pool Impact Strip, navy Gate Pickup Code card (`4821`) with inline SVG mock QR pass, 5-star rating card with tags, and next Friday preview.
- **Screen 4 — Swiggy Launchpad (`Student View` | `Brand Report`)**: Brand-funded ₹19–₹49 trial add-ons synced live with Screen 2's checkout & MCP Log (`brandFundedTrial: true` + ₹1,000 cart cap check), 5-step progress strip, 3 optional feedback questions, 14-day repeat simulator, interactive campaign funnel (`20,000 → ~6,000 → 600–1,000`), and unit economics benchmarks (*illustrative*).
- **Simulated MCP Log Drawer**: Timestamped, collapsible JSON payloads for `search_menu`, `get_restaurant_menu`, `update_food_cart`, `get_payment_options`, `confirm_order`, `place_food_order` (with `cartCapCheck` against the ₹1,000 cap), `track_food_order`, and `get_food_delivery_status`.

## Design Tokens & Assets

- Exact tokens extracted from Google Stitch project **`Swiggy Campus Pool App`** are documented in [`DESIGN.md`](./DESIGN.md).
- Local assets live in `public/assets/` (`swiggy-icon.svg`, `swiggy-wordmark.svg`, `biryani.jpg`, `paneer-roll.jpg`, `cold-coffee.jpg`, `chole-bhature.jpg`), with clean inline SVG/CSS fallbacks built in.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
