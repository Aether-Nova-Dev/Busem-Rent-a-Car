# Büşem Rent A Car: demo website

A one-page showcase site for **Büşem Rent A Car**, a 24-hour car rental on Ziya Rızkı Caddesi in Girne (Kyrenia), Northern Cyprus. The site is in Turkish, with an English switch. There is no booking system: visitors call, message on WhatsApp or visit the office.

**Live preview:** https://aether-nova-dev.github.io/Busem-Rent-a-Car/

> **Status: demo for the business to review.** Beige boxes with labels mark where the business's own photos, fleet details and car video will go. The background photos are sample Mediterranean panoramas (see [Credits](#credits)), not Girne. Search engines are told not to list the site (`noindex`) until it goes live.

## What's on the page

| Section | What it shows |
|---|---|
| Opening | A real 360° harbour photo behind the page. The camera turns to a new view in each section as you scroll |
| Open all night | Shows that the office is open around the clock |
| 360° car | A car from the fleet that turns when you scroll, drag or use the slider. It needs a walk-around video (see below) |
| Fleet | One row per car: photo, make and model, year, gearbox, fuel, seats, features |
| Day and night | The background fades from a sunset quay to a lit night promenade |
| Rental terms | Payment options (card, debit card, contactless, pay on delivery), licence, age, deposit |
| Instagram | Four posts from [@bus.em.rentacar](https://www.instagram.com/bus.em.rentacar/) |
| Location | Address, opening hours, Google Maps |
| Contact | Call, WhatsApp, Instagram |

## Tech

- [Vite](https://vite.dev/) with plain JavaScript, HTML and CSS; no framework
- [three.js](https://threejs.org/): the 360° backgrounds use `GroundedSkybox`, which lays the photo onto the ground so the scene looks like it is seen from eye height. The page loads a 2K photo first and swaps in an 8K one (4K on phones). It draws a frame only when something changes and stops while a text section covers the screen
- [GSAP](https://gsap.com/) ScrollTrigger: camera moves between sections and the day-to-night fade
- Fonts: Bricolage Grotesque (headings) and Figtree (body text), self-hosted with Turkish characters
- If the browser has no WebGL, the page shows a still photo instead. With "reduce motion" turned on, the page skips the animations

## Run it locally

Requires Node.js 20 or newer.

```bash
npm ci
npm run dev       # development server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build at http://localhost:4173
```

## Project structure

```
index.html            Page content (Turkish source text)
src/main.js           Language switch, scroll camera moves, 360° car viewer
src/scene.js          three.js 360° photo backdrop, day-to-night fade
src/style.css         Layout and styles
src/i18n/en.json      English translations (keys match data-i18n attributes)
public/pano/          Panoramas in 2K, 4K and 8K, plus still.webp for browsers without WebGL
vite.config.js        Base path for GitHub Pages
.github/workflows/    Deploys to GitHub Pages on every push to main
DESIGN.md             Design plan and the list of material needed from the business
```

## Adding the business's material

1. **Fleet and Instagram photos:** replace the `.ph` placeholder elements in `index.html` with `<img>` tags. Use the business's original photos, not screenshots.
2. **Car details:** replace the bracketed placeholders in each fleet row, such as `[Marka Model]` and `[Yıl]`, and add the English text in `src/i18n/en.json`.
3. **360° car:** film a slow, steady walk around one car at chest height. Export about 36 to 72 evenly spaced frames as WebP files into `public/spin/`, then add `public/spin/frames.json` listing them in order:

   ```json
   ["01.webp", "02.webp", "03.webp"]
   ```

   The viewer finds the file on its own and replaces the placeholder. To extract frames with ffmpeg:

   ```bash
   ffmpeg -i walkaround.mp4 -vf "fps=2,scale=1600:-2" -c:v libwebp -quality 80 public/spin/%02d.webp
   ```

4. **Logo:** replace the "Büşem" text in the header.
5. **Text:** edit Turkish text in `index.html` and English text in `src/i18n/en.json`. Any element with `data-i18n="key"` gets `en[key]` when the page is in English.

## Deployment

Every push to `main` runs [`.github/workflows/pages.yml`](.github/workflows/pages.yml). It builds the site with the base path `/<repo-name>/` and publishes it to GitHub Pages. Pages is set to build from **GitHub Actions** in the repo settings.

## Credits

- Background panoramas: [Venice Sunset](https://polyhaven.com/a/venice_sunset) and [Blue Lagoon Night](https://polyhaven.com/a/blue_lagoon_night) from Poly Haven, CC0
- Fonts: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) and [Figtree](https://fonts.google.com/specimen/Figtree), SIL Open Font License, via Fontsource
- [three.js](https://github.com/mrdoob/three.js) (MIT) and [GSAP](https://gsap.com/licensing/) (GSAP standard license)

Business name, address and contact details are from the business's public Google Maps listing. All rights to the Büşem name and brand belong to the business.
