# Design Brief — Quick mobile / كويك موبايل
**Source of truth:** `./facts.json` (read and verified). All photos in `./photos/` inspected before writing.

---

## 1. Archetype

**Retail shop — product-grid / lookbook, with a "trusted neighbourhood phone counter" overlay.**

Justification straight from the data:
- `category` is **Cell phone store** — this is retail, not a service booking business. There is no appointment to make, so a services-and-booking archetype would be wrong.
- The photos confirm it hard: `photo-3` is a floor-to-ceiling **red accessory wall** — cases, cables, chargers, power banks, Chromecast, screen protectors, all merchandised in dense rows. `photo-6` is an **HONOR-branded storefront** with an HONOR 200 pull-up banner in front of it, i.e. this store carries flagship brand agency lines. `photo-1` is the street-level exterior sign on a busy Amman commercial street. This is a shop you walk into and buy a physical thing from.
- But `reviews` is empty and `menuOrServices` is empty, so a pure e-commerce grid has nothing real to price. The site must sell **the shop itself** — the stock wall, the brand names on the facade, the 645-review footprint, and the fact that it is open until midnight — and push every conversion to **call or WhatsApp**, which is exactly how phone shops in Amman actually transact.
- 9 photos is a genuinely rich set for this pipeline — enough to carry a photography-led page rather than an icon-led one.

**Layout geometry devices (build these, not a centered stack):**

1. **Asymmetric split hero with an off-bleed angled storefront photo.** Left ~46% = type block (eyebrow / oversized name / sub / CTA pair / rating chip). Right ~54% = `photo-6` (the HONOR storefront, the strongest single frame in the set) bleeding off the right and bottom edges inside a container rotated ~-3°, with a red rule running under the type block that continues *behind* the photo. On mobile it stacks, photo first, still off-bleed right.
2. **Bento mosaic gallery for the shop tour.** 9 photos is exactly the count that makes a bento sing: a 4-column CSS grid where `photo-3` (the accessory wall) spans 2×2 as the anchor tile, `photo-1` and `photo-6` (the two exteriors) take wide 2×1 tiles, and the remaining six fill 1×1 slots. Vary tile radii (0px on the anchor, 16px on the small ones) so it reads as designed, not as a uniform gallery plugin.
3. *(Supporting)* **Diagonal red section dividers** at ~2.5° between hero→about and offering→trust, echoing the angled hero photo so the geometry rhymes down the page.

---

## 2. Palette

Inferred directly from the storefront and interior photography: the Quick mobile identity mark is a **red "Q"** (`photo-1`, `photo-6`), the accessory wall behind the merchandise is a saturated **retail red** (`photo-3`), and both facades are **charcoal/near-black panels with silver-white lettering**. The palette is the shop's own signage, not a guess.

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#0E0E11` | Near-black charcoal — the facade panel colour; lets product photography glow |
| `--surface` | `#1A1A1F` | Raised cards, bento tiles, sticky nav bar |
| `--text` | `#F2F2F4` | Silver-white — the sign lettering |
| `--accent` | `#E02121` | The Quick mobile red — CTAs, the Q mark, diagonal dividers, rating ring |
| `--accent-2` | `#C9CCD4` | Cool brushed silver — eyebrows, hairlines, meta text, hover states |

**Contrast verification (against `--bg #0E0E11`, relative luminance ≈ 0.0055):**
- `--text #F2F2F4` on `--bg` → **≈ 17.8:1** — passes AA and AAA at every size.
- `--accent #E02121` on `--bg` → **≈ 5.05:1** — passes AA for normal text (≥4.5:1) and AA large. Safe for headings, links and icon glyphs on the dark background.
- `--accent-2 #C9CCD4` on `--bg` → **≈ 11.6:1** — passes AAA.
- ⚠️ **Do not put `--text` on `--accent`** (white on `#E02121` ≈ 3.5:1 — fails AA for body). On red-filled buttons use **`#0E0E11` text on `#E02121`` → ≈ 5.05:1`**, which passes; or keep buttons dark with a red border and red label.

**Body text pair to use: `--text #F2F2F4` on `--bg #0E0E11`.** Secondary/meta text uses `--accent-2 #C9CCD4` on `--bg`.

---

## 3. Type pair

- **Arabic:** **Readex Pro** (Fontsource: `@fontsource-variable/readex-pro`). Chosen deliberately over the reflexive Cairo/Tajawal pick — Readex Pro is a low-contrast, wide-aperture, slightly techy Arabic sans whose geometry sits naturally beside consumer-electronics branding. It has real weight range (200–700) and its Latin companion is metrically compatible, which matters on a bilingual page where Arabic and English sit in the same line box.
- **Latin display:** **Space Grotesk** (`@fontsource/space-grotesk`, 500/700). Its squared-off bowls and shortened terminals echo the blocky extruded channel letters on the actual storefront signs in `photo-1` and `photo-6`.
- **Latin body:** **Inter** (`@fontsource-variable/inter`) at 400/500 — neutral, screen-native, disappears behind the product photography. Readex Pro handles all Arabic at both display and body sizes.

**Hero typographic decision:** a small, wide-tracked silver eyebrow label (`--accent-2`, 12px, `letter-spacing: 0.28em`, uppercase — "AMMAN · KHALIL AS-SALEM ST." / "عمّان · شارع خليل السالم") sitting above an oversized two-word lockup where **"QUICK" is set at clamp(3.5rem, 9vw, 8rem) Space Grotesk 700 in `--text`** and **"MOBILE" directly beneath it at the same size but weight 300 in `--accent-2`**, with the red Q-dot motif as a filled circle replacing nothing — set as a standalone red disc tucked into the counter of the Q. Arabic sets the mirror: «كويك» heavy / «موبايل» light, right-aligned, same optical size. Tight leading (0.88) so the two words read as one stacked block.

---

## 4. Offering / services content

`menuOrServices` in facts.json is an **empty array** — there are **zero `[REAL]` line items** to source, so there is **no genuine menu/services list and no prices anywhere on this site**. This section still ships in full, built from the list below.

### GENERIC — CATEGORY-TYPICAL, NOT VERIFIED PER-BUSINESS FACTS, NO PRICES

Standard offerings any customer already expects from a cell phone store, cross-checked against what is visibly on the shelves in `photo-3` and on the facade in `photo-6` so the list stays honest to this shop's evident merchandise mix:

1. **Smartphones — latest models** `[GENERIC]` / **هواتف ذكية — أحدث الموديلات**
2. **Phone cases & covers** `[GENERIC]` / **جرابات وأغطية حماية**
3. **Chargers & cables** `[GENERIC]` / **شواحن وكيبلات**
4. **Power banks** `[GENERIC]` / **بطاريات متنقلة (باور بانك)**
5. **Screen protectors & tempered glass** `[GENERIC]` / **واقيات شاشة وزجاج محمي**
6. **Headphones & earbuds** `[GENERIC]` / **سماعات لاسلكية وسلكية**
7. **Smartwatches & wearables** `[GENERIC]` / **ساعات ذكية**
8. **Accessories: holders, memory cards, adapters** `[GENERIC]` / **إكسسوارات: حوامل، كروت ذاكرة، وصلات**

**Build rules for this section — non-negotiable:**
- Render as 8 cards in the sticky-stacking / grid treatment described in §6. Every card gets an outline icon + EN label + AR label. **No prices, no "starting from", no availability claims.**
- Do **not** print brand names as an inventory claim. HONOR is legible on the storefront in `photo-6`, but the site must not state "we are an authorised dealer for X" — the photo may show it; the copy may not assert it.
- Section header copy: **"What's on the shelves" / "شو في عنا"**, with a one-line honest qualifier beneath: *"A full accessory wall plus the current handset line-up — call or WhatsApp us for what's in stock today."* / *"جدار إكسسوارات كامل وأحدث الأجهزة — احكِ معنا واتساب تشوف المتوفر اليوم."* That qualifier is what makes an unpriced list feel deliberate rather than unfinished.

---

## 5. Trust / why-choose-us

Real numbers from facts.json — these are the strongest asset this business has and must be the loudest non-photo element on the page.

**Stat block (3 tiles + one supporting row):**

| Value | Label EN | Label AR | Source |
|---|---|---|---|
| **3.8** ★ | Google rating | تقييم جوجل | `rating` `[REAL]` |
| **645** | Google reviews | تقييم على جوجل | `reviewCount` `[REAL]` |
| **Open till midnight** | 7 days a week | ٧ أيام بالأسبوع | derived from `hoursRaw` `[REAL]` — every day closes at 12 AM or later; Sat 12:30 AM, Sun 1 AM |

The third tile is a legitimate derivation, not an invention: every entry in `hoursRaw` ends at 12 AM or later. Render the star as a **red arc ring filled to 76% (3.8/5)**, not five discrete star glyphs — see §6.

**Craft-pride lines (generic, category-appropriate, no unverifiable specifics):**
- **"Everything for your phone under one roof."** / **"كل شي لتلفونك بمحل واحد."**
- **"Open late — after work, after dinner, we're still here."** / **"فاتحين لوقت متأخر — بعد الدوام وبعد العشا، بتلاقينا."** *(grounded in `hoursRaw`)*
- **"Ask before you buy — we'll tell you straight what fits your phone."** / **"اسأل قبل ما تشتري — منقلك بالزبط شو بيزبط لجهازك."**

**Forbidden here:** years in business, number of customers served, "authorised dealer", warranty terms, staff count, founding date. None of these exist in facts.json.

---

## 6. Signature moment(s)

### PRIMARY — "645" count-up with a red rating ring that draws itself

This business has a **strong quantitative footprint (3.8 ★ / 645 reviews) and literally zero review text** (`reviews: []`). That data shape points to exactly one answer: make the *numbers themselves* the memorable object, because they're the only social proof that exists.

Build it as: when the trust section scrolls into view, a large **SVG ring in `--accent`** strokes itself clockwise from 12 o'clock to **76% of its circumference** (3.8 ÷ 5) over ~1.1s on a custom ease-out, while **"3.8" counts up** in the ring's centre in Space Grotesk 700 at ~clamp(3rem, 7vw, 5.5rem). Simultaneously **"645" odometer-rolls** digit-by-digit beside it (each digit a vertical strip translating up, staggered 60ms apart) with the label "Google reviews / تقييم على جوجل" fading in underneath. Ring stroke gets a soft red glow (`filter: drop-shadow(0 0 24px rgba(224,33,33,.35))`) so it reads as lit signage, matching the illuminated channel letters in the photos. Fires once, respects `prefers-reduced-motion` (jump to final state, no count).

### SUPPORTING BEAT 1 — Bento mosaic with duotone-to-colour wipe

The 9 photos in `photos/` enter the bento grid (§1) desaturated and tinted charcoal-red duotone; as each tile crosses the viewport threshold a **red wipe sweeps diagonally across it left-to-right and the tile resolves to full colour**, tiles staggered 80ms apart in reading order. On hover, a tile scales to 1.03 and lifts its neighbours' opacity to 0.6. Justified by the photo count — 9 real frames is enough that a plain grid would waste them, and the wipe direction reuses the hero's angle.

### SUPPORTING BEAT 2 — Magnetic dual-CTA cluster with a live "Open now" pulse

The Call and WhatsApp buttons — the only two real conversion actions this business has — sit as a paired cluster that **magnetically tracks the cursor** (translate up to 8px toward the pointer, spring-eased, releases on exit) with a red radial glow under the WhatsApp button. Beside them, a small chip computes from `hoursRaw` against the visitor's clock and shows **"Open now · closes 12 AM" / "فاتحين هلأ · بنسكّر ١٢ بالليل"** with a slow 2s red dot pulse, or the next opening time when closed. The cluster is duplicated in the sticky header after the hero scrolls past. Justified because `menuOrServices` is empty — with no prices to browse, contact *is* the product, so the CTA deserves the second-loudest motion on the page.

---

## 7. Section list

**8 sections, in order.**

1. **Hero** — asymmetric split, off-bleed angled `photo-6`.
   *Feeds:* `name`, `category`, `address`, `rating`, `reviewCount`, `photos[5]` (`photo-6`), `phoneIntl`, `whatsappNumber`.
   *Omissions:* none — full data available.

2. **About / story** — three short paragraphs max, bilingual. Grounded strictly in: a cell phone store on Khalil As-Salem Street in Amman, a full accessory wall and current handsets, open late seven days, and 645 Google reviews at 3.8★.
   *Feeds:* `category`, `address`, `plusCode`, `rating`, `reviewCount`, `hoursRaw`.
   ⚠️ **OMIT — no founding year, no owner name, no "since 19XX", no years-in-business, no family-business narrative.** facts.json has no bio text whatsoever. Keep this section to ~70 words per language and let the bento gallery do the storytelling.

3. **Offering — "What's on the shelves"** — the 8 `[GENERIC]` category items from §4, as a sticky-stacking / bento-adjacent card deck.
   *Feeds:* `category` (only). **`menuOrServices` is empty → zero `[REAL]` items.**
   ⚠️ **OMIT the narrow elements only:** no price column, no "from JOD X", no per-item stock badges, no model numbers. The section itself ships in full with all 8 generic items — it is never dropped.

4. **Trust / why-choose-us** — the §5 stat block, carrying the PRIMARY signature animation.
   *Feeds:* `rating`, `reviewCount`, `hoursRaw`.
   *Omissions:* none.

5. **Social proof** — **collapses into section 4**, per the brief's rule. `reviews` is `[]`.
   ⚠️ **OMIT: no quote carousel, no reviewer names, no star-by-star testimonial cards, no invented pull-quotes.** What ships instead: directly beneath the stat block, a single wide **"Rated 3.8 by 645 people in Amman"** band with two buttons — **"Read the reviews on Google"** → `mapsUrl`, and **"Leave a review"** → `reviewUrl` (both `[REAL]` URLs) — plus an Instagram tile linking `instagram` (`@quickmobilejordan1`) captioned "See the latest in store". This turns the missing quotes into an outbound trust gesture instead of a hole.

6. **Gallery / shop tour** — the bento mosaic, SUPPORTING BEAT 1.
   *Feeds:* all 9 entries in `photos`.
   *Omissions:* no captions naming products or prices — photos carry no verified metadata. Use neutral alt text ("Quick mobile storefront on Khalil As-Salem Street", "Accessory wall inside Quick mobile").

7. **Location** — embedded map + directions.
   *Feeds:* `lat` (31.995044), `lng` (35.8619666), `address`, `plusCode` (XVW7+2R Amman), `mapsUrl`.
   ✅ **lat/lng ARE present** → build a real pinned map: a dark-styled embedded map centred on the coordinates with a custom red `--accent` pin that **drops and ripples on scroll-in**. Directions button → `mapsUrl`. Show the Plus Code as selectable mono text beside the address — genuinely useful in Amman where street addressing is loose.
   ⚠️ **OMIT:** `addressAr` is null → do not fabricate an Arabic street address beyond the standard rendering noted in §8; no parking, transit, or landmark claims.

8. **Contact + Footer (hours)** — merged closing block: the magnetic dual-CTA cluster (SUPPORTING BEAT 2) over a full 7-row hours table.
   *Feeds:* `phoneLocal` (display: 07 9805 0999), `phoneIntl` (`tel:+962798050999`), `whatsappNumber` (`https://wa.me/962798050999`), all 7 rows of `hoursRaw` verbatim, `instagram`, `address`, `mapsUrl`.
   **Hours must render exactly as given, current day highlighted in `--accent`:** Sat 10 AM–12:30 AM · Sun 10 AM–1 AM · Mon–Thu 10 AM–12 AM · Fri 2 PM–12 AM.
   ⚠️ **OMIT:** `facebook` is null → **no Facebook icon in the footer.** Instagram only. No email address (none in facts.json) — no contact form that implies one; the form, if built at all, must be a WhatsApp deep-link composer, not an email submit.

---

## 8. Tone of voice

Write like someone who actually stands behind that counter on Khalil As-Salem Street — direct, warm, a little quick-witted, zero corporate polish. **Arabic is the primary emotional register and must be Jordanian-colloquial-leaning Modern Standard**, the way real Amman shop signage and Instagram captions read: short verbs, `منقلك`/`بتلاقينا`/`احكِ معنا`, never the stiff `نحن نقدم لكم أفضل الخدمات` machine register. **English is the secondary, functional register** — clipped, confident, present tense, no "we pride ourselves on" and no exclamation marks. Both languages ship on every page with a persistent AR/EN toggle and full RTL mirroring (layout, bento order, hero split, icon direction); Arabic should be the default on first load given the location.

**Example headline:**
- **AR:** «كل شي لتلفونك — بشارع خليل السالم، وفاتحين لنص الليل.»
- **EN:** "Everything for your phone — on Khalil As-Salem St., open till midnight."

*(These are natural equivalents, not literal translations of each other — build both from the meaning, never run one through a translator.)*

**Bilingual handling for the null fields** (`nameAr`, `categoryAr`, `addressAr` are all null — the build must fill them, not skip Arabic):
- **Name →** transliterate the real name only: **«كويك موبايل»**. Do not invent an Arabic trade name, do not translate it to «الموبايل السريع».
- **Category →** standard Arabic terminology: **«متجر هواتف خلوية»** (or «محل موبايلات» in the warmer body copy — both are standard, neither is a claim).
- **Address →** standard rendering of the real address: **«شارع خليل السالم، عمّان»**. Nothing added — no district, no building number, no landmark.
- The Plus Code `XVW7+2R Amman` stays in Latin characters in both languages; that is how Google renders it and how a visitor will paste it.

---

**Never appears anywhere on this site:** a price, a review quote, a reviewer name, a staff name, a founding date, a years-in-business figure, a warranty or repair-turnaround promise, a brand-authorisation claim, a Facebook link, or an email address. None of them exist in facts.json.
