# Büşem Rent A Car — demo site design plan

## v2 — realistic rebuild (after Ayyan's feedback, 2026-12-22)

v1 used a code-built low-poly car and harbour. It read as a toy. v2 replaces every visual with realistic material:

| Part | v1 | v2 |
|---|---|---|
| Car | Boxes and cylinders | **Real 360° spin of one of their own cars**: a phone walk-around video (≈30 s, steady height, full circle) turned into frames that rotate on scroll and drag. Fallback only if it passes a side-by-side realism check against their photos: a realistic licensed glTF of a car from their fleet |
| Background | Blocky castle and boxes | **Real 360° photo (HDRI)** projected onto the ground with three.js `GroundedSkybox`, so the car stands on a real quay. Day: Poly Haven *Venice Sunset* (stone quay, sea, harbour buildings at golden hour). Night: *Blue Lagoon Night* (lit seaside promenade). Both CC0 |
| Lighting | Hand-set lights | Image-based lighting from the same HDRI, contact shadow under the car |
| Fleet section | Three invented classes | **Their real cars from Instagram**: photo, make, model, year, gearbox, fuel, seats, features |
| Photos | None | Their Instagram car photos as section backgrounds |
| Logo | Text "Büşem" | Their real logo |

Kept from v1: the scroll story (camera moves per section, day → night), Turkish first with English, call/WhatsApp, map, no booking.

Reference techniques: official three.js ground-projected HDRI and car-material examples; three.js forum car showcases (HDRI + baked/contact shadows + clearcoat).

**Car model candidates** (Sketchfab, downloadable, CC Attribution: free for commercial use with a credit in the footer):

| Model | Quality | Link |
|---|---|---|
| 2026 Renault Clio | Clean, realistic | https://sketchfab.com/3d-models/c956c2b52e6b4b5ebf5e50eb29b6afb6 |
| 2022 Nissan Qashqai | Clean, realistic | https://sketchfab.com/3d-models/3c7f36f8e67d43b7b26e901880806503 |
| 2026 Hyundai i20 | Clean, realistic | https://sketchfab.com/3d-models/64f9d443b84843fc9640cc42ea8ecbb3 |
| 2021 Toyota RAV4 Hybrid | Lighter mesh | https://sketchfab.com/3d-models/de74fe4e98004c92b1103947597d1b53 |
| 2008 Toyota Vitz (Yaris) | Realistic, needs cleanup | https://sketchfab.com/3d-models/089990b5c9934a45940be32bb5c1cb40 |

Pick the one that matches a car they actually rent. Sketchfab needs a free login to download, so Ayyan downloads the glTF.

**Needed from the business / Ayyan:**
1. Logo file (PNG or SVG, ideally transparent).
2. Instagram car photos (originals, not screenshots if possible) into `assets/instagram/`.
3. Fleet list: make, model, year, gearbox, fuel, seats, features (screenshots of Instagram posts with captions are fine).
4. A walk-around video of one car into `assets/model/`: phone at chest height, slow full circle, car in open daylight, no people in frame. (Only if no video is possible: the chosen glTF from the table above.)
5. Confirm the address: Google Maps says Ziya Rızkı Caddesi; two rental guides list Karaoğlanoğlu Cad. (Edremit) and Gür Sokak (Karşıyaka).
6. Does +90 542 852 83 35 take WhatsApp?

---

Status of v1 below: **built and superseded by v2.**
Scope: a 3D brand showcase. No booking, no accounts, no backend. Every business detail is on the page.

## 1. Facts we may use

From the business's Google Maps listing (supplied by Ayyan):

| Item | Value |
|---|---|
| Name | Büşem Rent A Car (also Büş&Em Rent A Car) |
| Address | Ziya Rızkı Caddesi, Girne 9930, Northern Cyprus |
| Hours | Open 24 hours, Monday–Sunday |
| Phone | +90 542 852 83 35 |
| Payments | Credit card, debit card, NFC mobile payment, payment on delivery |
| Claims | Modern / new fleet, 24/7 support |
| Instagram | @bus.em.rentacar (170+ followers) |

Not known, so not shown until the business supplies it: fleet list and photos, logo, prices, driver requirements (age, licence, deposit), delivery areas (airport, hotels), WhatsApp number, reviews.
**Rule: no invented cars, prices, reviews, numbers or claims.** Placeholders are visibly labelled "sample" in the demo.

## 2. Research that shapes the site

Full report: `reports/Büşem Rent A Car market analysis.md`.

- **Visitors:** 88.5% of arrivals are from Turkey (early 2026). → **Decided by Ayyan: a Turkish brand, so every word is written in Turkish first; English is the second language via a switch. No German.**
- **Competitors:** 10+ local firms, no global chains. British Rent A Car (since 1996), Pacific and Ayaz already claim 24/7 support and modern fleets; Oscar competes on price and no-deposit debit-card rentals. → "24/7" and "modern fleet" alone don't stand out. Lead with **a Girne office open around the clock** plus **flexible payment (debit, phone tap, pay on delivery)**, and compete on image and trust, not price.
- **Reviews:** link to the real Google reviews only; never write or paraphrase reviews onto the page.
- **Büşem online:** nearly invisible: no website, and the aggregators don't list it. → The site is their first real web presence, so the phone number, location and hours must be impossible to miss.
- **Most visitors arrive from Instagram on a phone.** → Phone first; the 3D must run on an ordinary Android phone.

## 3. Direction (step 2: design-taste-frontend)

Generator result: **"pairing"**: the car shown against a familiar reference, sharing one floor and one light.

- **Idea:** one car standing on a quayside floor with Kyrenia's harbour and castle as the reference behind it. The car stays on screen while the page scrolls, and the light moves from day to night to prove "open 24 hours".
- **Type:** Bricolage Grotesque 740, letter-spacing −0.025em for titles; Figtree 480 for menu and body. Both OFL; keep `OFL.txt`.
- **Colour:** taken from the scene's light: harbour stone, sea blue, evening amber. No preset purple, neon, glow or badges.
- **Avoid:** card trios, eyebrow labels, 01/02 numbering, uppercase mono labels, decorative rules.
- **Opening must say in 3 seconds:** car hire in Kyrenia, any hour → call or WhatsApp.

## 4. Page story (steps 2–3)

| # | Section | What it shows | 3D / motion |
|---|---|---|---|
| 1 | Opening | "Girne'de 7/24 araç kiralama" / "Car hire in Kyrenia, any hour". Buttons: Call, WhatsApp | Car on the quay, harbour behind; title over the floor, action beside the car |
| 2 | Proof | One complete featured car with transmission, seats, fuel, A/C (from the real fleet list) | Camera eases to a side view; title steps in from one edge |
| 3 | Clue | Close detail (key hand-over / dashboard) with the fact under it: "Open 24 hours, 7 days" | Camera moves in to the detail |
| 4 | Try | Visitor rotates the car (drag, touch or arrow keys), switches colour if the fleet has options | Controls held under the car |
| 5 | Difference | Same car, two times: daytime and 03:00. Captions at the seam: "still open" | Light and sky shift from day to night |
| 6 | Requirements & payment | Short answers: licence, age, deposit; payment by debit card, phone tap or on delivery (a lead message, not small print) | Flat HTML, no 3D |
| 7 | Fleet | Car categories side by side in a reading column (only real cars) | Small stills or the 3D car swapped per category |
| 8 | Find us | Map, address, hours, payment methods, link to their Google reviews | Static map embed, loaded on scroll |
| 9 | Contact | Call, WhatsApp, Instagram; the featured car returns beside the final buttons | Car comes back into frame |

Footer: name, address, phone, language switch, credits for 3D model and fonts.

Quality bar (step 3, done from the pipeline's description because `build-awwwards-quality-sites` is not installed): one hero idea, each section answers a new question, **native scroll** (no smooth-scroll library), compressed images with real `alt` text.

## 5. 3D (step 4)

ThreeUI has no car component and its package is React-only, so the scene is **custom Three.js**. ThreeUI's rules still apply:

- **One** 3D effect on the page: the persistent car scene. No extra shader backgrounds.
- All text, links and buttons are HTML over the canvas.
- Still image when WebGL is missing or reduced motion is on.
- Car model: a **free-licensed glTF** (CC0 or CC-BY, licence checked and credited), labelled as illustrative until the business's real cars are known. Target under 2 MB after Draco/meshopt compression.
- Harbour backdrop: a licensed photo or simple low-poly silhouette behind the car, sharing its light.
- Phone budget: pixel ratio capped at 1.5, shadows baked, render paused when off screen, the scene loads after first paint.

## 6. Motion (steps 5–6)

- **GSAP + ScrollTrigger** owns the large motion: one timeline that moves the camera and light between sections 1–5 and 9. Cleanup on resize; `matchMedia` for reduced motion goes straight to each still.
- **Emil Kowalski guides** own the small motion: button press, menu, language switch, drag feel on the car. Simple hovers and fades stay in plain CSS.
- What does **not** move: requirements, map, contact details.

## 7. Build (step 7, after approval)

- **Stack:** Vite + plain JavaScript + `three` + `gsap`. No React (least code; ThreeUI not used).
- **Languages:** Turkish is the default and the source text (`<html lang="tr">`, Turkish written first, not translated from English); English via a TR / EN switch that remembers the choice. One JSON file per language. Check Turkish characters (ç, ğ, ı, İ, ö, ş, ü) in both fonts and use `tr` locale for upper-case text (i → İ).
- **Files:** `index.html`, `src/main.js`, `src/scene.js`, `src/scroll.js`, `src/i18n/*.json`, `public/models/`, `public/img/`.
- **Hosting for the demo:** a static host (GitHub Pages, Netlify or Vercel). Deploy only after Ayyan approves.
- `.taste-skill/` (generator output) goes into `.gitignore`.

## 8. Polish and test (steps 8–9, after build)

- `impeccable`: critique, audit, then polish: hierarchy, wording in both languages, contrast, focus, performance.
- `playwright-cli`: phone and desktop, keyboard only, reduced motion, WebGL off, the call and WhatsApp links, console errors.
- Step 10 (`parallax-threejs`) only if the scene renders wrongly; that skill is not installed, so repairs would be done by hand.

## 9. Decisions needed from Ayyan

1. **3D approach**, options below (recommendation: A).
2. ~~Languages~~: decided: Turkish first, English second.
3. **Content from the business:** logo, fleet list and photos, prices (show or not), requirements, WhatsApp number.

| Option | What | Effort | Risk |
|---|---|---|---|
| **A. Scroll-driven car scene** (recommended) | Car stays on screen; camera and day/night light change per section | ~3–4 days | Medium: needs phone tuning |
| B. 3D hero + viewer only | 3D in the opening and the Try section; rest flat | ~2 days | Low; less memorable |
| C. Full harbour world | Car drives along a modelled Kyrenia coast road on scroll | ~1–2 weeks | High: custom modelling, heavy on phones |
