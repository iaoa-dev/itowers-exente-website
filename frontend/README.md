# iTowers Exente website: source

React source for the main site (Vite, Tailwind CSS 3). It was recovered from the source map of the
June 2026 build; the changes later patched into `index.html` are now part of the components.

The standalone pages (`/parkings`, `/finance`, `/sops`, `privacy-policy.html`) and `/images` are not
built from here. Edit them directly in the repository root.

## Commands

Run these in `frontend/`:

- `npm install`: first-time setup
- `npm run dev`: local preview, without Analytics or ads
- `npm run release`: production build, copied to `index.html` and `static/app/` in the repository root

GitHub Pages serves the root of `main`, so a release goes live when it reaches `main`.
Do not edit the root `index.html` by hand; the next release overwrites it.

## Where to edit

- `src/lib/data.js`: events, sponsors, vendors, amenities, policies and navigation
- `src/components/PageMeta.jsx`: page titles and descriptions
- `index.html`: Analytics, AdSense, social preview and structured data
- `src/pages/`: one file per page
