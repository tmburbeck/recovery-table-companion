# Recovery Table Companion

A mobile-first, accessible web app that translates dense hospital discharge diet instructions into a calm, high-contrast grocery and meal-building companion — designed for older patients and their caregivers.

**Live demo:** https://recovery-table-companion.vercel.app

---

## The problem

A typical discharge packet hands a patient a printed page of clinical diet rules — "2g sodium," "renal low-potassium," "low-FODMAP," "soft diet" — and sends them to the grocery store. The sheet is dense, the type is small, and the rules overlap when a patient is discharged with more than one condition. Older patients and caregivers have to decode all of it in a fluorescent-lit aisle, often while recovering.

## The before / after

| Paper discharge sheet | Recovery Table Companion |
|---|---|
| Dense clinical prose, 10–11px type | Plain-language, 18–22px dynamic root scale |
| Color PDF that fails under glare | Calm palette + one-tap High-Contrast Store Mode |
| One condition at a time | 9-protocol engine — strictest rule wins, conflicts surfaced |
| Generic "limit sodium" advice | Per-item verdict: SAFE SWAP / LIMIT / AVOID + a concrete swap |
| Have to remember what the dietitian said | Read Aloud button (Web Speech API) |
| A page you lose | Persistent grocery list + printable one-page Fridge Sheet |

## What it does

- **Comfort controls** — one-tap A / A+ / A++ text scaling and a High-Contrast Store Mode toggle in a sticky header. No digging into OS settings.
- **USDA FoodData Central search** — type any grocery item to search Branded products (name + brand + UPC) plus generic Foundation and SR Legacy foods; nutrient values are mapped into the same protocol rules, so API results evaluate like curated items. A Vercel serverless proxy keeps the API key server-side.
- **Voice search** — tap the mic to speak a food name (Web Speech API `SpeechRecognition`, Chrome/Edge). Hidden where unsupported; the transcript fills the search box so it can be edited before searching.
- **Nine discharge diets** — 2g Sodium, Renal Low-Potassium, Low-FODMAP, Soft Diet, Full Liquid, Low-Fiber / Low-Residue, Consistent Carbohydrate, High Fiber, Low Fat / Low Cholesterol. Each shows a condition-focused subheader when active.
- **Overlapping protocol engine** — select any combination; the app merges rules per grocery item with strictest-wins and flags genuine conflicts ("Soft Diet allows this, but 2g Sodium says avoid — follow the stricter guidance").
- **Triple-encoded status cards** — never color alone: color + distinct geometric SVG icon + uppercase text badge (SAFE SWAP / LIMIT / CHECK / AVOID).
- **Progressive disclosure** — card face shows name, plain-language reason, and the primary safe swap; "For caregivers" expands clinical detail (mg thresholds, per-protocol notes, preparation tips).
- **Read Aloud** — `window.speechSynthesis` speaks the rule and swap; cancels in-flight speech so cards never talk over each other.
- **Portion Plate** — interactive SVG plate whose proportions and guidance adapt to the active protocols.
- **Thumb-zone shopping list** — persistent checklist drawer with focus trap, Esc-to-close, restore-focus, 48px checkboxes.
- **Fridge Sheet** — printable single-page caregiver reference; `@media print` strips chrome and outputs clean black-on-white.

## Architecture

Clinical logic is pure and decoupled from UI.

```
src/
  data/
    types.ts             # Protocol, Ingredient, ProtocolRule, SafeSwap, EvaluationResult
    protocols.ts         # 9 discharge diets + subheaders
    ingredients.base.ts  # 40 curated grocery items (original 4 protocols)
    ingredients.extra.ts # Rules for the 4 added protocols + full-liquid swaps
    ingredients.ts       # Merge shim (no circular imports)
  domain/
    evaluateItem.ts      # Pure strictest-wins merge + conflict detection
    apiFoodToIngredient.ts      # USDA food → Ingredient (rules from nutrients)
    apiFoodToIngredient.test.ts # 4 unit tests
    evaluateItem.test.ts # 14 unit tests
  hooks/
    useComfortPrefs.ts   # A/A+/A++ + High-Contrast, persisted to localStorage
    useGroceryList.ts    # Persistent cart items + checked state
    useReadAloud.ts      # speechSynthesis wrapper with play/stop + fallback
    useFocusTrap.ts      # Reusable modal focus trap
    useFoodSearch.ts     # Debounced USDA search (AbortController)
    useVoiceSearch.ts    # SpeechRecognition wrapper (input side)
  components/
    layout/   ComfortHeader, Logo, BottomNav
    swaps/    ProtocolBar, SwapCard, BrowseView, CategoryPicker
    plate/    PortionPlate
    cart/     CartDrawer
    print/    FridgeSheet
  styles/
    tokens.css           # Semantic CSS custom properties (Calm + Store modes)
```

**Key decisions:**

- **Strictest-wins merge** (`avoid > caution > safe`) with explicit conflict notes.
- **Tokens as CSS custom properties + Tailwind `@theme inline`** — theming flips two attributes on `<html>` and every utility updates.
- **Pure `evaluateItem`** — 14 unit tests cover merging, conflicts, defaults, swap filtering, and order-independence.
- **Protocol-aware swaps** — swaps can be tagged per protocol so a Full Liquid user gets liquidized alternatives, not solid-food swaps.
- **Non-circular data layering** — base items, extra protocol rules, and the merge shim are three small files with no circular imports.
- **Serverless proxy for the USDA key** — `api/usda-search.ts` (Vercel Function) holds `USDA_API_KEY` in a server-side env var; the browser never sees the key.

## Accessibility evidence

- **Lighthouse Accessibility: 100/100** (production build)
- **Triple-encoding** on every status: color + geometric icon + text badge
- **48px minimum touch targets** with 10px+ gaps
- **Dynamic root scale** 18px → 20px → 22px, all spacing in `rem`
- **Keyboard**: skip link, visible 3px focus rings, focus-trapped drawer, Esc-to-close with focus restoration
- **Screen readers**: `role="radiogroup"` on the text-size scaler, `aria-pressed` on toggles, `aria-live` result counts, `<title>` on the plate SVG
- **`prefers-reduced-motion`** respected
- **No swipe-only gestures** — every action has an explicit button



## Screenshots

| | |
|---|---|
| ![Category picker](docs/screenshots/01-category-picker.png) | ![Portion plate](docs/screenshots/02-plate.png) |
| **Opening screen** — pick a diet, then a category | **Portion Plate** — adapts to active protocols |
| ![My list](docs/screenshots/03-list.png) | ![Fridge sheet](docs/screenshots/04-fridge-sheet.png) |
| **My List** — persistent shopping checklist | **Fridge Sheet** — printable caregiver summary |

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # 14 unit tests (Vitest)
npm run build     # tsc -b && vite build
npm run preview   # production build at http://localhost:4173
```

## Stack

Vite 8 · React 19 · TypeScript · Tailwind CSS 4 · Vitest · Newsreader + Plus Jakarta Sans (self-hosted via Fontsource) · Web Speech API · inline SVG icons.

## Known limitations

This is a portfolio project with a curated demo dataset. The app currently has **no offline support** — it requires a network connection to load and to search USDA. Grocery-store reception can be spotty; offline caching via a service worker is listed under Future work below.

## Future work

This is a portfolio project with a curated demo dataset. Known next steps:

- **Expand the food list** — the current dataset has 40 everyday grocery items across 7 aisles. A production build would grow this to several hundred items (with regionally common foods) and add barcode/UPC lookup so users can scan an item in the aisle.
- **Branded/nutrition-label data** — swap curated figures for per-brand sodium/potassium/phosphorus from a nutrition API, so the same item can be judged accurately across brands.
- **Deeper clinical rule coverage** — add phosphorus thresholds for the renal diet, more texture gradations for dysphagia, and a "clear liquid" diet alongside full liquid.
- **Caregiver sharing** — export the Fridge Sheet as PDF, or share the grocery list with a family member.
- **Offline PWA** — service worker + `localStorage`-backed cache so the app works with spotty grocery-store reception.
- **Internationalization** — English-only today; the content layer is plain data so translation is a matter of duplicating the datasets.

---

_This is a portfolio/demonstration project. It is not medical advice — patients should follow their care team's instructions._







