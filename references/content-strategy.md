# CRF Content Strategy

Last updated: 2026-12-24 (Batch 12 published on top of the Utah launch; Batch 13 + Resource Run 12 with heroes)

## Operating model from January 4, 2027 (approved by Adam Chandler, Dec 30, 2026)
- There is no weekly page-count target. Success means completing the prioritized SEO items in Drax's weekly brief, each reported as done, partly done or not done with its URL, commit and publish date, plus Drax's 2-, 4- and 8-week ranking, traffic and lead results.
- Drax's Monday 6:00 AM MT SEO brief decides each production day's work. The directory day only picks the repo: PTF Monday, RDF Tuesday, ERF Wednesday, CRF Thursday, QA Friday. When a day has no brief item, improve existing priority-metro pages instead of creating new ones.
- Priority markets: Denver Metro and the Colorado Front Range, Greater Houston, Dallas–Fort Worth, Austin Metro, San Antonio, El Paso, Tucson and Phoenix. Refresh existing pages before adding new ones.
- New pages, consolidations, redirects, noindex changes and anything touching a protected provider placement need Adam's specific approval. The protected placements are Throne Ranger on PTF Houston, No Bull Waste Solutions on RDF East Houston/Baytown, and Old Pueblo.
- suburb pages chosen by population (e.g. Sunnyvale) are deferred unless Drax's analysis justifies them.

## Goal

Build a small number of genuinely local city pages that answer what a contractor or DIYer renting equipment in that
city actually needs to know, instead of scaling thin template pages. Quality over count.

## Phase 1: the DFW cluster

| Batch | Cities | Status |
|---|---|---|
| 1 | Arlington, Irving, Plano | Shipped 2026-10-02 (`b3a73d6`) |
| 2 | Frisco, McKinney | Shipped 2026-10-02 |
| 3 | Garland, Grand Prairie, Mesquite, Carrollton, Richardson | Shipped 2026-10-08 |
| 4 | Denton, Lewisville, Allen, Flower Mound, Mansfield | Shipped 2026-10-15 (navy headers; heroes deferred) |
| 5 | North Richland Hills, Rowlett, Euless, Wylie, DeSoto | Shipped 2026-10-22; heroes added `bc045b1` |
| 6 | Grapevine, Bedford, Cedar Hill, Burleson, Rockwall | Shipped 2026-10-29 with heroes |
| 7 | Little Elm, Haltom City, Keller, The Colony, Coppell | Shipped `d6e78b5` with heroes |
| 8 | Lancaster, Waxahachie, Duncanville, Hurst, Farmers Branch | Shipped 2026-11-12 with heroes |
| 9 | Midlothian, Cleburne, Southlake, Weatherford, Prosper | Shipped 2026-11-19; heroes added same day |
| 10 | Greenville, Sachse, Colleyville, University Park, Benbrook | Built 2026-12-03 with heroes (Balch Springs skipped) |
| 11 | Forney, Corinth, Murphy, Ennis, Seagoville | Built 2026-12-10 with heroes (Saginaw and Watauga skipped) |
| 12 | Saginaw, Terrell, Anna, Highland Village, Red Oak | Built 2026-12-17 with heroes (Watauga, Balch Springs, Crowley, Fate, Celina, Addison, Glenn Heights, White Settlement skipped) |

## Launch-city rebuilds (uniqueness rule, 2026-11-12)

The 15 launch cities (2026-09-27) used the shared simple template and scored as near-duplicates (cosine 0.93–0.98 after name swap). They are being rebuilt onto the rich layout, 3–5 per Friday, highest similarity first, with official sources only.

| City | Status |
|---|---|
| Mesa | Rebuilt 2026-11-13 (pavement-cut age rules, City gas check-and-wrap, TTC peak hours + Nov 15–Jan 1 moratorium, noise 6-12-6(F), Gateway Area); hero added 2026-11-13 |
| Tempe | Rebuilt 2026-11-13 (ROW permit types, permit life/as-builts, sec. 20-8 hours + off-hours authorization, barricading/haul/OS-OW permits, pavement surcharge, Valley Metro track access); hero added 2026-11-13 |
| Fort Collins | Rebuilt 2026-11-13 (excavation permit + ROW contractor license, encroachment/stockpiling permits, DCP, noise 7–8, dust rules, required C&D recycling); hero added 2026-11-13 |
| Greeley, Austin, San Antonio, Houston, Fort Worth, Dallas, Phoenix, Tucson, Scottsdale, Denver, Colorado Springs, Grand Junction | Pending (simple template) |

Run the similarity gate before each rebuild ships; record before/after in `published-pages.md`.

## Phase 1 resources: the Resource Run

| Guide | Status |
|---|---|
| `/resources/skid-steer-vs-mini-excavator` | Shipped 2026-10-02 |
| `/resources/what-size-excavator-do-i-need` | Shipped 2026-10-02 |
| `/resources/how-to-choose-a-boom-lift` | Shipped 2026-10-08 |
| `/resources/site-preparation-equipment` | Shipped 2026-10-08 |
| `/resources/equipment-rental-checklist` | Shipped 2026-10-15 (hero deferred) |
| `/resources/short-term-vs-long-term-rentals` | Shipped 2026-10-15 (hero deferred) |
| `/resources/telehandler-vs-forklift` | Shipped 2026-10-22 (hero deferred) |
| `/resources/utility-locates-before-digging` | Shipped 2026-10-22 (hero added `bc045b1`) |
| `/resources/jobsite-generator-sizing` | Shipped 2026-10-29 (Resource Run 5) |
| `/resources/trench-safety-basics` | Shipped 2026-10-29 (Resource Run 5) |
| `/resources/how-to-choose-a-scissor-lift` | Shipped `d6e78b5` (Resource Run 6) |
| `/resources/choosing-compaction-equipment` | Shipped `d6e78b5` (Resource Run 6) |
| `/resources/wheel-loader-vs-skid-steer` | Shipped 2026-11-12 (Resource Run 7) with hero |
| `/resources/choosing-concrete-equipment` | Shipped 2026-11-12 (Resource Run 7) with hero |
| `/resources/how-to-choose-a-trencher` | Shipped 2026-11-19 (Resource Run 8; hero added 2026-11-19) |
| `/resources/what-size-telehandler-do-i-need` | Shipped 2026-11-19 (Resource Run 8; hero added 2026-11-19) |
| `/resources/boring-vs-open-cut` | Built 2026-12-03 (Resource Run 9) with hero |
| `/resources/lane-closures-and-traffic-control` | Built 2026-12-03 (Resource Run 9) with hero |
| `/resources/what-size-skid-steer-do-i-need` | Built 2026-12-10 (Resource Run 10) with hero |
| `/resources/working-near-overhead-power-lines` | Built 2026-12-10 (Resource Run 10) with hero |
| `/resources/erosion-and-sediment-control` | Built 2026-12-17 (Resource Run 11) with hero |
| `/resources/hauling-rental-equipment` | Built 2026-12-17 (Resource Run 11) with hero |
| `/resources/what-size-forklift-do-i-need` | Built 2026-12-24 (Resource Run 12) with hero |
| `/resources/construction-dust-control` | Built 2026-12-24 (Resource Run 12) with hero |

How a guide works (no CMS):

- Types and the registry live in `app/lib/resources.ts` (`Guide`, `GuideSection`, `GuideBlock`, `guides`). Content
  lives in `app/lib/guide-content.ts`, with its own `sources` map plus shared sources exported from `city-content.ts`.
- `app/resources/[slug]/page.tsx` renders every guide (static params, metadata with canonical and OG/Twitter article
  tags, Article + BreadcrumbList + FAQPage JSON-LD, "The Short Answer", "On This Page", sections with per-section
  sources, related equipment, FAQs, related guides).
- Block types: `p`, `list`, `columns` ("Best for" cards; two to four columns) and `table`. Text can carry inline links written
  `[label](/path)`, rendered by `components/RichText.tsx`. Keep FAQ answers plain text (they go into JSON-LD).
- `publishedGuides` is derived from `guides`, so a city's `guides` links render as soon as a guide ships.
- `relatedEquipment` drives both the guide's equipment cards and the reciprocal "Guides for Renting ..." block on those
  equipment pages (`getGuidesForCategory`).
- Sitemap entries come from `guides`.
- Reconciled placeholders: the old `mini-excavator-vs-skid-steer` slug 308-redirects to
  `/resources/skid-steer-vs-mini-excavator` (`next.config.ts`); the "Excavator Rental Cost Guide" placeholder was dropped
  (no prices). The boom lift and site preparation topics shipped 2026-10-08; the rental checklist and short-term vs long-term guides shipped 2026-10-15; `resourceTopics` is empty.

Guide target: about 1,600 to 2,400 rendered words in `<main>`. Sizing and capability figures come from manufacturer
spec pages or brochures, each cited in the section that uses it; tables are labeled illustrative and size-class ranges
are drawn only from the cited examples. Safety points cite OSHA (29 CFR 1926 Subparts O and P), Texas Utilities Code
ch. 251 and Texas811 (lift guides also cite Subpart L and Texas Health and Safety Code ch. 752). Separate "best for" use cases instead of blanket claims. Link city pages only where a sourced city
fact fits.

## How a rich city page works

Rich content lives in `app/lib/city-content.ts`. The `City` type in `app/lib/locations.ts` has optional fields; a city
with `localIntro` renders the rich layout in `app/locations/[state]/[city]/page.tsx`. All other cities keep the shared
template unchanged.

| Field | Use |
|---|---|
| `metaDescription` | Unique meta description |
| `localIntro` | Header paragraphs: where the city is and what kind of work dominates |
| `useCaseContext` | Two to four paragraphs on local work, access and site conditions |
| `featuredEquipment` | Six `{ slug, reason }` items, each with a local reason. Links to `/equipment/<slug>` |
| `siteConsiderations` | Verified local rules and conditions, each with official or primary `sources` (rendered as external links) |
| `nearbyCities` | Reciprocal same-state links to built pages only. Cities without it list every other city in the state |
| `faqs` | Four city-specific FAQs, distinct from other cities. Emitted as FAQPage JSON-LD |
| `heroImage` | 3:2 hero beside the H1 and the Open Graph image. See `hero-image-style.md` |
| `guides` | Planned guides. Render only when published |

## Page target

- About 1,200 to 1,500 rendered words in `<main>`.
- A distinct angle per city, driven by what the city's own documents say about it. Batch 1:
  - Arlington: commercial and infill work between Dallas and Fort Worth, the Entertainment District; lifts, telehandlers, generators.
  - Irving: Las Colinas offices and warehouse/logistics work next to DFW Airport; forklifts, telehandlers, scissor lifts.
  - Plano: a built-out suburb (about 6% of land left) redeveloping on tight lots; compact equipment.
- Batch 2: Frisco (new ground in the north: grading, utilities, pads); McKinney (historic downtown infill and growth at the edges).
- Batch 6 (next uncovered DFW cities below DeSoto by 2020 Census):
  - Grapevine: ROW work calendar (Main Street Fest / GrapeFest and holiday no-work weeks), potholing and boring rules, DFW Airport airspace.
  - Bedford: compact, built-up ~10 sq mi city; grading permit for all soil disturbance, stormwater inspection before work, 4-hour lane closures.
  - Cedar Hill: Balcones Escarpment terrain and open-space goal; ROW conditions (7–4 weekdays, nightly fencing, no open street cuts).
  - Burleson: I-35W growth and Chisholm Summit master-planned community; ROW locate request, no street cuts, grading/floodplain forms.
  - Rockwall: Ordinance 05-45 hours incl. fueling and deliveries; fill material permits (sheepsfoot, 8–12 in lifts); Lake Ray Hubbard takeline.
- Batch 7 (2026-11-06): Little Elm (lake-area growth, Town ROW + 48 h water/sewer locate, 1-acre drainage plans); Haltom City (ROW utility permit, City not on one-call, 48 h PW dispatcher); Keller (6 a.m.–7 p.m. weekdays / 8–6 weekends, loading 6 a.m.–10 p.m., ROW + grading permits); The Colony (grading/SWPPP before dirt moves, floodplain, SH 121/FM 423 TxDOT driveways, overnight equipment noise); Coppell (ROW Mon–Fri 7–7 only, lane closures 9:30–3:30, residential construction noise, DFW airspace).
- Resource Run 6: how-to-choose-a-scissor-lift; choosing-compaction-equipment.
- Batch 8 (2026-11-12; next uncovered DFW cities below Coppell 42,983 by 2020 Census: Lancaster 41,275, Waxahachie 41,140, Duncanville 40,706, Hurst 40,413, Farmers Branch 35,991; the Texas places ranked between Hurst and Farmers Branch are outside DFW):
  - Lancaster: Code sec. 24.09.049 ROW hours (excavation/boring 7–7; inspected work 7 a.m. to 30 min before sundown M–F; Saturday by Thursday-noon notice), PE-sealed trench design over 5 ft, grading permit + floodplain fill 95% SP, construction-equipment noise exemption 7–7.
  - Waxahachie: Ellis County seat, historic core vs growth; 1-acre grading rules (plans, SWPPP, sign, inspected BMPs, letter of authorization), floodplain permits, after-hours inspection cost.
  - Duncanville: built-out suburb; 14-day ROW permits, City locates within 5 days, MGO safety inspections, no missile boring, 36 in bore depth, 72 h open-excavation limit, same-day spoil removal, 1 in plates, 10-business-day restoration; 10 p.m.–7 a.m. noise.
  - Hurst: built-out Mid-Cities; ROW permits for ground and aerial work (ROWay), construction permit covers private land disturbance, bonds for street/curb cuts, permit-number locates, floodplain permit includes equipment storage.
  - Farmers Branch: ROW 7–4 M–F, lanes 9–3:30, 3-business-day City locates, steerable bores, 95/90% backfill, street-cut restoration (3,600 psi in 72 h, plated), Ord. 3839 construction hours near homes.
- Resource Run 7: wheel-loader-vs-skid-steer (Deere 318 P/334 P/244 P/344 P/644 P pages; OSHA 1926.602(a); TxDMV); choosing-concrete-equipment (Multiquip MC94P, Whiteman J36B65, Husqvarna K 770; OSHA 1926.701/.702 and 1926.1153 Table 1). Concrete equipment had no guide before this run; wheel loaders had one.
- Batch 9 (2026-11-19; next uncovered DFW cities below Farmers Branch 35,991 by 2020 Census: Midlothian 35,125, Cleburne 31,352, Southlake 31,265, Weatherford 30,854, Prosper 30,174; no swaps):
  - Midlothian: Eagle Ford clay standards (Ord. 2010-28: geotech report, heave limits, 8-in lifts, trench backfill testing), Escarpment Zone no-build rules (Ord. 2004-66), ROW Ord. 2019-02 hours (7 a.m. to 30 min before sundown, rush-hour limits, no work within 50 ft of City lines after hours, backfill before sunset).
  - Cleburne: Johnson County seat; ROW permits, concrete streets/driveways bored not cut, 60-month no-cut rule on new asphalt, school-route sidewalks, 2-year maintenance; public infrastructure hours 7–7 weekdays, 8–6 Saturday.
  - Southlake: tree protection before grading (Earth Disturbance + Tree Protection permits), septic-to-sewer conversions, City review of Texas811 tickets in ROW/easements, 7 a.m.–9 p.m. Mon–Sat, TxDOT roads (FM 1709, FM 1938, SH 114).
  - Weatherford: Grading or Site Development Permit for any surface disturbance, detention first, no directional boring along 12-in+ mains, 24-hour cover on high-traffic streets, 42-in water cover, City-owned electric utility.
  - Prosper: Town not on 811 (Town locate request with ROW number), contractor registration + ROW permit, precon rules (plywood under minis/bore rigs, tarps, 3 p.m. dig stop, no weekends, no missiles, 36-in bores), developer hours under the General Construction Notes.
- Resource Run 8: how-to-choose-a-trencher (Toro TRX-16; Ditch Witch CX series and RT45 literature; OSHA 1926.651/.652; Texas811) — trenchers were the only equipment category without a dedicated guide; what-size-telehandler-do-i-need (Genie GTH-5519/636/844/1056 spec sheets; OSHA 1926.1400 scope; 1926.602(c)/(d); HS 752) — sizing guide parallel to what-size-excavator; telehandler-vs-forklift stays the comparison/load-chart/training guide and is linked, not repeated.
- Batch 10 (2026-12-03; next uncovered DFW places below Prosper 30,174 by 2020 Census: Greenville 28,164, Balch Springs 27,685, Sachse 27,103, Colleyville 26,057, University Park 25,278, Benbrook 24,520; Balch Springs swapped for Benbrook because its code of ordinances refuses fetches, its linked subdivision and stormwater documents return 404, and its ROW fee sources conflict):
  - Greenville: Hunt County seat on I-30; Aug. 2026 ROW Construction Policy (third-party inspector, white lining, bore concrete streets/driveways, test holes at every City line crossed with 36-in separation, bore pits 5 ft from roadway, stem marks, 7 a.m.–4 p.m. weekdays, noon-Friday stop near City mains, 2-hour thoroughfare closures, school-street hours); City Code Art. 22.09 closures (PE-sealed TCP, 5 days ahead).
  - Sachse: SH 78/PGBT; Engineering Design Manual 2026 (moisture conditioning 60–96 in by swell, PVR 4.5 in, sulfates >6,000 ppm double lime); Standard Construction Details notes (8-in lifts at 95% standard Proctor, closures 9 a.m.–3:30 p.m., PE-sealed TCP 10 business days ahead, PE-sealed trench safety plan, 4,000 psi paving); ROW packet (City line locates 48 h, TxDOT/NTTA permits); noise defense 7 a.m.–9 p.m.
  - Colleyville: SH 26 large-lot rebuilds; Urban Forestry packet (protected 6 in/15 ft, CRZ 1 ft per inch, orange fence before permits, bore under CRZ); New Dwelling Guidelines 2025 (no site work before permit, 7 a.m.–6 p.m. Mon–Sat incl. holidays, 70% vegetation, CRZ grading limits); Demolition Guidelines (no staging before permit); City not on Texas811 for water/sewer.
  - University Park: 3.7 sq mi Park Cities teardown market; Job Site Rules (fence on site, 8-neighbor notices, no parkway rutting); Building Permits FAQ (hours, holidays, >50% demolition rule, no building over easements); Demolition Requirements (sewer cap-off, rat abatement, 6-ft fence); ROW code 3.14.081–.089 (10 working days, no-cut policy, 9–3:30 closures, weekday-only boring, daily backfill); City locates for water, sewer, traffic and fiber.
  - Benbrook: I-20/US 377; seasonal construction hours (7–6 standard time, 7–8 DST; public infrastructure weekdays, Saturdays by request); ROW excavation application (Benbrook Water Authority locates water/sewer, franchise lines 2 ft below public); Design Standards (ROW license before excavation permit, NCTCOG Items 402/504); iSWM Criteria Manual Oct. 2026 (1-acre sediment controls).
- Resource Run 9: boring-vs-open-cut (city bore/no-cut rules across Greenville, Cleburne, McKinney, Grapevine, University Park, Colleyville, Cedar Hill, Burleson, Weatherford, Midlothian, Grand Prairie, Prosper, Duncanville, Garland, Mesquite, Benbrook; OSHA 1926.651(b); Utilities Code 251) — no guide covered method choice for street crossings; lane-closures-and-traffic-control (2025 TMUTCD Revision 1, effective Nov. 18, 2026: 6B.01, Tables 6B-3/6B-4A, 6N.01, 6C.02, 6C.05, 6D.01; OSHA 1926.200(g)(2), 1926.201(a), 1926.651(d); closure windows from 13 city pages) — no guide covered traffic control. CTL-vs-skid-steer and silica ideas were dropped because skid-steer-vs-mini-excavator and choosing-concrete-equipment already cover them.
- Batch 11 (2026-12-10; next uncovered DFW places below Benbrook 24,520 by 2020 Census: Saginaw 23,890 and Watauga, then Forney 23,455, Corinth 22,634, Murphy 21,013, Ennis 20,159, Seagoville 18,446; Saginaw and Watauga skipped because their construction and right-of-way codes are only on municode, which returned a bot check to every fetch, so Ennis and Seagoville, next in order, replaced them):
  - Forney: US 80, Kaufman County blackland prairie; Construction Inspections hours (residential 7–6 weekdays, 8–6 Sat; commercial to sunset; no Sundays); franchise ROW/easement permit (boring cutoffs 4 p.m. Mon–Thu and noon Fri, daily rig sign-off, mat, video of services, written notice, 5-gal absorbent, Fire Marshal spill report, City locate line and phased locates, Texas811 number, competent person, inspector before pavement cuts); Code 3.08.133–.135 encroachments (Ord. 24-21); Engineering Design Manual (6% lime PI <15, 95% at +2% embankment, 6 in topsoil, no backfill before inspection, 4:1 daylight slopes).
  - Corinth: I-35 corridor, Denton County; ROW Permitting page (contractor registration, Civic Access, City locates, permit on site); ROW Permitting and Construction Manual (dig hours 7–4:30 Mon–Thu, to 11:30 Fri; 48 h notice; thoroughfare peaks 7–9 and 3–6; 3x3 sign; 72 h posting; 48 in under pavement, 24 in parkway; 2 ft crossings potholed; no jetting or missiles; pits 5 ft off roadway; bore concrete; no cuts in new asphalt 60 months; median tree bores 48 in, fence 12 in outside drip line; 5-in lifts at 95%; vacuum excavator containment; 14-day stabilization).
  - Murphy: FM 544 commuter city, Collin County; Code 16.04.091 (2 City working days; TxDOT permit plus City permit); ROW/Easement permit form (no boring Fridays, City and NTMWD locates, 48 h, 14-day locates, permit after first locate, lane closure plan, TMUTCD); noise 9 p.m.–7 a.m.; Civil Construction Plan checklist (OpenGov, 4:1, interim drainage maps, FEMA note, tree survey, moisture conditioning note, ~3-week review); standard details list.
  - Ennis: I-45, SE Ellis County; Infrastructure Design Standards Oct. 2024 (asphalt residential streets 30 ft B-B in 50 ft ROW, 2.5 in Type C over 8 in base; concrete collector/commercial on 8 in lime with 4-day mellowing for sulfates; proof rolling; joints sawed in 24 h, sealed in 96 h; 7 days or 3,200 psi; street cuts only with written approval; TxDOT Dallas District first; 40 in water cover; inspector overtime); ROW application (City locates before applying, 48 h notice, police and fire 24 h via dispatch, door hangers).
  - Seagoville: Highway 175, SE Dallas County; Code 21.13 Div. 2 (Ord. 14-2017: 7 a.m. to 30 min before sundown weekdays, Saturday by Thursday-noon notice) and Div. 3 (Ord. 29-2018: thoroughfare closures barred 6:30–9 and 3:30–7, open by sunset, 24 h police/fire notice, barricading by traffic-control firm or approved staff, same-day trenching and 200 ft limit, double saw cut, 2-year warranty, 1 h backfill notice, 95% at -2/+4, fencing, silt fence, dust stop).
- Resource Run 10: what-size-skid-steer-do-i-need (Bobcat S510, S590, S650, S770, T66, T76 published specs; Forney, Ennis, Seagoville, Murphy tie-ins) — existing loader guides compare machine types but none sized a skid steer; working-near-overhead-power-lines (Texas HS ch. 752; OSHA 1926.600(a)(6), 1926.1400 scope, 1926.1408 Table A and encroachment precautions, 1926.1409, 1926.1411 Table T; Corinth and Weatherford utility lists) — power lines were only a short section in the boom lift and telehandler guides. A planned erosion-control guide was dropped because the TCEQ site was down (temporary homepage; all stormwater pages 404) and its sources couldn't be verified.

- Batch 12 (2026-12-17; Saginaw first, then the next uncovered DFW places below Seagoville 18,446 by 2020 Census, Handbook of Texas figures: Saginaw 23,890, Terrell 17,465, Anna 16,896, Highland Village 15,899, Red Oak 14,222; Watauga and Balch Springs skipped again (municode 403 bot check), Crowley, Fate and Celina skipped (City PDFs behind a bot check), Addison (PDFs 403), Glenn Heights (ecode360 login), White Settlement (right-of-way guidance matches Saginaw's)):
  - Saginaw: SH 496, north Tarrant County, Burrus Mill history; Ord. 2026-31 ROW article (annual registration to Dec 31, homestead fee waiver, development/CIP/building permit exception, 10-working-day review, 45/60-day expirations, on-site pre-construction inspection, 48 h door hangers, 7–7 / Sat 9–5 hours, inspected work 7–4 Mon–Thu and 7–11 Fri, arterial closures 9–3 and school zones 9–3:30, half-roadway limit, 4 p.m. plating, 24 in depth, 2 ft/3 ft clearances, trenchless obligation, 95% within 18 in of street, silt fence overnight, 60-day restoration, 2-year call-back, sewer lateral video); Public Works permit guidance (no open cut without written OK, no missiles, street pads, 2 ft off back of curb, doweled curb cut-outs).
  - Terrell: US 80/SH 34/SH 205, northern Kaufman County; TCSS Dec. 2022 (sulfates citywide, no lime on public improvements, none under fire lanes, +2 in pavement if lime skipped on private paving, 95% at +2% above optimum, 7–6 weekdays, Sat from 8, Sunday by permission, weekend inspection by Wednesday-noon request, no backfill before inspection, independent lab results in 3 days, PE trench safety plan, 6 ft from high voltage, street cut permit for franchise utilities, streets passable daily, 48 in water cover, topsoil separation, matting on ROW and slopes over 6:1, Bermuda sod on ditch slopes over 6:1); ROW/excavation permit form.
  - Anna: SH 5/FM 455, north-central Collin County; Line Locates page (City not on 811, permit + 811 ticket + aerial, 48 business hours); ROW Construction Permit Oct. 2025 (hand-verify, pothole before boring, no excavator potholing, no boring after 5 p.m., 9–3:30 closures, hydrant meter, SW3P/NOI copy, slurry vacuumed, staff near 12 in+ lines, lab test per foot over 3 ft at 95/90%, plate cores, 14-day repair, 10-day restoration); Art. 10.03 (no-cut policy, 3/5 ft from mains, bore marks, daily pit backfill at 90%, arrow boards, 36 in cones).
  - Highland Village: I-35E/FM 407 on Lewisville Lake, southern Denton County; Construction Sites page and code Div. 2 (7–7 weekdays, Sat 9–5, no Sundays/holidays, deliveries weekdays only, no excavation Friday noon to Monday 7 a.m., screened interior work, erosion control and stabilized site, trash, restrooms, permits withheld); Div. 3 (street excavation permit, bored crossings, 48 working-hour locates, 50 ft after-hours rule near City lines, cement-stabilized sand, 8 in CTB, 4 in HMAC, fire/police notice); Div. 4 (barricade plan 5 business days, peak-hour limits, plating).
  - Red Oak: I-35E, northern Ellis County; ROW Instructions (free registration to Dec 31 of the following year, DFW contact, 10 business days, plans at 1 in = 50 ft, PW coordination); Code 13.06 Div. 1 (811 notice, 48 h info to PW, SUE Quality Level A before excavation or boring, GIS doesn't count, 8–5 weekday hours and boring, after-6 p.m. approval, no holidays, 3x3 sign 24 h ahead, 95% under streets or NCTCOG 6.5.2(d) concrete cap, half-roadway limit, lights on cuts after 6 p.m., thoroughfare closures 8:30–4 with arrow board, SWPPP evidence, restoration); Div. 3 (under-4-hour TCP exception).
- Resource Run 11: erosion-and-sediment-control (TCEQ construction stormwater page and 2023 CGP TXR150000: 1-acre and 5-acre thresholds, SWP3, site notices 20961–20964, NOI via STEERS, perimeter controls, 10-acre basins at 2-yr/24-h or 3,600 cu ft per acre, tracking, velocity dissipation, washout Part VI, 14-day stabilization, 14-day and half-inch-storm inspections, 50% cleanout; Terrell, Saginaw, Seagoville, Anna, Red Oak, Highland Village tie-ins) — the guide planned on 2026-12-10 and dropped while TCEQ was down; hauling-rental-equipment (Transportation Code 547.401/.402/.405 brakes and breakaway, 521.081 Class A, 49 CFR 383.91 Group A, 393.130 and 393.106 securement, TxDMV size and weight, existing manufacturer weights; Highland Village, Arlington, Saginaw tie-ins) — towing was only a few short paragraphs across five guides. Wheel-loader sizing was considered and dropped (overlaps wheel-loader-vs-skid-steer and site prep data).
- Batch 3 (chosen by 2020 Census size among uncovered DFW cities; Denton skipped because its site couldn't be verified):
  - Garland: a largely built-out first-ring suburb converting older industrial buildings and repositioning aging retail; forklifts, scissor lifts, compact equipment.
  - Grand Prairie: Great Southwest Industrial District warehouse and distribution builds plus Joe Pool Lake residential; telehandlers, booms, rollers; TxDOT, floodplain and airport rules.
  - Mesquite: new ground south of Cartwright Road and along I-20 versus aging north; excavators, rollers, trenchers; creeks and airport.
  - Carrollton: transit-oriented infill around the Downtown Carrollton and Trinity Mills DART stations; telehandlers, lifts, compact equipment; strict noise and generator hours.
  - Richardson: modernizing existing buildings in the Innovation District and older Enhancement Area corridors; scissor and boom lifts, forklifts, generators.

## Sourcing rules

- Verify every local fact against an official or primary source: city code, permit and right-of-way manuals,
  comprehensive plans, Texas statutes and Texas811, NWS, USDA NRCS, OSHA, FAA. Record each in `published-pages.md`.
- Say what a rule covers. Many city rules apply only to right-of-way work; say so on the page.
- When a fact can't be verified for the specific city, phrase it at the level the source supports (for example, Plano
  soils are described through USDA's "north of Dallas" Blackland Prairie description, plus a pointer to the Web Soil Survey).

## Never

- Prices or rate ranges.
- Population, growth or market statistics without a source.
- Claims about which providers serve a city, or how many.
- Landmark misuse in copy or images (a landmark appears only when an official source names it, for example the
  venues in Arlington's right-of-way event rules).
- Filler, generic openers, "whether you're".
- Live links to pages that don't exist yet.

## Linking

- Each rich page links to its six featured equipment categories and "View All Equipment".
- Nearby links are reciprocal and point only at built pages (see the link map in `published-pages.md`).
- Guides link only once published.

## Friday QA — 2026-10-09

**Fixed** (`4037b89`)

- banned-phrase wording removed from `app/lib/category-content.ts`.
- Genie Z-30/20N citation updated to the 2026 US spec sheet (weight 14,421 lb).
- `/resources` Coming Soon grid now uses 4 columns only when there are more than two cards.

**Open / not fixed**

- The Garland and Mesquite source discrepancies are still unresolved (report only; see the notes in `published-pages.md`).
- Guide word counts run slightly over target (report only).
- Denton was built 2026-10-15 after cityofdenton.com became readable via WebFetch (Mac curl still hits Cloudflare). Heroes for Batch 4 and Resource Run 3 are deferred to Friday QA / GenerateImage.
- The GitHub connection on the old duplicate Vercel project `construction-rental-finder` is being handled separately. Don't touch Vercel from QA.

## Friday QA — 2026-10-16

**Checked, no content change**

- Garland and Mesquite discrepancies re-checked. Garland: the ROW directives (rev. 2006) and the utility checklist still give different ROW work hours, so the page keeps stating neither. The only hours figure it gives is 7 a.m.–8 p.m. from Ordinance 7079 (work next to homes). Mesquite: the City's Noise Ordinance page (fetched 2026-10-16) still reads "8:00 P.M. until 9:00 A.M. Saturday–Sunday & Holidays", which is garbled, so the page keeps only the weekday 7 a.m.–8 p.m. figure and says weekend and holiday hours differ. Both are handled; the open item is closed unless the City corrects its page.
- Lewisville noise hours: the live page states no construction hours. Sources disagree. The municode copy of Code § 9-5 (Ord. 3741-02-2010, as of 2016) gives 6 a.m.–8:30 p.m. weekdays June–September, 7 a.m.–8:30 p.m. weekdays October–May, 8 a.m.–8:30 p.m. Saturday and 10 a.m.–8:30 p.m. Sunday. A 2026 third-party summary says 7 a.m.–8 p.m. Mon–Sat under "Ch. 18". The current official code couldn't be loaded (municode is JavaScript-only), so no hours were added. Add them only after reading current § 9-5 on library.municode.com/tx/lewisville.
- Batch 4 and Resource Run 3 heroes (24d3020) are all 1080x720 WebP files between 108 and 218 KB.
- Crawl of the live sitemap (60 URLs): all 200, titles, descriptions and canonicals present, no duplicate titles, no broken internal links. 41 titles run over 65 characters because of the " | Construction Rental Finder" suffix (template; not changed).

**Open / not fixed**

- Guide word counts still run slightly over target (report only).
- Boom lift guide hero decal is still open (minor).

## Batch 8 notes — 2026-11-12

- Heroes shipped with the pages (GenerateImage, 1080x720 WebP, see hero-image-style.md).
- Provider data (`provider-data.generated.ts`) was not regenerated; new pages get the DFW Metro regional fallback via `cityPageRegions`. Re-run `node scripts/import-providers.mjs` only when Adam updates the directory.

## Batch 9 notes — 2026-11-19

- Heroes: shipped with the pages as navy headers, then added the same day for all 5 cities and both guides (see hero-image-style.md).
- Similarity gate run on the rendered box build against all 55 city pages: all five PASS (max cosine 0.381, Midlothian vs Lancaster). See published-pages.md.
- Provider data not regenerated; new pages use the DFW Metro regional fallback via `cityPageRegions`.
- Next in line for Batch 10 (verify first): the next uncovered DFW places below Prosper 30,174 by 2020 Census.

## Batch 10 notes — 2026-12-03

- Built and gated on the box while the Mac was offline; applied from a ready package (parts + heroes + apply script). Heroes ship with the pages (see hero-image-style.md).
- Similarity gate on the rendered box build against all 60 city pages: all five PASS (max cosine 0.408, Sachse vs Frisco). See published-pages.md.
- Provider data not regenerated; new pages use the DFW Metro regional fallback via `cityPageRegions`.
- Next in line for Batch 11 (verify first): next uncovered DFW places below Benbrook 24,520 by 2020 Census (Saginaw 23,890, then Watauga and Forney per the 2020 popest base); Balch Springs 27,685 stays open until its code and documents can be read.

## Batch 11 notes — 2026-12-10

- Built on the Mac from box-prepared parts; similarity gate run on the box against the Mac's rendered build. Heroes generated with Flux.1-schnell (AI Horde) because GenerateImage wasn't available this run; manufacturer-style decals inpainted before encoding (see hero-image-style.md).
- Similarity gate against all 65 city pages: all five PASS (max cosine 0.407, Forney vs Benbrook). See published-pages.md.
- Provider data not regenerated; new pages use the DFW Metro regional fallback via `cityPageRegions`.
- Next in line for Batch 12 (verify first): Saginaw 23,890 and Watauga (both need their municode chapters read), Balch Springs 27,685 (still open), then the next uncovered DFW places below Seagoville 18,446 by 2020 Census.

## Batch 12 notes — 2026-12-17

- Built on the Mac from box-prepared parts; similarity gate run on the box against the Mac's rendered build. Heroes: Saginaw and Highland Village from FLUX.1-dev, the rest from Flux.1-schnell via AI Horde; decals and badges inpainted before encoding (see hero-image-style.md).
- Similarity gate against all 70 city pages: all five PASS (max cosine 0.401, Terrell vs Forney). See published-pages.md.
- Provider data not regenerated; new pages use the DFW Metro regional fallback via `cityPageRegions`.
- Next in line for Batch 13 (verify first): Princeton (not evaluated this run; check its 2020 count and documents), White Settlement (only if a distinct local angle can be sourced), then the next uncovered DFW places below Red Oak 14,222 by 2020 Census. Watauga, Balch Springs, Crowley, Fate, Celina, Addison and Glenn Heights stay open until their codes or documents can be read.

- Batch 13 (2026-12-24; next uncovered DFW places below Red Oak 14,222 by 2020 Census that could be sourced from official documents: Forest Hill 13,955, Melissa 13,901, Royse City 13,508, Fairview 10,372, Roanoke 9,665. Princeton evaluated and skipped (ordinances on municode, 403; engineering page "coming soon"). Watauga, Balch Springs, Crowley, Fate, Celina, Addison, Glenn Heights still blocked; White Settlement still not distinct from Saginaw; Trophy Club 403; Azle bot challenge):
  - Forest Hill: I-20/820 and SH 496, south central Tarrant County; art. 10.04 (permit, TMUTCD, restoration bond, boring may be required, drainage obstruction, NCTCOG specs); ROW use permit (reviewed route map, bore details, locates marked, pre-construction meeting); grading permit (fill cubic yards, erosion control plan, 180-day invalidation); noise art. 8.03 (7–7 weekdays, Sat from 8, no Sunday, 500 ft after-hours rule).
  - Melissa: US 75, north central Collin County; design manual (ECP for all sites regardless of size, City notice under 1 acre two days prior, dust wetting, 14-day stabilization, inspections every two weeks and after half-inch storms, SUE quality levels); utility installation request (48 h notice, BMPs, 91st-day expiry); sidewalk/driveway/culvert permit (NCTCOG standards).
  - Royse City: SH 66, NE Rockwall County; locates page (not on 811, 72 h, white paint, no weekends); ROW permit (Mon–Fri 7–6); Section 7 (sheepsfoot fill, grading permit, PE plans, concrete streets bored, 95% backfill, no jetting, grass in 21 days, 3:1 slopes).
  - Fairview: FM 1378 and SH 5, central Collin County; ch. 15 (registration by Sept 30, no-cut policy, trenchless preference, deeper boring or open cut near mains, dry bores under 5 ft, bore depth marks, hours, lane closures, 3x3 sign, daily backfill, 10-working-day restoration, 90-day invalidation).
  - Roanoke: US 377 and SH 114, south central Denton County; construction requirements (no tracked equipment on streets, timbers/tires/mounded earth, 7–7 weekdays and 9–5 Saturday, 1,000 ft after-hours rule, Sunday consent, pre-con 5 working days, inspector 2 working days, NOI copy, SWPPP on site); general standards (traffic control plan).
- Resource Run 12: what-size-forklift-do-i-need (Toyota core IC pneumatic 3,000–6,500 lb at 24 in load center and right angle stack; OSHA 1910.178 load center, data plate, attachments and markings; 1926.602(d) operator training) — forklift sizing wasn't covered by telehandler-vs-forklift; construction-dust-control (30 TAC 111.145 over one acre; Melissa dust wetting; OSHA silica housekeeping and Table 1 pointer) — dust was only mentioned in passing in other guides.

## Batch 13 notes — 2026-12-24

- Batch 12 was published first as merge commit `c902d35` on top of the Utah launch (c4cd606).
- Similarity gate against all 75 city pages: all five PASS (max cosine 0.364, Forest Hill vs Lancaster). See published-pages.md.
- Provider data not regenerated; new pages use the DFW Metro regional fallback via `cityPageRegions`.
- Next in line for Batch 14 (verify first): Sunnyvale 7,893 (sourceable), then the next uncovered DFW places by 2020 Census. Watauga, Balch Springs, Crowley, Fate, Celina, Addison, Glenn Heights and Princeton stay open until their codes or documents can be read.
