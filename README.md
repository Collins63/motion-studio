# Flūxa — motion studio site (React + Three.js)

A studio-portfolio site in the style of award-gallery agency sites: WebGL hero, smooth scroll,
split-text reveals, pinned horizontal work reel, magnetic buttons, custom cursor, marquees.
All brand names, copy and clients are fictional placeholders — edit `src/data.js`.

## Run
```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build -> dist/
npx vite build -c vite.single.config.js   # one self-contained HTML -> dist-single/
```

## Stack
| Package | Role |
|---|---|
| react 19 + vite | app + bundler |
| three, @react-three/fiber, @react-three/drei | hero noise-displaced shader blob + particles, glass torus-knot CTA (MeshTransmissionMaterial, procedural Lightformer env) |
| gsap + ScrollTrigger + @gsap/react | preloader, split-text reveals, pinned horizontal scroll, parallax, count-ups, scroll-scrubbed statement, velocity-reactive marquees |
| lenis | smooth scrolling (driven by the GSAP ticker so ScrollTrigger stays in sync) |
| framer-motion | services tab transitions, shared-layout tab underline, mobile menu |

## Structure
```
src/
  data.js                 all content
  App.jsx                 section order
  hooks/useSmoothScroll.js Lenis + ScrollTrigger wiring, scrollToTarget()
  three/HeroScene.jsx     custom GLSL blob (simplex noise), mouse + scroll reactive
  three/CtaScene.jsx      glass knot, mounted lazily when near viewport
  components/             Preloader, Cursor, Nav, Hero, Clients (Marquee), Work, Services,
                          About, Testimonials, Awards, Cta, Footer, Reveal, Magnetic
```

## Notes
- Three.js scenes are code-split with `React.lazy`; the CTA scene only mounts near the viewport.
- Custom cursor and magnetic effects only enable on `pointer: fine` devices.
- `prefers-reduced-motion` disables Lenis and the grain animation.
- Swap the gradient project cards for real images/videos by replacing `.card-media-inner` content.
