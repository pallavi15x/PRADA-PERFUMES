# PRADA — The Art of Fragrance

Scroll-controlled luxury fragrance site. Next.js (App Router) · Tailwind · Framer Motion · GSAP ScrollTrigger · Canvas.

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Structure
    app/            layout, page, global styles
    components/     Nav, Hero (pinned canvas film), Details, Macro, Philosophy, FinalCta, Reveal
    lib/frames.ts   frame count, scroll→frame map, hero text stages
    lib/content.ts  EDITABLE fragrance details + macro panels
    public/frames/  485-frame WebP sequence (f0001.webp … f0485.webp)

Edit product copy in `lib/content.ts`. Change scene timing in `KEYS` and `STAGES` in `lib/frames.ts`.
