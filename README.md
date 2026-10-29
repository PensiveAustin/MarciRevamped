# Marci Metzger Homes — homepage redesign (v2)

Next.js (App Router) + Tailwind CSS v4. Homepage only. Static output; deploys to Vercel with zero config.

## Run / build / deploy
    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start
    npm run lint && npm run typecheck
Windows PowerShell blocks `npm` scripts by default; use `npm.cmd install` / `npm.cmd run dev`, or Command Prompt.
Deploy: push the folder that contains package.json to GitHub → vercel.com → Add New Project → import. No settings needed.

## Where things live
- `content/site.ts`       every word, link and image, copied from the original site. Edit content HERE.
- `app/globals.css`       design tokens (palette, fonts, motion durations), type scale, buttons/links/form controls, motion + reduced-motion rules.
- `components/sections/`  Hero, Agent, GetItSold, Search, GallerySection, Services, Contact, Footer.
- `components/`           Header (transparent over the photo, solid after scroll), HelixGallery, OfficeHours + OpenStatus (live open/closed),
                          ContactForm, SocialIcon, Reveal (fade / photo wipe), RemotePhoto (image + failure handling).
- `app/api/contact/route.ts`  emails the "Send Message" form (see below).

## Features carried over from the original site
- **Search Listings**: Location, Type, Sort By, Bedrooms, Baths, Min/Max Price, "Search Now". A native GET form that opens
  marcimetzger.com/listings with the filters in the URL. The live page's real parameter names and option lists are unknown: run a search on the
  original, copy the URL's query string, and update `search.params` / `search.options` in `content/site.ts`.
- **Office hours**: "Open today 8:00 am – 7:00 pm" dropdown for the week, plus a live Open now / Closed now line computed in Pacific time.
- **Map + Get Directions**: lazy-loaded Google map of the office address (no API key needed) with a directions button.
- **Social links** with icons, **affiliation logos**, the **photo gallery** (helix), and the **Send Message form**.

## Make the contact form send email
The form posts to `/api/contact`, which sends through Resend (https://resend.com, free tier) with no extra dependency.
In Vercel: Project, Settings, Environment Variables: add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (optionally `CONTACT_FROM_EMAIL`, a verified sender).
Until then the form tells visitors online messages aren't on yet and shows the phone number, so nothing is silently lost.
Protection built in: server-side validation, a hidden honeypot field, header-injection stripping, plain-text email only.
For local testing copy `.env.example` to `.env.local`.

## Design system in one paragraph (v3)
Photograph-first. A full-bleed hero with a floating header that turns solid on scroll; the page alternates deep sagebrush green, warm white,
charcoal and sand bands. Newsreader (editorial serif) + Hanken Grotesk, self-hosted via Fontsource. Sharp corners, hairline rules, no shadows,
no glass, no decorative icons. The only gradient is the legibility scrim over the hero photo (tested against a pure-white photo: every hero
text element stays at 5:1 or better). Motion: a settle on the hero photo, a top-to-bottom wipe as photos scroll in, one-time fades, and the helix
gallery; all of it is disabled or snapped under prefers-reduced-motion.

## Helix gallery (`components/HelixGallery.tsx`)
The Photo Gallery is a helix: photos sit on a ring wound along a shallow coil; the ring turns by drag (with inertia), click, scrubber,
Prev/Next, arrow keys, horizontal trackpad swipe, or a slow autoplay (4.5s, starts when the gallery scrolls into view).
Interaction model inspired by the "Helix Drift" template by TemplateMo (https://templatemo.com/tm-630-helix-drift). **No code or
images were copied**; it is a from-scratch React implementation (the template's photos are not used). The template ships no license
text, only a "Design by TemplateMo and Tooplate" credit; check TemplateMo's terms before reusing its code directly.
How it works: React owns the markup; one effect owns the animation (eases `pos` toward `target` with requestAnimationFrame, writes
transforms straight to the DOM, and runs zero frames while idle). Each plate's placement is a pure function of its distance from the
ring position. Coil radius/rise and plate size are CSS variables (`--rx`, `--ry`, `--plate-w`) in `app/globals.css`, so breakpoints are pure CSS.
Behaviour choices: vertical wheel still scrolls the page (only horizontal gestures turn the ring); arrow keys work only when the gallery has
focus; autoplay pauses on hover/focus/drag, when off-screen or when the tab is hidden, and never starts for `prefers-reduced-motion`
(which also snaps instead of gliding). Tuning: `AUTOPLAY_MS`, `STEP`, `COIL`, `FALL`, `EASE` at the top of the component.

## Images
All photos are the original site's own, loaded straight from its Go Daddy image CDN using the exact URL forms the original page uses
(`content/site.ts`: hero, portrait, 3 Get It Sold, 7 gallery, 3 Services, 3 logos). Gallery, Services and Get It Sold images use
`unoptimized` (the CDN already serves them at the right size); the hero and portrait go through Next's optimiser.
**If the owner ever leaves Go Daddy those URLs will stop working** — download the images into `public/` and change the paths.

## Finish these (need the owner's real data)
1. **The original's "Search Listings" banner photo** (a pool with loungers) could not be read. Put its `{ src, alt }` in `images.searchBanner`
   (`content/site.ts`); until then the first gallery photo is used. To list every image the original loads: open marcimetzger.com, scroll the whole page,
   then in the browser console run
   `copy(performance.getEntriesByType('resource').map(e=>e.name).filter(n=>n.includes('wsimg')).join('\n'))`
2. Search parameter names and option lists (see above) and the "Send Message" form's real fields are marked `VERIFY` in `content/site.ts`.
3. Alt text: the gallery says "Property photo N of 7" and the Get It Sold images are marked decorative. Two original images are unused because their
   purpose is unknown: `blob-6c0c2e0.png` and `BIG CIRCLE 2.png`.
4. Images load from the original site's Go Daddy CDN; download them into `public/` before leaving Go Daddy.
5. `robots: noindex` is set in `app/layout.tsx` because this is a concept of a live third-party site. Remove when adopted.
