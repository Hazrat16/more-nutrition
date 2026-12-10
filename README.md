# MORE Nutrition — hero rebuild (red edition)

A React / Next.js rebuild of the [MORE Nutrition reference page](https://more-nutrition.webflow.io/), from the top of the page down to where the **"You deserve the best"** section begins. It is themed in red to match the supplied `ddt.glb` jar, and it is responsive on mobile, tablet and desktop.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Stack

| Package | Used for |
|---|---|
| Next.js 16 (App Router), React 19, TypeScript | Framework |
| Tailwind CSS 4 | Styling; theme tokens live in `app/globals.css` |
| three, @react-three/fiber, @react-three/drei | Rendering the 3D jar |
| framer-motion | Entrance animations |
| lucide-react | Menu and arrow icons |

## What's on the page

1. **Navbar:** social links, logo, anchor links and *Shop all*. Below `md` it collapses to a menu button.
2. **Hero:** the "Matcha / meets / Protein" headline, the 3D jar, three stats (20 g · 95% · 85 mg), the description and *Buy now*.
   - Desktop: three columns.
   - Tablet and mobile: one column, with the stats in a row.
3. **Marquee:** "It´s a Match(a)" in an endless loop. The page ends here.

## Structure

```
app/
  layout.tsx            fonts (Anton, DM Sans, Caveat) and metadata
  page.tsx              Navbar -> Hero -> Marquee
  globals.css           colour and font tokens, marquee, underline draw, reduced-motion rules
  components/
    constants.ts        copy, links and stats in one place
    Navbar.tsx          client component (menu state, shadow on scroll)
    Hero.tsx            server component; layout only
    Jar.tsx             next/dynamic wrapper with ssr: false (WebGL runs only in the browser)
    JarScene.tsx        R3F canvas, model loading, lighting, scroll/pointer rotation
    Decorations.tsx     hand-drawn SVGs: underline, rotating badge, arrow
    Reveal.tsx          small framer-motion wrapper for entrance animations
    Marquee.tsx         CSS-only marquee
public/models/ddt.glb   the supplied jar
```

## Design decisions

- **Colours come from the jar.** I sampled the palette from the model's own texture: lid red `#e60000`, label crimson `#b0102b`, label shadow `#5a0718`, leaf green `#4caf2a` and cream lettering `#fff4e6`.
- **Nothing copied.** No HTML, CSS or JS was taken from the reference. The underline, badge and arrow are my own SVGs, so they use the theme colours. The only reference assets are the social icons, used as placeholders.
- **3D jar:**
  - The model is about 104 units tall, so it is measured with a bounding box, centred and scaled to a fixed height. The camera framing then works for any model size.
  - Lighting uses drei `Lightformer`s inside an `<Environment>`. The jar's metal and roughness textures need reflections, and this way no remote HDR file is downloaded.
  - Rotation combines a slow idle turn, a spin linked to scroll position and a tilt that follows the pointer. All three are eased with `MathUtils.damp`, so the motion stays smooth.
  - An `IntersectionObserver` sets the canvas `frameloop` to `"never"` when the hero is off-screen, so no GPU time is spent while it isn't visible.
- **Server components where possible.** `Hero` and `Marquee` render on the server. Only the parts that need the browser are client components: the navbar state, the canvas and the motion wrapper.
- **Accessibility:**
  - `prefers-reduced-motion` turns off the marquee, the badge spin, the underline draw, the entrance animations and the jar's idle and scroll spin.
  - Screen readers hear the marquee phrase once.
  - The decorations are `aria-hidden`.
  - The menu button has `aria-expanded` and `aria-controls`.
- **Responsive sizing.** Headlines use `clamp()`, so they scale smoothly instead of jumping at breakpoints. Heights use `svh`, so mobile browser toolbars don't cut off the hero.
