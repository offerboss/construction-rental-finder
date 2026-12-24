# CRF Hero Image Style

Last updated: 2026-12-24 (Batch 12 published on top of the Utah launch; Batch 13 + Resource Run 12 with heroes)

**Approval status:** Unattended mode (2026-10-05) allows publishing heroes that pass this standard without per-image approval. Batch 4 city and Resource Run 3 guide heroes are not shipped yet — GenerateImage was unavailable to the Grok Bot executor on 2026-10-15; regenerate and add `heroImage` when compliant WebPs are ready.

**Batch 8 / Resource Run 7 (2026-11-12, unattended):** heroes generated with GenerateImage, center-cropped 4:3 to 3:2, checked by eye. Filenames: `public/images/locations/<city>-tx-construction-equipment-rental.webp` and `public/images/resources/<slug>.webp`. See the table at the bottom of this file.

---

## The Standard: "Equipment at Work in a Place"

Each city hero shows realistic rental construction equipment working on a believable jobsite in that city's local
setting. The equipment is the subject, and the place gives it context. Match the scene to the city page's angle.

| Element | Rule |
|---|---|
| Subject | Realistic rental equipment (telehandler, boom or scissor lift, forklift, mini excavator, excavator, wheel loader, roller or compactor, compact track loader, skid steer, generator) doing plausible work, set up as a real crew would set it up |
| Setting | A believable DFW jobsite: clay subgrade, a suburban building pad, an infill lot between homes, a warehouse or logistics yard, a commercial site under construction, a large graded development site, a tight lot at the edge of a historic downtown |
| Light | Daylight or golden hour |
| Palette | Natural jobsite colors. Equipment in generic rental colors (yellow, white, blue, gray) |
| Text | No text overlay, signage, lettering, decals or watermarks |
| Branding | No logos, no real manufacturer marks and no fake brands or invented provider names |
| Landmarks | No landmark misuse: don't put a jobsite on or beside a recognizable landmark (stadiums, campuses, airport terminals), and don't distort recognizable buildings. Generic local context is the goal |
| People | Optional. If shown, keep them small and unrecognizable, in hard hats and high-visibility vests |
| Safety | Nothing an inspector would flag: no one riding forks or buckets, outriggers down where needed, no one under a suspended load, trenches look shallow or protected |

---

## Technical Spec

| Spec | Value |
|---|---|
| Final size | 3:2, 1080x720. Crop deliberately so every key subject sits comfortably inside the frame, then check the crop by eye |
| Format | WebP, under 300 KB |
| Path | `public/images/locations/<city>-tx-construction-equipment-rental.webp` (lowercase, hyphens, no spaces) |
| Registration | Set `heroImage: { src, alt }` on the city in `app/lib/city-content.ts` |
| Alt text | Descriptive, 125 characters or fewer. Describe what's actually in the image and name the city, for example "Telehandler and forklift moving pallets in the gravel yard of a new tilt-wall warehouse in Irving, Texas" |

How it displays: when `heroImage` is set, the city page header (`PageHeader` with `figure`) renders the image in an
`aspect-[3/2]` frame with `object-cover` beside the H1, with the hazard-stripe offset used on equipment pages. The image
is also the page's Open Graph and Twitter image. Cities without `heroImage` keep the standard navy header.

---

## QA Checklist

- [ ] The scene reads as rental equipment at work on a jobsite, not a stock skyline or landscape
- [ ] The setting is believable for this city and matches the page's angle; no landmark is misused
- [ ] No text, signage, decals, logos or invented business names anywhere in the frame (zoom in to check)
- [ ] The equipment looks physically plausible (forks, booms, tracks, outriggers, scale against people and buildings)
- [ ] Workers, if any, are small, unrecognizable and in safety gear, and nothing shows an unsafe practice
- [ ] The light is daylight or golden hour
- [ ] Exactly 1080x720, and every key subject sits comfortably inside the frame (checked by eye)
- [ ] WebP, under 300 KB, saved at the correct path and filename
- [ ] Alt text is 125 characters or fewer and accurately describes the image
- [ ] Adam has approved it
- [ ] After deploy: the image returns 200 as `image/webp` and renders with its alt text on the city page

---

## Approved Heroes

| Slug | File | Size | Scene | Alt text | Approved |
|---|---|---|---|---|---|
| arlington | public/images/locations/arlington-tx-construction-equipment-rental.webp | 1080x720, 108 KB | Yellow telehandler placing a pallet beside a steel-frame commercial building on a clay pad, blue scissor lift nearby, late afternoon | Telehandler placing a pallet beside a steel-frame commercial building on a clay pad in Arlington, Texas | 2026-10-02 |
| irving | public/images/locations/irving-tx-construction-equipment-rental.webp | 1080x720, 90 KB | Telehandler and forklift moving pallets in the gravel yard of a new tilt-wall warehouse with dock doors, scissor lift parked | Telehandler and forklift moving pallets in the gravel yard of a new tilt-wall warehouse in Irving, Texas | 2026-10-02 |
| plano | public/images/locations/plano-tx-construction-equipment-rental.webp | 1080x720, 155 KB | Mini excavator digging a shallow footing trench and a compact track loader on a graded infill lot between brick homes and mature trees, golden hour | Mini excavator digging a footing trench beside a compact track loader on an infill lot between homes in Plano, Texas | 2026-10-02 |
| frisco | public/images/locations/frisco-tx-construction-equipment-rental.webp | 1080x720, 122 KB | Excavator loading an articulated dump truck, smooth-drum roller and wheel loader on a large graded dirt site, subdivision in the distance, two small workers in hi-vis, clear daylight | Excavator loading a dump truck beside a roller and wheel loader on a large graded development site in Frisco, Texas | 2026-10-02 |
| mckinney | public/images/locations/mckinney-tx-construction-equipment-rental.webp | 1080x720, 148 KB | Mini excavator digging a trench beside wooden concrete forms, skid steer, one worker in hard hat and vest, historic red-brick buildings behind orange safety fence, gravel lane, daylight | Mini excavator trenching beside concrete forms and a skid steer next to historic brick buildings in McKinney, Texas | 2026-10-02 |

| skid-steer-vs-mini-excavator | public/images/resources/skid-steer-vs-mini-excavator.webp | 1080x720, 177 KB | Compact track loader with a bucket of dirt beside a mini excavator digging next to a spoil pile, gravel pad, wood privacy fence and house behind, golden hour | Compact track loader with a loaded bucket beside a mini excavator digging in a fenced residential backyard | 2026-10-02 |
| what-size-excavator-do-i-need | public/images/resources/what-size-excavator-do-i-need.webp | 1080x720, 98 KB | Three excavators of increasing size (mini, compact, full-size) lined up on a large graded dirt site, trees and homes in the distance, late-afternoon light | Three excavators, from mini to full-size, lined up on a graded dirt site with homes in the distance | 2026-10-02 |

Batch 3 and Resource Run 2 heroes (supplied by Adam 2026-10-08; alt text written from the delivered images):

| Slug | File | Size | Scene | Alt text | Approved |
|---|---|---|---|---|---|
| garland | public/images/locations/garland-tx-construction-equipment-rental.webp | 1080x720, 107 KB | Gray forklift carrying a pallet of panels and a raised scissor lift at the open bay of an older block-and-brick warehouse, worker in vest, dumpster at right, cracked concrete apron, daylight | Forklift carrying a pallet beside a scissor lift at the open warehouse bay of an older masonry building in Garland, Texas | 2026-10-08 |
| grand-prairie | public/images/locations/grand-prairie-tx-construction-equipment-rental.webp | 1080x720, 99 KB | White telescopic boom lift with a worker in the basket and a yellow telehandler holding panels at a new tilt-wall concrete warehouse on a dirt pad, golden hour | Telescopic boom lift and telehandler at a new tilt-wall concrete warehouse on a dirt pad in Grand Prairie, Texas | 2026-10-08 |
| mesquite | public/images/locations/mesquite-tx-construction-equipment-rental.webp | 1080x720, 158 KB | Yellow padfoot soil compactor on a prepared dirt pad, excavator working a soil pile behind, silt fence and tree line, daylight | Padfoot soil compactor on a prepared dirt pad with an excavator on a soil pile behind it in Mesquite, Texas | 2026-10-08 |
| carrollton | public/images/locations/carrollton-tx-construction-equipment-rental.webp | 1080x720, 157 KB | Yellow telehandler lifting a lumber bundle to a wood-frame mid-rise on a concrete podium, orange barriers and sidewalk, daylight | Telehandler lifting lumber to a wood-frame mid-rise building behind orange barriers in Carrollton, Texas | 2026-10-08 |
| richardson | public/images/locations/richardson-tx-construction-equipment-rental.webp | 1080x720, 199 KB | White articulating boom lift with a worker at a glass office facade, cones in the parking lot, live oaks, golden hour | Articulating boom lift behind safety cones at a glass office building at golden hour in Richardson, Texas | 2026-10-08 |
| how-to-choose-a-boom-lift | public/images/resources/how-to-choose-a-boom-lift.webp | 1080x720, 102 KB | White telescopic boom lift and scissor lift, each with a worker, at a panel-and-steel-frame commercial building on a gravel lot, clear daylight | Telescopic boom lift and scissor lift with workers at the wall of a steel-frame building on a gravel lot | 2026-10-08 |
| site-preparation-equipment | public/images/resources/site-preparation-equipment.webp | 1080x720, 217 KB | Yellow compact track loader moving dirt and a smooth-drum roller on a graded pad, staked flags and rock pile behind, daylight | Compact track loader moving dirt beside a smooth-drum roller on a graded building pad | 2026-10-08 |

Resource guide heroes follow the same standard and spec, with path `public/images/resources/<guide-slug>.webp` and
registration on the guide's `heroImage` in `app/lib/guide-content.ts`. The scene should illustrate the guide's subject
(for comparisons, both machines in one believable jobsite). The hero also appears on the `/resources` index card and as
the guide's Open Graph and Twitter image.

The older state images (`/images/*.png` backgrounds) predate this standard. Don't use them as style references.

### Deferred (2026-10-15)

Denton, Lewisville, Allen, Flower Mound, Mansfield, equipment-rental-checklist, short-term-vs-long-term-rentals — pages live with navy headers until heroes pass QA.

### Batch 6 + Resource Run 5 (2026-10-29, unattended; generated with GenerateImage, center-cropped to 3:2, checked by eye)

| Slug | File | Size | Scene | Alt text |
|---|---|---|---|---|
| grapevine | public/images/locations/grapevine-tx-construction-equipment-rental.webp | 1080x720, 204 KB | Mini excavator trenching in a parkway strip along a curb, plate compactor, cones and orange fence, brick homes and live oaks, one small worker in hi-vis | Mini excavator trenching along a curb beside a plate compactor and cones on a tree-lined street in Grapevine, Texas |
| bedford | public/images/locations/bedford-tx-construction-equipment-rental.webp | 1080x720, 162 KB | Compact track loader spreading gravel base inside silt fence beside an older brick commercial building, scissor lift parked, golden hour, no people | Compact track loader spreading gravel base inside silt fence beside an older brick commercial building in Bedford, Texas |
| cedar-hill | public/images/locations/cedar-hill-tx-construction-equipment-rental.webp | 1080x720, 212 KB | Excavator cutting a limestone-and-clay slope, compact track loader on a graded bench, wooded hills, silt fence, no people (first version regenerated: worker near bucket) | Excavator cutting limestone and clay on a hillside lot beside a compact track loader in wooded hills in Cedar Hill, Texas |
| burleson | public/images/locations/burleson-tx-construction-equipment-rental.webp | 1080x720, 142 KB | Excavator setting sewer pipe in a trench box, smooth-drum roller on new street subgrade, framed houses distant, two tiny workers outside the trench, golden hour | Excavator setting sewer pipe in a trench box beside a smooth-drum roller on a new subdivision street in Burleson, Texas |
| rockwall | public/images/locations/rockwall-tx-construction-equipment-rental.webp | 1080x720, 183 KB | Padfoot roller and wheeled skid steer on a fenced clay fill pad, stockpile, lake and homes behind, no people | Padfoot roller and skid steer compacting a fenced fill pad on a lakeside lot in Rockwall, Texas |
| jobsite-generator-sizing | public/images/resources/jobsite-generator-sizing.webp | 1080x720, 132 KB | White towable generator on gravel with cables to a distribution box, light tower, steel building frame, one small worker | Towable diesel generator on gravel with cables to a power distribution box beside a steel building frame and light tower |
| trench-safety-basics | public/images/resources/trench-safety-basics.webp | 1080x720, 103 KB | Steel trench box with ladder in a clay trench, spoil set back, parked excavator, pipe stack, orange fencing, no people (first version regenerated: worker in trench under a suspended pipe) | Steel trench box with a ladder in a clay trench, spoil set back, an excavator and pipe stack behind orange fencing |

Friday QA: zoom-check all seven for faint decals; generator control panel shows small unlabeled sockets only.

### Batch 8 + Resource Run 7 (2026-11-12, unattended; generated with GenerateImage, center-cropped to 3:2, checked by eye)

| Slug | File | Size | Scene | Alt text |
|---|---|---|---|---|
| lancaster | public/images/locations/lancaster-tx-construction-equipment-rental.webp | 1080x720, 183 KB | Excavator placing reddish-brown clay fill, yellow padfoot roller, silt fence, tree-lined creek, three cones, daylight, no people | Excavator placing clay fill beside a padfoot roller on a graded tract near a tree-lined creek in Lancaster, Texas |
| waxahachie | public/images/locations/waxahachie-tx-construction-equipment-rental.webp | 1080x720, 173 KB | Wheel loader working a clay stockpile and a tracked excavator on a large graded pad, wood-framed houses in the distance, silt fence, late afternoon | Wheel loader and excavator on a large graded clay pad with wood-framed houses under construction in Waxahachie, Texas |
| duncanville | public/images/locations/duncanville-tx-construction-equipment-rental.webp | 1080x720, 207 KB | Mini excavator in a shallow street-and-gutter cut, walk-behind concrete saw with water hose, plate compactor, cones, brick ranch homes | Mini excavator in a shallow street cut beside a walk-behind concrete saw and plate compactor in Duncanville, Texas |
| hurst | public/images/locations/hurst-tx-construction-equipment-rental.webp | 1080x720, 148 KB | White compact articulating boom lift with outriggers down and empty basket, yellow skid steer on a torn-up patch between plain brick commercial buildings | Compact articulating boom lift with outriggers down and a skid steer on a commercial lot in Hurst, Texas |
| farmers-branch | public/images/locations/farmers-branch-tx-construction-equipment-rental.webp | 1080x720, 73 KB | Gray scissor lift with empty platform slightly raised and a yellow forklift holding a lumber pallet at an open unbranded warehouse bay | Scissor lift and forklift carrying a lumber pallet at an open warehouse bay in Farmers Branch, Texas |
| wheel-loader-vs-skid-steer | public/images/resources/wheel-loader-vs-skid-steer.webp | 1080x720, 244 KB | Mid-size articulated wheel loader scooping a clay stockpile beside a clearly smaller wheeled skid steer, silt fence and trees, no people | Mid-size wheel loader scooping a clay stockpile beside a compact skid steer on a graded dirt jobsite |
| choosing-concrete-equipment | public/images/resources/choosing-concrete-equipment.webp | 1080x720, 102 KB | Towable drum mixer on dirt beside a formed slab holding an idle walk-behind power trowel and a cut-off saw on a board, no people | Towable drum mixer beside a walk-behind power trowel and a cut-off saw on a formed concrete slab |

Faint marks removed before encoding: a small model-number stamp on the Lancaster excavator counterweight, a logo badge on the Hurst skid-steer rear arm, and faint numerals on the Farmers Branch scissor-lift platform. Duncanville plate-compactor and concrete-saw engines are generic; no readable wordmarks at 1080×720.


### Launch-city heroes + Lancaster regen (2026-11-13, unattended; generated with GenerateImage, 4:3 center-cropped with slight downward bias to 3:2, checked by eye)

Arizona and Colorado paths use `-az-` and `-co-` instead of the Texas `-tx-` pattern.

| Slug | File | Size | Scene | Alt text |
|---|---|---|---|---|
| mesa | public/images/locations/mesa-az-construction-equipment-rental.webp | 1080x720, 200 KB | Yellow wheel loader and excavator moving pale desert soil on a large graded pad beside a steel building shell, palo verde trees, distant mountains, one small worker in hi-vis, late-afternoon light | Wheel loader and excavator moving desert soil on a graded pad beside a steel building shell in Mesa, Arizona |
| tempe | public/images/locations/tempe-az-construction-equipment-rental.webp | 1080x720, 201 KB | Yellow mini excavator digging a shallow utility trench, telehandler carrying lumber on forks, tight infill lot between tan commercial buildings, palo verde, sidewalk and cones, one small worker | Mini excavator digging a shallow trench beside a telehandler carrying lumber on a tight infill lot in Tempe, Arizona |
| fort-collins | public/images/locations/fort-collins-co-construction-equipment-rental.webp | 1080x720, 195 KB | Yellow mini excavator and compact track loader beside separate piles of broken concrete and lumber, Front Range foothills, evergreens, one small worker in hi-vis, cool daylight | Mini excavator and compact track loader beside sorted concrete and lumber piles on a jobsite in Fort Collins, Colorado |
| lancaster (regen) | public/images/locations/lancaster-tx-construction-equipment-rental.webp | 1080x720, 205 KB | Same scene as the 2026-11-12 hero (excavator placing clay fill, padfoot roller, silt fence, tree-lined creek, cones) regenerated so the counterweight is clean unmarked paint; no people | Excavator placing clay fill beside a padfoot roller on a graded tract near a tree-lined creek in Lancaster, Texas |

A first Lancaster attempt was discarded (invented "DEAPSOOT" lettering on a smooth-drum roller). The shipped image has a padfoot drum and no lettering. Faint model stamps on the excavator house were clone-stamped from adjacent yellow paint before encoding. The Tempe telehandler door shows ordinary hardware (handles), not logos, at 1080×720.

### Batch 9 + Resource Run 8 (2026-11-19, unattended; supplied as final 1080x720 WebPs, checked by eye and zoomed for marks)

| Slug | File | Size | Scene | Alt text |
|---|---|---|---|---|
| midlothian | public/images/locations/midlothian-tx-construction-equipment-rental.webp | 1080x720, 141 KB | Yellow excavator placing pale fill in a wide utility trench beside a padfoot roller on a large graded tract, white stockpiles and distant industrial stacks in haze, one small worker in hard hat and hi-vis | Excavator and padfoot roller compacting clay fill in a utility trench on a new tract in Midlothian, Texas |
| cleburne | public/images/locations/cleburne-tx-construction-equipment-rental.webp | 1080x720, 176 KB | Mini excavator digging a bore pit in a parkway strip beside a street, cones and lighted barricades, older brick homes and mature trees, sidewalk open, no people | Mini excavator digging a bore pit beside the curb of a tree-lined street in an older Cleburne, Texas neighborhood |
| southlake | public/images/locations/southlake-tx-construction-equipment-rental.webp | 1080x720, 232 KB | Walk-behind tracked trencher in a fresh trench running past orange tree-protection fencing at mature oaks toward a stone house on a large wooded lot, skid steer near the house, one small distant worker in hard hat and hi-vis | Walk-behind trencher in a fresh trench past orange tree-protection fencing on a wooded lot in Southlake, Texas |
| weatherford | public/images/locations/weatherford-tx-construction-equipment-rental.webp | 1080x720, 150 KB | Excavator in an open-cut trench with a trench box and pipe, plate compactor, wooden poles with overhead lines, rolling grassy hills, no people | Excavator digging an open-cut water line trench with a trench box near overhead lines in Weatherford, Texas |
| prosper | public/images/locations/prosper-tx-construction-equipment-rental.webp | 1080x720, 156 KB | Mini excavator on plywood sheets potholing in a new-subdivision lawn, tarped spoil pile, orange fence, staked young street tree, new two-story homes, no people | Mini excavator on plywood potholing beside a tarped spoil pile in a new Prosper, Texas subdivision |
| how-to-choose-a-trencher | public/images/resources/how-to-choose-a-trencher.webp | 1080x720, 232 KB | Gray ride-on tracked trencher with chain boom in a fresh backyard trench beside a long spoil pile, mini excavator at a bore pit behind, one tiny worker in hi-vis in the background | Ride-on tracked trencher beside a fresh backyard trench and spoil pile, with a mini excavator at a bore pit behind |
| what-size-telehandler-do-i-need | public/images/resources/what-size-telehandler-do-i-need.webp | 1080x720, 156 KB | Compact telehandler beside a larger telehandler with stabilizers down lifting a pallet of block to the upper floor of a wood-framed building, no people | Compact and high-reach telehandlers lifting materials at a framed building site |

Inpainted before encoding (marks filled from adjacent paint): a small triangle logo badge and faint lettering on the high-reach telehandler's rear body panel; brand-style lettering on the Southlake skid steer's side panel plus a logo, lettering and a blue label on the walk-behind trencher's engine shroud; a lettering patch on the trencher guide's mini excavator boom.

The first Southlake and trencher guide images (prominent operators in caps, no hard hats) failed the People rule and were replaced with regenerated images before shipping.

### San Antonio, Austin, Houston (2026-11-20, unattended; generated with GenerateImage, center-cropped 4:3 to 3:2, checked by eye and zoomed for marks)

| Slug | File | Size | Scene | Alt text |
|---|---|---|---|---|
| san-antonio | public/images/locations/san-antonio-tx-construction-equipment-rental.webp | 1080x720, 244 KB | Yellow ride-on tracked trencher with chain boom cutting a utility trench through pale caliche, mini excavator by a stack of PVC pipe, live oaks and mesquite, framed houses in the distance, one small distant worker in hard hat and hi-vis | Ride-on trencher cutting a utility trench through pale caliche on a new subdivision lot in San Antonio, Texas |
| austin | public/images/locations/austin-tx-construction-equipment-rental.webp | 1080x720, 207 KB | Yellow mini excavator at a street cut in an asphalt residential street, cones and striped barricades, plate compactor and bagged base, orange tree-protection fencing around a mature live oak, older bungalows, one tiny distant worker in hi-vis | Mini excavator at a street cut beside a fenced live oak on a residential street of older bungalows in Austin, Texas |
| houston | public/images/locations/houston-tx-construction-equipment-rental.webp | 1080x720, 114 KB | Yellow excavator loading dark clay spoils into a white dump truck while a wheel loader works a spoil pile at a detention pond dig, concrete outfall structure, flat grassland, distant low warehouses, one small worker in hard hat and hi-vis | Excavator loading a dump truck beside a wheel loader at a detention pond dig on flat open ground in Houston, Texas |

Inpainted before encoding (marks filled from adjacent paint): a small badge above the San Antonio trencher's front window, faint lettering on the San Antonio mini excavator's boom and cab, and a logo-style badge on the Austin plate compactor.

### Batch 10 + Resource Run 9 (2026-12-03, unattended; GenerateImage 16:9 center-cropped to 3:2, checked by eye and zoomed for marks)

| Slug | File | Size | Scene | Alt text |
|---|---|---|---|---|
| greenville | public/images/locations/greenville-tx-construction-equipment-rental.webp | 1080x720, 132 KB | Tracked trencher and mini excavator along a white-painted route in a wide grassy easement, spoil pile, cones, flat blackland fields and single-story homes with power poles, golden hour, one small distant worker in hard hat and hi-vis | Tracked trencher and mini excavator on a white-lined utility route in a grassy easement in Greenville, Texas |
| sachse | public/images/locations/sachse-tx-construction-equipment-rental.webp | 1080x720, 110 KB | Wheel loader pushing pale treated clay on a new street subgrade beside a smooth-drum roller, new curb, framed two-story houses behind, one small worker in hi-vis, daylight | Wheel loader spreading lime-treated clay beside a smooth-drum roller on a new street subgrade in Sachse, Texas |
| colleyville | public/images/locations/colleyville-tx-construction-equipment-rental.webp | 1080x720, 224 KB | Compact track loader grading a cleared lot between large oaks ringed with orange tree-protection fencing, brick and stone homes behind, golden hour, one small distant worker in hard hat and hi-vis | Compact track loader grading a cleared residential lot beside orange fencing around large oaks in Colleyville, Texas |
| university-park | public/images/locations/university-park-tx-construction-equipment-rental.webp | 1080x720, 163 KB | Yellow mini excavator digging a foundation inside a green-screened construction fence on a narrow lot between two-story red brick houses, parkway and sidewalk clear, one tiny worker in hard hat and hi-vis | Mini excavator digging a foundation inside a construction fence on a narrow lot between brick homes in University Park, Texas |
| benbrook | public/images/locations/benbrook-tx-construction-equipment-rental.webp | 1080x720, 172 KB | Mini excavator potholing beside a rectangular saw-cut asphalt patch with cones and an orange barricade on a curving street, live oaks, single-story brick homes, one tiny distant worker in hi-vis | Mini excavator potholing beside a saw-cut asphalt patch and cones on a suburban street in Benbrook, Texas |
| boring-vs-open-cut | public/images/resources/boring-vs-open-cut.webp | 1080x720, 166 KB | Gray mini excavator digging a bore pit in a grass parkway beside a concrete driveway, compact directional drill on a pit across the street, white paint marks, cones, one small worker in hard hat and hi-vis | Mini excavator digging a bore pit beside a concrete driveway while a compact directional drill works across the street |
| lane-closures-and-traffic-control | public/images/resources/lane-closures-and-traffic-control.webp | 1080x720, 132 KB | Cone taper closing the right lane of a four-lane arterial, trailer arrow board showing an amber arrow only, skid steer at a curbside trench, crepe myrtles and blank retail facades, one small worker in hard hat and hi-vis | Cones and a trailer-mounted arrow board closing one lane beside a skid steer working at a curb on a suburban arterial |

Inpainted before encoding (filled from adjacent paint): a small "S"-shaped mark on the Colleyville track loader's lift arm; a faint mark on the Greenville mini excavator boom; a boom decal and a cab-side mark on the University Park excavator.

Replaced before shipping: the first University Park image (orange machine outside the palette, and a worker too prominent beside the trench) and the first Benbrook image (worker too prominent). Two University Park regenerations were made; the second (yellow machine) shipped.

### Batch 11 + Resource Run 10 (2026-12-10, unattended; Flux.1-schnell via AI Horde because GenerateImage wasn't available, 16:9 center-cropped to 3:2, checked by eye and zoomed for marks)

| Slug | File | Size | Scene | Alt text |
|---|---|---|---|---|
| forney | public/images/locations/forney-tx-construction-equipment-rental.webp | 1080x720, 170 KB | Yellow mini excavator beside a rectangular pit in a grass parkway between a new sidewalk and the street, cones, new red brick homes, flat open prairie and fencing beyond, low sun | Mini excavator beside a pit dug in a grass parkway next to a new sidewalk and curb in Forney, Texas |
| corinth | public/images/locations/corinth-tx-construction-equipment-rental.webp | 1080x720, 260 KB | Yellow mini excavator by a pothole in a grassy street median, large live oak with orange fencing, two trailer-mounted vacuum tanks, cones, divided parkway, brick homes, golden hour | Mini excavator potholing in a grassy street median near a large live oak and orange fencing in Corinth, Texas |
| murphy | public/images/locations/murphy-tx-construction-equipment-rental.webp | 1080x720, 251 KB | Gray-and-orange mini excavator digging in a grassy easement along wood privacy fences, blue and green marking flags, spoil pile, two-story brick homes, one small distant worker in hard hat and hi-vis | Mini excavator digging in a grassy utility easement with marking flags beside wood privacy fences in Murphy, Texas |
| ennis | public/images/locations/ennis-tx-construction-equipment-rental.webp | 1080x720, 122 KB | Compact track loader on a windrow of crushed base beside a new street, single-drum roller with a small operator in hard hat and hi-vis, new curbs and houses, open land to the horizon, golden hour | Compact track loader spreading crushed base beside a roller on a new residential street in Ennis, Texas |
| seagoville | public/images/locations/seagoville-tx-construction-equipment-rental.webp | 1080x720, 219 KB | Excavator laying large pipe in a deep trench beside a road, compact loader in the trench with a small operator, cone, steel plates, live oaks and single-story homes | Excavator laying large pipe in an open trench beside a road with steel plates on the sidewalk edge in Seagoville, Texas |
| what-size-skid-steer-do-i-need | public/images/resources/what-size-skid-steer-do-i-need.webp | 1080x720, 164 KB | Gray wheeled skid steer with pallet forks beside a yellow compact track loader with a bucket on a graded lot, pallets, soil piles, suburban homes, one small distant worker in hard hat and hi-vis | Wheeled skid steer with pallet forks next to a compact track loader with a bucket on a graded residential lot |
| working-near-overhead-power-lines | public/images/resources/working-near-overhead-power-lines.webp | 1080x720, 123 KB | Yellow telehandler lifting a pallet onto a new gray commercial building, operator small in hard hat, wooden poles and lines along the street to the right, orange posts and flagged rope | Telehandler lifting a pallet onto a new commercial building, with wooden utility poles and overhead lines along the street beyond a flagged rope line |

Inpainted before encoding (filled from adjacent paint or sky): fake manufacturer-style lettering on every machine (Forney body decal; Corinth boom and body decals and a tank label; Murphy boom and body decals; Ennis loader and roller badges; Seagoville body and boom decals; skid steer guide body and arm decals; power-line guide side logo and small boom marks). Also removed: a round blue sign, a small diamond sign and a small post sign in the Corinth image, and an overhead wire that crossed the sky near the telehandler boom tip in the power-line image (so the hero doesn't show a boom near a line).

Replaced before shipping: all first-round Forney images (a vertical drill mast and fake lettering on the rig), both Corinth first-round images (a pothole dug inside the tree fence, which contradicts the page), the first power-line images (a telehandler merged with a boom-lift basket), a merged loader-roller Ennis image, and pollinations images (off-subject and watermarked).

### Batch 12 + Resource Run 11 (2026-12-17, unattended; Saginaw and Highland Village from FLUX.1-dev (Hugging Face Space, 1344x896, until the free GPU quota ran out), the other five from Flux.1-schnell via AI Horde (1344x768, center-cropped to 3:2); all resized to 1080x720 WebP, checked by eye and zoomed for marks)

| Slug | File | Size | Scene | Alt text |
|---|---|---|---|---|
| saginaw | public/images/locations/saginaw-tx-construction-equipment-rental.webp | 1080x720, 100 KB | Yellow mini excavator in a grass parkway between a sidewalk and the street, spoil pile on a board, young street trees, two-story brick homes, low sun; no people | Mini excavator with a spoil pile on boards in a grassy parkway between the sidewalk and street in Saginaw, Texas |
| terrell | public/images/locations/terrell-tx-construction-equipment-rental.webp | 1080x720, 107 KB | Yellow single-drum roller and a track loader with a soil windrow on a wide graded clay site, flat horizon, sunset; two tiny distant figures in hi-vis on a utility vehicle | Single-drum roller and track loader working a wide graded clay site at sunset in Terrell, Texas |
| anna | public/images/locations/anna-tx-construction-equipment-rental.webp | 1080x720, 154 KB | White trailer-mounted vacuum excavator with its hose in a round hole in a grass parkway, curb, cones along a new street, two-story homes, open land, utility pole; no people | Trailer-mounted vacuum excavator beside a round test hole in a grass parkway on a new street in Anna, Texas |
| highland-village | public/images/locations/highland-village-tx-construction-equipment-rental.webp | 1080x720, 165 KB | Yellow telehandler with forks raised beside a framed two-story house, lake through large trees, golden hour; tiny distant figures at a table | Telehandler beside a framed two-story house with lake water visible through the trees in Highland Village, Texas |
| red-oak | public/images/locations/red-oak-tx-construction-equipment-rental.webp | 1080x720, 148 KB | Yellow excavator beside a trench with a steel trench box along a two-lane road, cones, wire fence, pasture and a large oak, bright sun; no people | Excavator beside a trench with a steel trench box along a two-lane road lined with cones in Red Oak, Texas |
| erosion-and-sediment-control | public/images/resources/erosion-and-sediment-control.webp | 1080x720, 197 KB | Yellow compact track loader on a rock pad beside a dug area and a curb inlet, black fabric fence along the back, new two-story homes; small distant worker in hard hat and hi-vis | Compact track loader on a rock pad near a curb inlet and fabric fencing on a new subdivision lot |
| hauling-rental-equipment | public/images/resources/hauling-rental-equipment.webp | 1080x720, 195 KB | Gray-and-orange compact track loader chained on a black tandem-axle trailer behind a white pickup on a gravel lot, subdivision homes, late afternoon; no people | Compact track loader chained to a tandem-axle trailer behind a pickup on a gravel lot in a subdivision |

Inpainted before encoding (filled from adjacent paint): fake manufacturer-style lettering on the Saginaw boom, stick and track; the Highland Village boom lettering and two small body marks; a small cab label on the Red Oak excavator; a real-brand badge and plates on the erosion guide loader (rear, side and cab marks); lettering and badges on the hauling guide loader and a badge on the pickup; real-brand badges on the Terrell roller and loader. Some fills leave a faint soft patch at full size; no lettering remains legible.

Replaced before shipping: a FLUX.1-schnell Highland Village image (floating forks, lettering, prominent worker), a weaker second Saginaw image, the first Terrell image (smooth roller on finished asphalt, off-topic for subgrade work), a Terrell image that merged a roller and a dozer, a Red Oak image that merged two excavators, an Anna image with the hole inside a concrete ring, an erosion image with lettering on the loader and an odd curb structure, and a hauling image with a merged truck bed and trailer.

### Batch 13 + Resource Run 12 (2026-12-24)

Generated on the box, center-cropped from 16:9 to 3:2 and encoded as 1080x720 WebP (quality 82). Checked at full size: no text, logos, signs or readable branding.

| Page | File | Size | Scene |
|---|---|---|---|
| forest-hill | public/images/locations/forest-hill-tx-construction-equipment-rental.webp | 1080x720, 193 KB | Yellow mini excavator digging a trench along an older residential street, steel plate flat on the asphalt, cones, mature trees, brick ranch houses |
| melissa | public/images/locations/melissa-tx-construction-equipment-rental.webp | 1080x720, 116 KB | Compact track loader grading dark clay beside a new subdivision, silt fence, golden hour |
| royse-city | public/images/locations/royse-city-tx-construction-equipment-rental.webp | 1080x720, 146 KB | Sheepsfoot roller compacting fill, excavator placing soil, silt fence, open pasture |
| fairview | public/images/locations/fairview-tx-construction-equipment-rental.webp | 1080x720, 203 KB | Directional drill on a grass parkway, bore pit, marking flags, mature oaks, brick homes |
| roanoke | public/images/locations/roanoke-tx-construction-equipment-rental.webp | 1080x720, 152 KB | Compact track loader spreading base on a new street, stacked timber mats, golden hour |
| what-size-forklift-do-i-need | public/images/resources/what-size-forklift-do-i-need.webp | 1080x720, 143 KB | Yellow forklift carrying a pallet of blocks beside a steel building frame, gravel yard |
| construction-dust-control | public/images/resources/construction-dust-control.webp | 1080x720, 82 KB | Water truck spraying a dry haul road, motor grader behind |

Replaced before shipping: the first Forest Hill image, which had an upright slab that looked like a blank sign.
