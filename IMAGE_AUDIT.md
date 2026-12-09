# Image audit and replacement prompts

Only images that are actually used on a page are listed. Save each new image at the **exact filename** in `public/images/` (overwrite), then tell Claude to re-check the crop.

## Style suffix (add to every prompt)

> photorealistic, professional commercial photography, natural daylight, sharp focus, rich detail, high dynamic range, shot on a full-frame camera, 35mm lens, clean modern look, no text, no logos, no watermark, no close-up faces

Match the existing slider images (`hero/slide-1..4.jpg`, 2400x1350): bright, clean, saturated greens and blues, real-looking locations.

## 1. Page heroes (now full-width, the white fade covers the left ~45%)

The hero is about 1900x400 on desktop (~4.7:1) and `object-cover` crops it. Generate **21:9 (`--ar 21:9`), at least 3000 px wide**, with the key subject on the **right half** and calm, low-detail space on the left. Keep subjects away from the top and bottom edges.

| File | Page | Now | Problem | Prompt |
|---|---|---|---|---|
| `hero-plant-products.jpg` | Products | 1376x768, 104 KB | Too small and soft once stretched full-width | Fertiliser products arranged on a clean light surface on the right: a scoop of granules, a sealed bag, and amber and green liquid bottles, blurred green crop field behind, large calm empty space on the left |
| `hero-plant-about.jpg` | About | 1376x768, 89 KB | Very small, heavy compression | Aerial view of a fertiliser factory complex with clean warehouses and storage tanks, surrounded by lush green farmland in Tamil Nadu, India, soft clouds, factory on the right, open sky on the left |
| `hero-manufacturing.jpg` | Manufacturing | 1024x576, 367 KB | Lowest resolution of all heroes, will look blurry | Interior of a clean fertiliser production unit with stainless steel glass-lined reactors, pipework and walkways, bright even lighting, equipment on the right, calm wall on the left |
| `hero-world-map.jpg` | Intl. Business | 1024x512, 75 KB | Low resolution and it is a map graphic | Container ship at sunrise leaving a port with harbour cranes, calm sea, warm light, ship on the right, open sky on the left |
| `hero-plant-contact.jpg` | Contact | 1376x768, 156 KB | Small, used as a background | Modern fertiliser plant office and factory frontage, green lawn, clear sky, building on the right, calm space on the left |

## 2. Section images (16:10 frames)

Generate at **16:10, 2400x1500**.

| File | Page | Now | Prompt |
|---|---|---|---|
| `about-soil.jpg` | Home (about block) | 1264x848, 66 KB | Hands holding dark healthy soil with young green seedlings, shallow depth of field, warm morning light |
| `hero-tank.jpg` | Home | 1264x848, 137 KB | Rows of large stainless steel mixing and storage tanks in a clean fertiliser plant, walkways and pipework, strong perspective |
| `about-team.jpg` | About | 1376x768, 136 KB | Group of agricultural scientists and plant staff in hard hats and white coats standing in a green crop field beside the factory, wide composition, friendly and professional |
| `hand-plant.jpg` | Intl. Business | 1024x1024, 710 KB | Square image shown in a 16:10 frame, so it gets cropped. Regenerate at 16:10: a farmer's hands holding a young plant, green field behind, soft sunlight |

## 3. Product cards on Home (4:3 frames)

Generate at **4:3, 1600x1200**.

| File | Now | Prompt |
|---|---|---|
| `home-liquid.jpg` | 1024x1024, 97 KB | Clear plastic bottles of amber and green liquid fertiliser on a clean surface, green leaves behind, soft light |
| `home-bio.jpg` | 1056x944, 102 KB | Biostimulant: a glass beaker of dark humic extract beside fresh seaweed and a green seedling, clean white background with green accents |
| `home-custom.jpg` | 1056x944, 90 KB | Technician in a lab coat blending a custom nutrient formula, labelled sample bottles, bright laboratory |

## 4. Biostimulant cards on Products (16:8 = 2:1 frames)

Generate at **2:1, 1600x800**.

| File | Now | Prompt |
|---|---|---|
| `bio-humic.jpg` | 1472x960, 156 KB | Dark humic and fulvic acid liquid in a glass jar next to black humate granules, soft light, earthy tones |
| `bio-seaweed.jpg` | 1472x960, 115 KB | Fresh brown seaweed (Ascophyllum) on a clean surface with a bottle of seaweed extract |
| `bio-amino.jpg` | 1472x960, 151 KB | Amino acid powder and golden liquid in glass beakers, clean laboratory bench |

### Product groups with no image yet (cards look unequal in height)

Add these with the same 2:1 size and the `bio-` prefix, and I'll wire them into [ProductCatalog.tsx](src/components/sections/ProductCatalog.tsx):

| New file | Group | Prompt |
|---|---|---|
| `bio-botanical.jpg` | Botanical Extract Products | Fresh green medicinal plant leaves and a bottle of plant extract, clean surface |
| `bio-combined.jpg` | Combined Biostimulant Formulations | Several amber, green and brown biostimulant bottles in a row with seedlings |
| `bio-microbial.jpg` | Microbial and Enzyme Products | Lab petri dishes and a vial of liquid enzyme concentrate, bright lab |
| `bio-specialty.jpg` | Specialty, Vitamin, Antioxidant, Anti-Transpirant | Laboratory glassware with coloured liquids and a green leaf with water droplets |

## 5. Manufacturing equipment (about 4:3 frames)

Generate at **4:3, 1600x1200**. `eq-glr-real.jpg`, `eq-filterpress.jpg` and `eq-rvpd.jpg` are fine in size (900 KB to 1 MB). Check them only if the colour grading looks different from the new hero.

## 6. Footer and unused files

- `footer-bg.jpg` (1376x500, 71 KB) is shown full-width and looks soft. Prompt, 21:9 and 3000 px wide: *green crop field at sunrise, rows leading to the horizon, soft golden light, very calm*.
- Not used by any page, so no need to regenerate: `about-factory`, `cta-*`, `home-granulated/micro/organic/water-soluble`, `infra-*`, `lab-*`, `liq-*`, `market-*`, `npk-*`, `org-*` and others.

## Priority order

1. The five page heroes (they are the most visible and the full-width change makes small files obvious).
2. `footer-bg.jpg`.
3. Home product cards, the Products biostimulant cards and the four new group images.
4. Section images.
