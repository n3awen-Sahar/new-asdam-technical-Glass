# Asdam Technical Glass — Premium Corporate Website

A cinematic, 3D-driven corporate website for **Asdam Technical Glass Company**, a Saudi
architectural glass manufacturer founded in 1990. Built as a luxury engineering brand
experience — dark glassmorphism, real-time photorealistic glass rendering, and premium
scroll motion — sourced entirely from the official company profile.

## Tech Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4**
- **React Three Fiber / drei / postprocessing** — the interactive 3D hero and rotating
  glass sculpture on the home page (photorealistic transmission, refraction, bloom)
- **GSAP + Lenis** — smooth scrolling
- **Framer Motion** — scroll reveals, tilt cards, page transitions

## Pages

- `/` — cinematic 3D hero, glass showcase, company overview, products, projects,
  manufacturing, why-choose, certificates and contact previews
- `/about` — introduction, vision, mission, values, chairman's message
- `/products` — full product range (IGU, laminated safety, decorative, tempered,
  heat-treated, pre-process glass)
- `/projects` — featured project gallery
- `/certificates` — licenses, certifications and partner/fabricator marquee
- `/contact` — contact form + details

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # eslint
```

## Notes

- All copy, photography, product/project data, and certificates are sourced from the
  official Asdam Technical Glass Company profile. Assets live in `public/images`.
- The home page is the only page with a 3D (WebGL) scene, per the design brief; the 3D
  panel/particle count automatically reduces on mobile viewports for performance.
