# ui-premium — redesign foundation

Read this before styling any section. It defines the shared palette, type
pairing, and primitives every section agent should build on.

## Palette — use `brand-*`, never `primary` for brand orange

`bg-primary` / `text-primary` are fed by a shadcn/ui-generated CSS variable
(`--primary: #030213`, near-black) in `src/styles/globals.css`. It is
UNRELATED to the FoxBowl brand color and only exists for legacy shadcn
primitives. Do not use it for brand orange.

The canonical brand orange (`#FF7A00`, the real logo color) is exposed as a
full Tailwind scale via CSS custom properties in `src/styles/globals.css`
(`:root` + `@theme inline`), which is the actual source of truth Tailwind
v4 reads (there is no `@config` directive wiring `tailwind.config.js` into
the CSS build, so treat that file as documentation/IntelliSense only — keep
it in sync, but `globals.css` is what ships).

Use these Tailwind utility classes directly, no import needed:

- `bg-brand-50` … `bg-brand-900` / `text-brand-*` / `border-brand-*` — brand
  orange scale. `brand-500` (`#FF7A00`) is the canonical brand orange;
  `brand-600`/`700` for hover/pressed states; `brand-50`/`100` for tints and
  soft backgrounds.
- `bg-cream-50`, `bg-cream-100`, `bg-cream-200` — warm off-white neutrals
  for light sections and glass-card bases (`cream-50` ~white, `cream-200`
  is the deepest tint).
- `bg-charcoal-600` … `charcoal-900` — deep neutral for dark sections and
  high-contrast text (`charcoal-800`/`900` for dark-section backgrounds,
  `charcoal-600`/`700` for body text on light backgrounds).

Example: `<section className="bg-cream-50"><h2 className="text-charcoal-800">…</h2><button className="bg-brand-500 hover:bg-brand-600 text-white">Shop</button></section>`

For dark sections: `<section className="bg-charcoal-900"><h2 className="text-cream-50">…</h2><span className="text-brand-300">Eyebrow</span></section>` (lighter `brand-300`/`400` read better than `brand-500` on dark backgrounds).

## Type pairing — `font-display` + `font-body`

- **Display** (headings): [Fraunces](https://fonts.google.com/specimen/Fraunces) —
  a warm, high-contrast variable serif with real editorial personality.
  Chosen deliberately over Lexend/Inter (the static demo's pairing) for
  genuine differentiation, and over a generic sans display face because a
  serif display + clean sans body reads distinctly "premium food brand"
  rather than "generic SaaS," while staying warm enough to sit next to the
  orange palette. Class: `font-display` (already mapped to `'Fraunces'` via
  `@theme inline` in `globals.css`).
- **Body**: [Inter](https://fonts.google.com/specimen/Inter) — clean,
  highly legible at small sizes, already the app's default body face (see
  `App.tsx`'s root `font-['Inter',sans-serif]`), kept for continuity. Class:
  `font-body`.
- Both are already imported via the Google Fonts `@import` in `App.tsx`'s
  injected `<style>` block — no per-component import needed.

Example: `<h2 className="font-display text-4xl font-semibold text-charcoal-800">Roasted with Purpose</h2><p className="font-body text-charcoal-600">Supporting copy…</p>`

## Primitives

### `GlassCard`
`import { GlassCard } from "../components/ui-premium/GlassCard"` (adjust relative depth as needed)

Glassmorphism wrapper: translucent blurred background, subtle border, soft
shadow, hover lift by default.

```tsx
<GlassCard className="p-6">
  <h3 className="font-display text-xl text-charcoal-800">Roasted Peri-Peri</h3>
</GlassCard>

<GlassCard dark className="p-8">        {/* dark-section variant */}
  ...
</GlassCard>

<GlassCard static>...</GlassCard>        {/* disable hover animation */}
```

Props: `{ children: ReactNode; className?: string; dark?: boolean; static?: boolean } & React.HTMLAttributes<HTMLDivElement>`. Forwards `ref`.

### `SectionHeading`
`import { SectionHeading } from "../components/ui-premium/SectionHeading"`

Consistent eyebrow / heading / subheading block with a built-in GSAP
ScrollTrigger reveal (fires once, 85% into view) — don't write your own
per-section scroll-reveal for headings, use this.

```tsx
<SectionHeading
  eyebrow="Our Story"
  heading="Roasted with Purpose"
  subheading="Every batch is air-roasted in small runs, never fried."
/>

<SectionHeading align="center" dark heading="Seasonal Drops" />
```

Props: `{ eyebrow?: string; heading: ReactNode; subheading?: ReactNode; align?: "left" | "center"; dark?: boolean; className?: string; disableAnimation?: boolean }`.

### `FloatingObject`
`import { FloatingObject } from "../components/ui-premium/FloatingObject"`

Ambient decorative accent — a small rotating Three.js/WebGL primitive
(icosahedron, torus, sphere, dodecahedron, or octahedron) used as abstract
background filler. Always wrap it in `pointer-events-none` and `absolute`
positioning so it doesn't block clicks.

```tsx
<div className="relative">
  <FloatingObject
    shape="icosahedron"
    color="#ff7a00"
    size={180}
    speed={1.2}
    opacity={0.4}
    className="absolute -top-10 -right-10 pointer-events-none"
  />
  {/* section content */}
</div>
```

Props: `{ shape?: "icosahedron" | "torus" | "sphere" | "dodecahedron" | "octahedron"; color?: string; size?: number; speed?: number; opacity?: number; className?: string; style?: React.CSSProperties }`. Vary `shape`/`color`/`size`/`speed` per usage so instances don't look identical across sections.
