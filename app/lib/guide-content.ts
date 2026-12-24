import { sources as citySources } from "./city-content";
import type { SourceLink } from "./locations";
import type { Guide } from "./resources";

// Manufacturer spec pages and regulations cited by the guides. Spec figures are as published
// for the listed configuration on the date checked (2026-10-02; boom lift and site preparation
// sources 2026-10-08).
const sources = {
  kubotaU175Launch: { label: "Kubota U17-5 launch announcement (Jan. 2025)", url: "https://www.kubotausa.com/kubota-introduces-next-generation-zero-tail-swing-compact-excavator-to-its-lineup-meet-the-u17-5" },
  kubotaU175Brochure: { label: "Kubota U17-5 brochure", url: "https://www.kubotausa.com/docs/default-source/brochure-sheets/brochure_u17-5.pdf?sfvrsn=51aa9d9a_1" },
  kubotaSvl753: { label: "Kubota SVL75-3 brochure", url: "https://www.kubotausa.com/docs/default-source/brochure-sheets/svl_brochure.pdf?sfvrsn=2c35551c_1" },
  deereCompactLine: { label: "John Deere compact excavator overview", url: "https://www.deere.ca/en/construction/excavators/compact-excavators/big-productivity-35-p-tier/" },
  deere35p: { label: "John Deere 35 P-Tier specs", url: "https://www.deere.ca/en/excavators/compact-excavators/35-p-excavator/" },
  deere35pSpecSheet: { label: "John Deere 35 P-Tier spec sheet (PDF)", url: "https://www.deere.com/assets/pdfs/common/products/sync/ME35PAU-35-p-tier-compact-excavator.pdf" },
  deere60p: { label: "John Deere 60 P-Tier specs", url: "https://www.deere.ca/en/excavators/compact-excavators/60-p-excavator/" },
  deere75p: { label: "John Deere 75 P-Tier specs", url: "https://www.deere.ca/en/excavators/mid-size-excavators/75-p-excavator/" },
  deere85p: { label: "John Deere 85 P-Tier specs", url: "https://www.deere.ca/en/excavators/mid-size-excavators/85-p-excavator/" },
  deere135p: { label: "John Deere 135 P-Tier specs", url: "https://www.deere.ca/en/excavators/mid-size-excavators/135-p-excavator/" },
  deere210p: { label: "John Deere 210 P-Tier specs", url: "https://www.deere.ca/en/excavators/mid-size-excavators/210-p-excavator/" },
  deere350p: { label: "John Deere 350 P-Tier specs", url: "https://www.deere.ca/en/excavators/mid-size-excavators/350-p-excavator/" },
  deere318p: { label: "John Deere 318 P-Tier specs", url: "https://www.deere.ca/en/loaders/skid-steers/318-p-skid-steer/" },
  deere334p: { label: "John Deere 334 P-Tier specs", url: "https://www.deere.ca/en/loaders/skid-steers/334-p-skid-steer/" },
  deere317p: { label: "John Deere 317 P-Tier specs", url: "https://www.deere.ca/en/loaders/compact-track-loaders/317-p-compact-track-loader/" },
  osha651: { label: "OSHA 29 CFR 1926.651 (excavations)", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-P/section-1926.651" },
  osha652: { label: "OSHA 29 CFR 1926.652 (protective systems)", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-P/section-1926.652" },
  osha600: { label: "OSHA 29 CFR 1926.600 (equipment)", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-O/section-1926.600" },
  osha602: { label: "OSHA 29 CFR 1926.602 (earthmoving equipment)", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-O/section-1926.602" },
  txdmvSize: { label: "TxDMV: Texas size and weight limits", url: "https://www.txdmv.gov/motor-carriers/oversize-overweight-permits/texas-size-weight-limits" },
  genieZ3020n: { label: "Genie Z-30/20N and Z-30/20N RJ specifications, 2026 (PDF)", url: "https://www.genielift.com/docs/default-source/product-specifications/articulated-boom-lift/en/2026/z-3020n-z-3020n-rj---product-specifications-2026.pdf?sfvrsn=75ce7f68_4" },
  genieZ45xc: { label: "Genie Z-45 XC and Z-45 HF specifications, 2026 (PDF)", url: "https://www.genielift.com/docs/default-source/product-specifications/articulated-boom-lift/en/2026/z-45-xc-z-45-hf-product-specifications-2026.pdf?sfvrsn=72e5cd45_2" },
  jlg600s: { label: "JLG 600S specifications (PDF)", url: "https://www.jlg.com/dfsmedia/e4042b10c9ce4595b4cc059f1299f079/125485-source" },
  genieS85xc: { label: "Genie S-85 XC FE and S-85 XC E specifications, 2026 (PDF)", url: "https://www.genielift.com/docs/default-source/product-specifications/telescopic-booms/en/2026/s-85-xc-fe-s-85-xc-e---product-specifications---2026---en-us.pdf?sfvrsn=9015f83f_1" },
  genieGs1930: { label: "Genie GS-1930 and GS-1932 specifications, 2026 (PDF)", url: "https://www.genielift.com/docs/default-source/product-specifications/slab-scissor-lifts-(ansi)-or-electric-and-bi-energy-lifts-(ce)/en/2026/gs-1930-and-gs-1932-product-specifications---2026.pdf?sfvrsn=4ee5bca7_1" },
  genieGs3246: { label: "Genie GS-3232 and GS-3246 specifications, 2026 (PDF)", url: "https://www.genielift.com/docs/default-source/product-specifications/slab-scissor-lifts-(ansi)-or-electric-and-bi-energy-lifts-(ce)/en/2026/gs-3232-gs-3246-product-specifications---2026---en-us.pdf?sfvrsn=dfff77a9_1" },
  osha454: { label: "OSHA 29 CFR 1926.454 (scaffold training)", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-L/section-1926.454" },
  deere344p: { label: "John Deere 344 P compact wheel loader specs", url: "https://www.deere.ca/en/loaders/wheel-loaders/compact-wheel-loaders/344-p-wheel-loader/" },
  deere644p: { label: "John Deere 644 P wheel loader specs", url: "https://www.deere.ca/en/loaders/wheel-loaders/mid-size-wheel-loaders/644-p-wheel-loader/" },
  bomagBw211: { label: "BOMAG BW 211 D-5 SL single-drum roller", url: "https://www.bomag.com/ww-en/machinery/categories/single-drum-rollers-soil-compactors/single-drum-rollers/bw-211-d-5-sl-93504/" },
  wackerBs60: { label: "Wacker Neuson BS60-4As 11in rammer technical data (PDF)", url: "https://cdn.mediapool.wackerneusongroup.com/asset/491085414967/document_8e46uv6vi51l198o2t7evg8l7r" },
  osha1910178: { label: "OSHA 29 CFR 1910.178, powered industrial trucks (operator training, operations and stability appendix)", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1910/subpart-N/section-1910.178" },
  osha602c: { label: "OSHA 29 CFR 1926.602(c), lifting and hauling equipment", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-O/section-1926.602" },
  wackerWp1550: { label: "Wacker Neuson single-direction vibratory plates, WP1550A (PDF)", url: "https://cdn.mediapool.wackerneusongroup.com/asset/491085414967/document_rfl1tjoc6h2in3n9glg6hf8g33" },
  generacMdg25: { label: "Generac Mobile MDG25IF4 mobile diesel generator spec sheet (PDF)", url: "https://www.generac.com/globalassets/products/business/mobile-power--light-solutions/mobile-generators/spec-sheets/mdg25if4_diesel-generator_spec-sheet_english.pdf" },
  generacMdg75: { label: "Generac Mobile MDG75DF4 mobile diesel generator spec sheet (PDF)", url: "https://www.generac.com/globalassets/products/business/mobile-power--light-solutions/mobile-generators/spec-sheets/mdg75df4_diesel-generator_spec-sheet_english.pdf" },
  hondaEu7000: { label: "Honda EU7000iS generator specifications", url: "https://powerequipment.honda.com/generators/models/eu7000is" },
  oshaGeneratorFactSheet: { label: "OSHA fact sheet: Using Portable Generators Safely (PDF)", url: "https://www.osha.gov/sites/default/files/publications/OSHA3286.pdf" },
  osha404: { label: "OSHA 29 CFR 1926.404, wiring design and protection (GFCI, generator grounding)", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-K/section-1926.404" },
  oshaAppendixA: { label: "OSHA 29 CFR 1926 Subpart P, Appendix A: soil classification", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-P/appendix-Appendix%20A%20to%20Subpart%20P%20of%20Part%201926" },
  oshaAppendixB: { label: "OSHA 29 CFR 1926 Subpart P, Appendix B: sloping and benching", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-P/appendix-Appendix%20B%20to%20Subpart%20P%20of%20Part%201926" },
  deere244p: { label: "John Deere 244 P-Tier compact wheel loader", url: "https://www.deere.ca/en/loaders/wheel-loaders/compact-wheel-loaders/244-p-wheel-loader/" },
  osha602a: { label: "OSHA 29 CFR 1926.602(a), earthmoving equipment (seat belts, brakes, alarms, scissor points)", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-O/section-1926.602" },
  multiquipMc94: { label: "Multiquip MC94P Series 9 cu ft concrete mixer specifications", url: "https://www.multiquip.com/multiquip/MC94P.htm" },
  whitemanJ36: { label: "Multiquip Whiteman J36B65 36-inch walk-behind trowel specifications", url: "https://www.multiquip.com/multiquip/J36B65.htm" },
  husqvarnaK770: { label: "Husqvarna K 770 power cutter specifications", url: "https://www.husqvarna.com/us/power-cutters/k770/" },
  osha701: { label: "OSHA 29 CFR 1926.701, concrete and masonry general requirements", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-Q/section-1926.701" },
  osha702: { label: "OSHA 29 CFR 1926.702, requirements for concrete equipment and tools", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-Q/section-1926.702" },
  osha1153: { label: "OSHA 29 CFR 1926.1153, respirable crystalline silica (Table 1)", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-Z/section-1926.1153" },
  toroTrx16: { label: "Toro TRX-16 walk-behind trencher (model 22972) specifications", url: "https://www.toro.com/en/product/22972" },
  ditchWitchCx: { label: "Ditch Witch CX Series walk-behind trencher literature (2026, PDF)", url: "https://www.ditchwitch.com/wp-content/uploads/2026/06/2026-Updated-CX-Series-Literature.pdf" },
  ditchWitchRt45: { label: "Ditch Witch RT45 ride-on trencher literature (PDF)", url: "https://www.ditchwitch.com/wp-content/uploads/2022/08/RT45-Literature.pdf" },
  genieGth5519: { label: "Genie GTH-5519 telehandler specifications (PDF)", url: "https://www.genielift.com/docs/default-source/product-specifications/telehandlers/en/current/gthspec_gth5519_en-us_na_lr.pdf" },
  genieGth636: { label: "Genie GTH-636 telehandler specifications (PDF)", url: "https://www.genielift.com/docs/default-source/product-specifications/telehandlers/en/current/gthspec_gth636_en-us_na_lr.pdf?sfvrsn=ca38784e_4" },
  genieGth844: { label: "Genie GTH-844 telehandler specifications (PDF)", url: "https://www.genielift.com/docs/default-source/product-specifications/telehandlers/en/current/gthspec_gth844_en-us_na_lr.pdf?sfvrsn=c7c55b28_4" },
  genieGth1056: { label: "Genie GTH-1056 telehandler specifications (PDF)", url: "https://www.genielift.com/docs/default-source/product-specifications/telehandlers/en/current/gthspec_gth1056_en-us_na_lr.pdf?sfvrsn=aa12b95_4" },
  osha1400: { label: "OSHA 29 CFR 1926.1400, cranes and derricks in construction: scope", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-CC/section-1926.1400" },
  osha200: { label: "OSHA 29 CFR 1926.200 (accident prevention signs and tags)", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-G/section-1926.200" },
  osha201: { label: "OSHA 29 CFR 1926.201 (signaling)", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-G/section-1926.201" },
  txdotTmutcd: { label: "TxDOT: Texas Manual on Uniform Traffic Control Devices (2025 TMUTCD, Revision 1)", url: "https://www.txdot.gov/business/resources/traffic-design-standards/tmutcd.html" },
  tmutcdPart6: { label: "TMUTCD Part 6, Temporary Traffic Control (PDF)", url: "https://www.txdot.gov/content/dam/docs/division/trf/tmutcd/part-6-temporary-traffic-control.pdf" },
  bobcatS510: { label: "Bobcat S510 skid-steer loader specifications", url: "https://www.bobcat.com/na/en/equipment/loaders/skid-steer-loaders/s510" },
  bobcatS590: { label: "Bobcat S590 skid-steer loader specifications", url: "https://www.bobcat.com/na/en/equipment/loaders/skid-steer-loaders/s590" },
  bobcatS650: { label: "Bobcat S650 skid-steer loader specifications", url: "https://www.bobcat.com/na/en/equipment/loaders/skid-steer-loaders/s650" },
  bobcatS770: { label: "Bobcat S770 skid-steer loader specifications", url: "https://www.bobcat.com/na/en/equipment/loaders/skid-steer-loaders/s770" },
  bobcatT66: { label: "Bobcat T66 compact track loader specifications", url: "https://www.bobcat.com/na/en/equipment/loaders/compact-track-loaders/t66" },
  bobcatT76: { label: "Bobcat T76 compact track loader specifications", url: "https://www.bobcat.com/na/en/equipment/loaders/compact-track-loaders/t76" },
  osha1408: { label: "OSHA 29 CFR 1926.1408, power line safety (up to 350 kV), equipment operations", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-CC/section-1926.1408" },
  osha1411: { label: "OSHA 29 CFR 1926.1411, power line safety, while traveling under or near power lines", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-CC/section-1926.1411" },
  osha1409: { label: "OSHA 29 CFR 1926.1409, power line safety (over 350 kV)", url: "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XVII/part-1926/subpart-CC/section-1926.1409" },
  tceqCgp: { label: "TCEQ: TPDES Construction General Permit TXR150000, effective March 5, 2023 (PDF)", url: "https://www.tceq.texas.gov/downloads/permitting/stormwater/general/construction/2023-cgp-txr150000.pdf" },
  txTransp547: { label: "Texas Transportation Code ch. 547, vehicle equipment (secs. 547.401, 547.402, 547.405, brakes)", url: "https://statutes.capitol.texas.gov/Docs/TN/htm/TN.547.htm" },
  txTransp521: { label: "Texas Transportation Code ch. 521, driver's licenses (sec. 521.081, Class A license)", url: "https://statutes.capitol.texas.gov/Docs/TN/htm/TN.521.htm" },
  cfr383_91: { label: "49 CFR 383.91, commercial motor vehicle groups", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-F/section-383.91" },
  cfr393_130: { label: "49 CFR 393.130, securement of heavy vehicles, equipment and machinery", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-I/section-393.130" },
  cfr393_106: { label: "49 CFR 393.106, general cargo securement and aggregate working load limit", url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-I/section-393.106" },
  toyotaCorePneumatic: { label: "Toyota Material Handling: Core IC Pneumatic Forklift specifications (3,000–6,500 lb)", url: "https://www.toyotaforklift.com/lifts/internal-combustion-forklifts-pneumatic-tire/core-ic-pneumatic-forklift" },
  tac111145: { label: "30 Tex. Admin. Code § 111.145, Construction and Demolition (via Cornell LII)", url: "https://www.law.cornell.edu/regulations/texas/30-Tex-Admin-Code-SS-111-145" },
  melissaDesignManual: citySources.melissaDesignManual,
} satisfies Record<string, SourceLink>;

const shared = {
  texas811: citySources.texas811,
  utilitiesCode251: citySources.utilitiesCode251,
  nwsDfw: citySources.nwsDfwClimate,
  usdaHoustonBlack: citySources.usdaHoustonBlack,
  usdaOsd: citySources.usdaOsd,
  oshaTrenching: citySources.oshaTrenching,
  planoTomorrow: citySources.planoTomorrowFaq,
  arlingtonRow: citySources.arlingtonRowManual,
  irvingRow: citySources.irvingRowCode,
  friscoLineLocates: citySources.friscoLineLocates,
  friscoPlan: citySources.friscoPlan,
  mckinneyTownCenter: citySources.mckinneyTownCenter,
  mckinneyRow: citySources.mckinneyRowManual,
  tceq: citySources.tceqConstructionStormwater,
  friscoGeneralNotes: citySources.friscoGeneralNotes,
  oshaAerialLifts: citySources.oshaAerialLifts,
  oshaScissorLifts: citySources.oshaScissorLifts,
  texasHighVoltage: citySources.texasHighVoltage,
  faaPart77: citySources.faaPart77,
  garlandStrategicPlan: citySources.garlandStrategicPlan,
  garlandRowChecklist: citySources.garlandRowChecklist,
  grandPrairieAbout: citySources.grandPrairieAbout,
  grandPrairieEngineeringPermits: citySources.grandPrairieEngineeringPermits,
  grandPrairieFranchisePermit: citySources.grandPrairieFranchisePermit,
  mesquitePlan: citySources.mesquitePlan,
  mesquiteRow: citySources.mesquiteRow,
  carrolltonTransitCenter: citySources.carrolltonTransitCenter,
  carrolltonNoise: citySources.carrolltonNoise,
  richardsonEnhancementAreas: citySources.richardsonEnhancementAreas,
  richardsonRow: citySources.richardsonRow,
};

export const skidSteerVsMiniExcavator: Guide = {
  slug: "skid-steer-vs-mini-excavator",
  title: "Skid Steer vs Mini Excavator: Which Should You Rent?",
  shortTitle: "Skid Steer vs Mini Excavator",
  metaTitle: "Skid Steer vs Mini Excavator: Which Should You Rent?",
  metaDescription:
    "Compare skid steers, compact track loaders and mini excavators with manufacturer specs: what each does best, capacity, access and ground, and when to rent both.",
  summary:
    "How the two compact machines differ, what each is best for, and how to compare capacity, width and ground conditions using published specs.",
  intro: [
    "Skid steers and mini excavators are both compact, both run attachments and often work the same residential and light commercial jobs, but they're built for different work. A mini excavator digs: it sits in one spot, reaches down and swings spoil aside. A skid steer, or its tracked cousin the compact track loader, carries: it drives material around the site in a bucket or on forks.",
    "This guide compares them using published manufacturer specifications, separates what each machine is best for, and covers the jobs that need both.",
  ],
  heroImage: {
    src: "/images/resources/skid-steer-vs-mini-excavator.webp",
    alt: "Compact track loader with a loaded bucket beside a mini excavator digging in a fenced residential backyard",
  },
  datePublished: "2026-10-02",
  dateModified: "2026-10-02",
  keyTakeaways: [
    "Rent a mini excavator when the work is mostly digging below grade: trenches, footings, utility connections, drainage, stumps and roots.",
    "Rent a skid steer or compact track loader when the work is mostly moving material at or above grade: grading, spreading base, hauling spoil, clearing and attachment work.",
    "Ask for tracks when the ground is soft or wet, and compare loader capacity on the same basis, since track loaders may be rated at 35% of tipping load and skid steers at 50%.",
    "Many jobs use both: the excavator digs, and the loader moves spoil, brings in backfill and cleans up.",
  ],
  sections: [
    {
      id: "how-they-work",
      heading: "How the Two Machines Work",
      blocks: [
        { type: "p", text: "A mini excavator, also called a compact excavator, is a tracked digging machine whose upper structure (cab, boom, arm and bucket) rotates on its undercarriage. It digs by pulling the bucket toward itself, so it can work below the level it sits on and swing each load to a pile or truck without moving. Most carry a front blade; John Deere notes the backfill blade on its 35 P-Tier can level and backfill trenches, and can clamp and carry pipe or rocks together with the bucket." },
        { type: "p", text: "A skid steer is a compact, rigid-frame loader on four wheels that steers by driving the wheels on each side at different speeds. Its lift arms raise a bucket, forks or another attachment in front of the operator. A compact track loader (CTL) is the same idea on rubber tracks. Both are built to push, lift, carry and load rather than to dig deep." },
        { type: "p", text: "So the numbers to compare are different. A mini excavator is sized by dig depth, reach and breakout force; a loader by rated operating capacity, lift height and the hydraulic flow available for attachments." },
      ],
      sources: [sources.deere35p],
    },
    {
      id: "best-for",
      heading: "What Each Machine Is Best For",
      blocks: [
        {
          type: "columns",
          columns: [
            {
              title: "Mini excavator",
              items: [
                "Utility, water, sewer and irrigation trenches, especially deeper or tighter ones",
                "Footings and foundation trenches",
                "Drainage work, French drains and dry wells",
                "Careful digging near existing utilities and structures",
                "Stumps, roots and light demolition with a thumb or breaker",
                "Backfilling and rough leveling with the blade",
              ],
            },
            {
              title: "Skid steer or compact track loader",
              items: [
                "Rough and finish grading",
                "Spreading gravel, base, topsoil and mulch",
                "Moving spoil and debris around the site and loading trucks",
                "Clearing brush and general site cleanup",
                "Moving pallets with forks",
                "Running powered attachments such as augers, trenchers, breakers, brush cutters and cold planers",
              ],
            },
          ],
        },
        { type: "p", text: "Neither fits everything. A long, narrow run of irrigation line or conduit may suit a [trencher](/equipment/trencher-rental), and deep excavations or truck loading on a large site call for a full-size [excavator](/equipment/excavator-rental). For big stockpiles and truck loading on large sites, consider a [wheel loader](/equipment/wheel-loader-rental)." },
      ],
      sources: [sources.deere334p],
    },
    {
      id: "specs",
      heading: "Compare the Specs: Illustrative Examples",
      blocks: [
        { type: "p", text: "These published specs for a few representative models are illustrative, not a ranking. Figures change with cab, arm, tracks and counterweight, so confirm the exact machine with your provider." },
        {
          type: "table",
          caption: "Mini excavators",
          columns: ["Model", "Operating weight", "Max dig depth", "Bucket breakout", "Width"],
          rows: [
            ["Kubota U17-5 (zero tail swing)", "3,902 lb", "7 ft 6.2 in", "3,547 lbf", "3 ft 3.4 in to 4 ft 3.2 in (variable)"],
            ["John Deere 35 P-Tier (zero tail swing)", "8,135 lb", "10 ft 0 in", "6,085 lbf", "5 ft 9 in"],
            ["John Deere 60 P-Tier", "13,620 lb", "12 ft 4 in", "9,240 lbf", "6 ft 7 in"],
          ],
        },
        {
          type: "table",
          caption: "Skid steers and compact track loaders",
          columns: ["Model", "Operating weight", "Rated operating capacity", "Tipping load", "Width (no bucket)", "Hinge pin height"],
          rows: [
            ["John Deere 318 P-Tier skid steer (vertical lift)", "6,542 lb", "1,945 lb", "3,890 lb", "62.9 in", "120 in"],
            ["John Deere 334 P-Tier skid steer (vertical lift)", "10,264 lb", "4,000 lb (with standard counterweight set)", "8,000 lb", "78.5 in", "132 in"],
            ["John Deere 317 P-Tier track loader (vertical lift)", "8,423 lb", "2,125 lb", "6,070 lb", "65.1 in", "121 in"],
            ["Kubota SVL75-3 track loader (vertical lift)", "9,190 lb (open cab)", "2,490 lb at 35% of tipping load; 3,557 lb at 50%", "7,112 lb", "65.9 in (standard track)", "122.7 in"],
          ],
          note: "Kubota's operating weights include a 165 lb operator. Deere's 35 P-Tier figures are with a cab.",
        },
        { type: "p", text: "Two patterns stand out. The smallest mini excavator here narrows to about 3 ft 3 in, slimmer than any loader in the table, so it can reach side yards and gates a loader can't. And the loaders weigh roughly 6,500 to 10,300 lb before attachments, which matters for trailers, turf and finished surfaces." },
      ],
      sources: [sources.kubotaU175Launch, sources.kubotaU175Brochure, sources.deere35p, sources.deere60p, sources.deere318p, sources.deere334p, sources.deere317p, sources.kubotaSvl753],
    },
    {
      id: "capacity",
      heading: "Reading Loader Capacity: ROC and Tipping Load",
      blocks: [
        { type: "p", text: "A loader's rated operating capacity (ROC) is the load it's rated to handle in normal operation, set as a fraction of its tipping load. In Deere's published figures, the 318 P-Tier skid steer's ROC is half its tipping load (1,945 of 3,890 lb), while the 317 P-Tier compact track loader's is 35% (2,125 of 6,070 lb)." },
        { type: "p", text: "That difference trips people up. Kubota lists its SVL75-3 track loader at 2,490 lb of ROC at 35% of tipping load and 3,557 lb at 50%. When you compare a skid steer with a track loader, or one brand with another, check which basis each number uses." },
        { type: "p", text: "Material weight matters too: wet clay or a pallet of block weighs far more than mulch. Ask for the machine's capacity with the attachment you plan to use." },
      ],
      sources: [sources.deere318p, sources.deere317p, sources.kubotaSvl753],
    },
    {
      id: "access-ground",
      heading: "Access, Ground and Surfaces",
      blocks: [
        { type: "p", text: "Measure the narrowest point on the route to the work, such as a gate, side yard or gap between a house and a fence, before you choose. Kubota's U17-5 retracts its undercarriage to about 3 ft 3 in for narrow passages and widens to 4 ft 3.2 in for stability, and Deere says its 316 and 318 P-Tier skid steers are under 63 in wide." },
        { type: "p", text: "Tracks spread a machine's weight, and wider tracks spread it further. Kubota lists the SVL75-3's ground pressure at 5.8 psi on standard 12.6 in tracks and 4.7 psi on 15.8 in wide tracks (open cab). The Deere 35 P-Tier mini excavator is listed at 4.8 psi on rubber tracks with a cab. On pavement and firm, dry ground, a wheeled skid steer is worth considering, and it travels faster: Deere's two-speed option on the 316 and 318 P-Tier reaches 10.1 mph." },
        { type: "p", text: "Clay changes the plan. USDA describes the Blackland Prairie's Houston Black clay, found from north of Dallas to San Antonio, as having very high shrink-swell potential and being very sticky and very plastic when wet, and the National Weather Service notes that spring and fall are the wettest seasons in Dallas–Fort Worth. On wet clay, ask for tracks or wide tracks, and plan mats or plywood wherever a machine crosses lawn, pavers or a driveway." },
      ],
      sources: [sources.kubotaU175Brochure, sources.deere318p, sources.kubotaSvl753, sources.deere35pSpecSheet, shared.usdaHoustonBlack, shared.usdaOsd, shared.nwsDfw],
    },
    {
      id: "both",
      heading: "When You Need Both",
      blocks: [
        { type: "p", text: "Plenty of jobs use both. On a footing or utility job, the mini excavator digs and sets spoil aside, then the loader hauls it away, brings in base or backfill and cleans up. On a tight site, renting them back to back keeps only one machine in the way at a time." },
        { type: "p", text: "The machines don't substitute well for each other. A skid steer can't reach below itself the way an excavator can, and a mini excavator is slow at moving material any distance: Deere lists the 35 P-Tier's top travel speed at 2.7 mph, against up to 10.1 mph for its two-speed 316 and 318 P-Tier skid steers. Loaders can run trencher and auger attachments for some digging; ask which attachments the machine's hydraulics support." },
      ],
      sources: [sources.deere35pSpecSheet, sources.deere318p, sources.kubotaSvl753],
    },
    {
      id: "safety",
      heading: "Safety Basics for Either Machine",
      blocks: [
        {
          type: "list",
          items: [
            "Call before you dig. Texas law requires notice to the one-call system at least 48 hours before excavating, not counting weekends and legal holidays; call 811 or submit a ticket online with Texas811. OSHA also requires the estimated location of underground utilities to be determined before an excavation is opened, and the exact location to be found by safe means as digging gets close.",
            "Protect trenches. OSHA requires a protective system, such as sloping, shoring or a trench box, for excavations 5 feet deep or more unless they're entirely in stable rock. Shallower trenches need one too unless a competent person finds no sign of a potential cave-in. Trenches 4 feet or deeper need a ladder, stairway or ramp within 25 feet of lateral travel, and spoil has to stay at least 2 feet from the edge.",
            "Keep people clear. No one may stand under loads handled by lifting or digging equipment, and when an operator can't clearly see the edge of an excavation, OSHA requires a warning system such as barricades, signals or stop logs.",
            "Belt in and back up carefully. OSHA requires seat belts on construction earthmoving equipment such as loaders, and a reverse alarm or a signal person when a machine's view to the rear is obstructed.",
            "Park it down. Loader buckets must be fully lowered or blocked when not in use or under repair.",
          ],
        },
        { type: "p", text: "Read the operator's manual and ask for a walkaround at delivery. This summary doesn't replace the regulations or your site's safety plan." },
      ],
      sources: [shared.utilitiesCode251, shared.texas811, sources.osha651, sources.osha652, sources.osha602, sources.osha600],
    },
    {
      id: "dfw",
      heading: "Planning a DFW Project",
      blocks: [
        { type: "p", text: "The choice plays out differently across Dallas–Fort Worth. In [Plano](/locations/texas/plano), the City's comprehensive plan FAQ says only about 6% of land is still available for development, so much of the work is redevelopment on established lots, where a narrow mini excavator and a compact loader fit better than larger machines. Around [McKinney's](/locations/texas/mckinney) historic downtown, the City's plan describes infill and adaptive reuse in a largely developed core, which suits the same compact pairing." },
        { type: "p", text: "Check utility rules before either machine digs in the right-of-way. [Frisco](/locations/texas/frisco) requires separate City line locates, outside the 811 process, for digging deeper than 18 inches in City right-of-way or easements. [Arlington](/locations/texas/arlington) takes its own City locate requests at least two working days ahead and doesn't mark private services, and [Irving's](/locations/texas/irving) right-of-way rules make it City policy not to cut streets or sidewalks. Each city page has the details and sources." },
      ],
      sources: [shared.planoTomorrow, shared.mckinneyTownCenter, shared.friscoLineLocates, shared.arlingtonRow, shared.irvingRow],
    },
  ],
  faqs: [
    { question: "Can a skid steer dig a trench?", answer: "Only in a limited way. A bucket can cut and scrape at grade, and trencher or auger attachments handle narrow trenches and holes, but a skid steer can't reach below itself the way a mini excavator does. For footings, deeper utility trenches or digging near existing lines, a mini excavator is the better tool." },
    { question: "Is a compact track loader the same as a skid steer?", answer: "They share the same basic design and many of the same attachments, but a compact track loader runs on rubber tracks instead of wheels. Tracks spread the machine's weight, which helps on soft or wet ground. Deere publishes its track loaders' capacity at 35% of tipping load and its skid steers' at 50%, and Kubota lists its SVL75-3 track loader at both, so check the basis when you compare numbers." },
    { question: "What size mini excavator do I need for a residential job?", answer: "Start with the deepest cut and the narrowest access. In the examples in this guide, the Kubota U17-5, at under 4,000 lb, digs to about 7.5 feet and narrows to about 3 feet 3 inches, while the 8,135 lb Deere 35 P-Tier digs to 10 feet but is 5 feet 9 inches wide. Our excavator sizing guide covers the full range of sizes." },
    { question: "Can I tow a skid steer or mini excavator myself?", answer: "Some compact machines are light enough for a pickup and trailer; Deere says its 316 through 318 P-Tier loaders, at 6,542 to 8,423 lb, can be trailered behind a standard pickup. Check the truck, trailer, hitch and tie-down ratings against the machine's weight with attachments, or ask the provider to deliver." },
  ],
  relatedEquipment: [
    { slug: "mini-excavator-rental", reason: "Trenches, footings, drainage and utility work on tight sites." },
    { slug: "skid-steer-rental", reason: "Grading, material moving and attachment work, on wheels or tracks." },
    { slug: "trencher-rental", reason: "Long, narrow runs for irrigation, conduit and small utilities." },
    { slug: "excavator-rental", reason: "When the job outgrows a compact machine: deeper cuts and truck loading." },
  ],
  relatedGuides: ["what-size-excavator-do-i-need"],
};

export const excavatorSizeGuide: Guide = {
  slug: "what-size-excavator-do-i-need",
  title: "What Size Excavator Do You Need? A Rental Guide for Contractors and Home Projects",
  shortTitle: "What Size Excavator Do You Need?",
  metaTitle: "What Size Excavator Do You Need? A Rental Guide",
  metaDescription:
    "Size an excavator by dig depth, reach, breakout, width, tail swing and transport, with illustrative compact, midi and standard specs from Kubota and John Deere.",
  summary:
    "Match dig depth, reach, width, tail swing and transport to your job, with illustrative compact, midi and standard examples and the trench safety rules that apply.",
  intro: [
    "Excavator size comes down to four questions: how deep you need to dig, how much room the machine has to work and swing, what the ground and surfaces can take, and how the machine gets to the site. Answer those and the bucket and power follow.",
    "This guide works through each one with published manufacturer specs, illustrative compact, midi and standard classes, and the safety rules that apply once a trench gets deep.",
  ],
  heroImage: {
    src: "/images/resources/what-size-excavator-do-i-need.webp",
    alt: "Three excavators, from mini to full-size, lined up on a graded dirt site with homes in the distance",
  },
  datePublished: "2026-10-02",
  dateModified: "2026-10-02",
  keyTakeaways: [
    "Start with your deepest cut, and choose a machine whose published maximum dig depth clears it with room to spare.",
    "Measure access: the narrowest gate or gap, overhead lines, and the space the upper structure needs to swing.",
    "Compact machines suit residential lots, utilities and landscaping; midi machines step up for bigger trenches and site work; standard excavators handle mass excavation, deep utilities and truck loading.",
    "Under OSHA rules, trenches 5 feet deep or more need a protective system, whatever size machine digs them.",
  ],
  sections: [
    {
      id: "classes",
      heading: "Excavator Size Classes",
      blocks: [
        { type: "p", text: "There's no single industry definition of excavator classes, and manufacturers group their lines differently. A John Deere article gives its compact excavator line as 3,790 to 13,620 lb, and Deere lists its next group, starting with the 75 P-Tier, as mid-size excavators. The classes below are a practical shorthand; their weight ranges come from this guide's example machines and are illustrative, not standard categories." },
        {
          type: "list",
          items: [
            "Compact or mini (about 3,900 to 13,600 lb here): residential work, utilities, landscaping, footings and drainage, often with zero or reduced tail swing.",
            "Midi (about 18,500 to 20,300 lb here): larger utility trenches, small pads and site work where a compact machine is undersized.",
            "Standard (about 31,500 to 81,000 lb here): mass excavation, deep sewer and storm drain, detention ponds and truck loading.",
          ],
        },
        {
          type: "table",
          caption: "Illustrative excavator specs by class",
          columns: ["Model", "Class", "Operating weight", "Max dig depth", "Bucket breakout", "Width", "Tail swing radius"],
          rows: [
            ["Kubota U17-5", "Compact", "3,902 lb", "7 ft 6.2 in", "3,547 lbf", "3 ft 3.4 in to 4 ft 3.2 in", "Zero tail swing"],
            ["John Deere 35 P-Tier", "Compact", "8,135 lb", "10 ft 0 in", "6,085 lbf", "5 ft 9 in", "2 ft 10 in (zero tail swing)"],
            ["John Deere 60 P-Tier", "Compact", "13,620 lb", "12 ft 4 in", "9,240 lbf", "6 ft 7 in", "4 ft 3 in"],
            ["John Deere 75 P-Tier", "Midi", "18,559–19,326 lb", "15 ft 3 in", "13,264 lbf", "8 ft 1 in", "4 ft 7 in"],
            ["John Deere 85 P-Tier", "Midi", "19,238–20,296 lb", "14 ft 10 in", "13,264 lbf", "8 ft 1 in", "5 ft 3 in"],
            ["John Deere 135 P-Tier", "Standard (reduced tail swing)", "31,526–33,951 lb", "19 ft 8 in", "23,380 lbf", "8 ft 6 in", "4 ft 11 in"],
            ["John Deere 210 P-Tier", "Standard", "49,380–51,370 lb", "21 ft 10 in", "36,644 lbf", "10 ft 5 in", "9 ft 5 in"],
            ["John Deere 350 P-Tier", "Standard", "80,985 lb", "24 ft 3 in (up to 26 ft 10 in by configuration)", "55,303 lbf", "11 ft 1 in", "11 ft 10 in"],
          ],
          note: "Figures as published by each manufacturer. Deere dig depths are for the mono boom, and Deere widths are over the undercarriage. Weight ranges reflect listed configurations; arms, counterweights, tracks and cabs change the numbers.",
        },
      ],
      sources: [sources.deereCompactLine, sources.kubotaU175Launch, sources.kubotaU175Brochure, sources.deere35p, sources.deere60p, sources.deere75p, sources.deere85p, sources.deere135p, sources.deere210p, sources.deere350p],
    },
    {
      id: "depth",
      heading: "Start With Dig Depth and Reach",
      blocks: [
        { type: "p", text: "Maximum dig depth is the deepest point the bucket can reach with the machine on level ground, and it's the first number to check. Work out the deepest point of the job, including pipe bedding or the bottom of a footing, and pick a machine whose published depth clears it with room to spare." },
        { type: "p", text: "A flat-bottomed trench is shallower than that maximum point: Deere lists the 210 P-Tier at 21 ft 10 in of maximum depth but 21 ft 2 in for an 8 ft flat bottom. Also check dump height against the truck bed or spoil pile; Deere's 35 P-Tier, for example, dumps at 10 ft 10 in." },
        { type: "p", text: "In the table, compact machines dig to about 7.5 to 12 feet, the midi to about 15 feet and the standard machines to about 20 feet or more. For long, shallow runs of irrigation, conduit or small water line, a [trencher](/equipment/trencher-rental) may be the better tool, cutting a consistent narrow trench with less spoil to handle." },
      ],
      sources: [sources.deere210p, sources.deere35p],
    },
    {
      id: "breakout",
      heading: "Breakout Force and Buckets",
      blocks: [
        { type: "p", text: "Bucket breakout force is the digging force the bucket can exert at its cutting edge. In the table it climbs from about 3,500 lbf on the smallest compact machine to about 55,000 lbf on the largest standard one." },
        { type: "p", text: "Breakout matters most in hard digging: compacted fill, dense dry clay, old foundations and roots. If the ground is tough, consider stepping up a size or adding a ripper tooth or breaker attachment. Bucket width should follow the trench, with narrow trenching buckets for utility lines and wider buckets for general digging and loading. Ask which buckets come with the machine and whether a quick coupler or hydraulic thumb is available." },
      ],
      sources: [sources.kubotaU175Launch, sources.deere350p],
    },
    {
      id: "access",
      heading: "Width, Tail Swing and Working Space",
      blocks: [
        { type: "p", text: "Compare the machine's width with the narrowest point on the route to the work. Kubota's U17-5 retracts to about 3 ft 3 in for narrow passages and widens to about 4 ft 3 in for stability, while Deere's 35 P-Tier is 5 ft 9 in wide and its 210 P-Tier measures 10 ft 5 in over the undercarriage. Look up as well: power lines, tree limbs and eaves all limit where a boom can work." },
        { type: "p", text: "Tail swing is how far the back of the upper structure sweeps past the tracks as the machine rotates. Zero-tail-swing designs like the Kubota U17-5 and Deere 35 P-Tier keep it within the track width, which Deere says helps in tight urban and residential spaces. Conventional machines need clear space behind them: the Deere 210 P-Tier's tail swing radius is 9 ft 5 in, against 4 ft 11 in for the reduced-tail-swing 135 P-Tier." },
        { type: "p", text: "On tight lots, plan where the machine will dig, swing and dump without striking a wall, fence or neighboring property, and keep spoil at least 2 feet back from the trench edge, as OSHA requires." },
      ],
      sources: [sources.kubotaU175Launch, sources.deere35p, sources.deereCompactLine, sources.deere210p, sources.deere135p, sources.osha651],
    },
    {
      id: "ground",
      heading: "Weight, Ground and Surfaces",
      blocks: [
        { type: "p", text: "Operating weight shapes how a machine handles soft ground, turf and slabs; the Deere 35 P-Tier, for example, is listed at 4.8 psi of ground pressure on rubber tracks with a cab. Rubber tracks are easier on finished surfaces than steel, but use mats or plywood over concrete, pavers and lawn." },
        { type: "p", text: "North Texas clay needs extra planning. USDA describes the Houston Black clay of the Blackland Prairie, which runs from north of Dallas to San Antonio, as having very high shrink-swell potential and being very sticky and very plastic when wet. The National Weather Service notes spring and fall are the wettest seasons in Dallas–Fort Worth. Check your parcel in the USDA Web Soil Survey and your geotechnical report, and build weather days into the schedule." },
      ],
      sources: [sources.deere35pSpecSheet, shared.usdaHoustonBlack, shared.usdaOsd, shared.nwsDfw],
    },
    {
      id: "transport",
      heading: "Getting the Machine to the Site",
      blocks: [
        { type: "p", text: "Delivery is part of sizing. The lightest compact excavators weigh under 4,000 lb (the Kubota U17-5 is 3,902 lb), but the truck, trailer, hitch and tie-downs all have to be rated for the machine plus attachments. Larger excavators travel on a truck and lowboy trailer, and the widest are oversize loads: Texas limits most vehicles and loads to 8 ft 6 in wide, so a machine like the Deere 210 P-Tier, at 10 ft 5 in, needs a TxDMV oversize permit to travel on public roads." },
        { type: "p", text: "Ask the provider where the truck will unload and how much room the machine needs to walk off the trailer; narrow streets and overhead lines can limit both." },
      ],
      sources: [sources.kubotaU175Launch, sources.txdmvSize, sources.deere210p],
    },
    {
      id: "safety",
      heading: "Trench Safety at Every Size",
      blocks: [
        {
          type: "list",
          items: [
            "Locate utilities first. Texas law requires notice to the one-call system at least 48 hours before excavating, not counting weekends and legal holidays; call 811 or submit a ticket online. OSHA requires the estimated location of underground installations to be determined before an excavation is opened, and the exact location to be found by safe means as digging approaches it.",
            "Plan protection by depth. OSHA requires a protective system, such as sloping, benching, shoring or a trench box, for excavations 5 feet or deeper unless they're entirely in stable rock, and for shallower ones unless a competent person finds no sign of a potential cave-in. Trenches 20 feet or deeper need a protective system designed by, or based on tabulated data approved by, a registered professional engineer.",
            "Provide a way out. Trenches 4 feet or deeper need a ladder, stairway or ramp within 25 feet of lateral travel.",
            "Keep loads and spoil back. Spoil and equipment must stay at least 2 feet from the edge, no one may stand under loads handled by digging equipment, and a competent person must inspect the excavation daily and after every rainstorm.",
            "Lift by the chart. If you'll lift pipe or other loads with the excavator, use the machine's lift capacity chart. Kubota notes its U17-5 lift ratings follow ISO 10567, don't exceed 75% of static tipping load or 87% of hydraulic lifting capacity, and don't include the bucket or rigging.",
          ],
        },
        { type: "p", text: "This summary doesn't replace the regulations or your site's safety plan." },
      ],
      sources: [shared.utilitiesCode251, shared.texas811, sources.osha651, sources.osha652, shared.oshaTrenching, sources.kubotaU175Brochure],
    },
    {
      id: "jobs",
      heading: "Matching Size to Common Jobs",
      blocks: [
        {
          type: "table",
          caption: "Starting points by job type",
          columns: ["Job", "Class to start with", "What to check"],
          rows: [
            ["Irrigation, drainage and landscaping on a residential lot", "Compact", "Narrowest access, turf protection, trencher for long shallow runs"],
            ["Footings and small foundations", "Compact", "Footing depth and width, and space to set spoil"],
            ["Water and sewer service connections", "Compact or midi", "Depth to the main, right-of-way permits and locates"],
            ["Subdivision utilities and storm drain", "Midi or standard", "Depth, trench box size and truck loading"],
            ["Mass grading, detention ponds and building pads", "Standard", "Truck loading height, ground conditions and haul routes"],
          ],
        },
        { type: "p", text: "Treat these as starting points; depth, access and soil decide the final size. Plan backfill and [compaction equipment](/equipment/compactor-rental) along with the excavator." },
      ],
    },
    {
      id: "dfw",
      heading: "Sizing for DFW Sites",
      blocks: [
        { type: "p", text: "Site type shapes size across the Metroplex. [Frisco's](/locations/texas/frisco) comprehensive plan says roughly 13% of the city is still undeveloped, so much of the work there is grading, utilities and building pads suited to midi and standard excavators. In [Plano](/locations/texas/plano), with only about 6% of land left to develop, redevelopment on established lots tends to call for compact, zero-tail-swing machines. [McKinney](/locations/texas/mckinney) has both: infill around its historic downtown and new construction toward its edges." },
        { type: "p", text: "Check local rules before any size digs in a public right-of-way. McKinney's right-of-way manual requires a trench safety plan for excavations deeper than 5 feet. [Arlington](/locations/texas/arlington) takes its own City locate requests at least two working days ahead, and [Irving's](/locations/texas/irving) right-of-way rules make it City policy not to cut streets or sidewalks. Each city page has the details and sources." },
      ],
      sources: [shared.friscoPlan, shared.planoTomorrow, shared.mckinneyTownCenter, shared.mckinneyRow, shared.arlingtonRow, shared.irvingRow],
    },
  ],
  faqs: [
    { question: "What size excavator do I need for a residential water or sewer line?", answer: "Start with the depth to the main or tap and the access to the work. The compact machines in this guide dig to about 7.5 to 12 feet; if the line is deeper or the ground is hard, step up a size. Any trench 5 feet or deeper needs a protective system under OSHA rules, so plan the trench box or sloping along with the machine." },
    { question: "What's the difference between a mini excavator and a midi excavator?", answer: "There's no formal definition. Midi usually means the step between compact and full-size machines; in this guide's examples, compact machines run up to about 13,600 lb and midi machines about 18,500 to 20,300 lb. Manufacturers group their lines differently, so compare dig depth, width and weight rather than the label." },
    { question: "Can I haul a rented excavator myself?", answer: "Only if the truck, trailer, hitch and tie-downs are rated for the machine's weight plus attachments, and the load is legal. Texas limits most loads to 8 feet 6 inches wide without a permit. Otherwise, ask the provider to deliver." },
  ],
  relatedEquipment: [
    { slug: "excavator-rental", reason: "Midi and standard machines for deep utilities, site work and truck loading." },
    { slug: "mini-excavator-rental", reason: "Compact machines for residential lots, footings and utility connections." },
    { slug: "trencher-rental", reason: "A narrower option for long, shallow utility and irrigation runs." },
  ],
  relatedGuides: ["skid-steer-vs-mini-excavator", "site-preparation-equipment"],
};

export const boomLiftGuide: Guide = {
  slug: "how-to-choose-a-boom-lift",
  title: "How to Choose the Right Boom Lift",
  shortTitle: "How to Choose a Boom Lift",
  metaTitle: "How to Choose the Right Boom Lift",
  metaDescription:
    "Compare articulating and telescopic boom lifts and scissor lifts with manufacturer specs: working height, reach, capacity, ground pressure, power lines and OSHA rules.",
  summary:
    "Articulating vs telescopic booms, when a scissor lift fits better, and how to read working height, reach, capacity and ground specs before you rent.",
  intro: [
    "A boom lift puts workers and their tools on a platform at the end of an arm that can reach up, out and sometimes over obstacles. The two main types, articulating and telescopic, solve different problems, and for a lot of work directly overhead a scissor lift does the job with a simpler machine.",
    "This guide compares them using published manufacturer specifications, separates what each type is best for, and covers the ground, power-line and OSHA rules that decide whether a lift can be set up safely where you need it.",
  ],
  heroImage: {
    src: "/images/resources/how-to-choose-a-boom-lift.webp",
    alt: "Telescopic boom lift and scissor lift with workers at the wall of a steel-frame building on a gravel lot",
  },
  datePublished: "2026-10-08",
  dateModified: "2026-10-08",
  keyTakeaways: [
    "Start with the working height and horizontal distance to the actual work point, not the building height. Genie's US spec sheets define working height as platform height plus 6 feet.",
    "Choose an articulating boom to reach up and over obstacles in tight spaces, a telescopic boom for the most height and straight-line outreach, and a scissor lift when the work is directly overhead on firm, level ground.",
    "Add up people, tools and materials against platform capacity. Many booms carry more in a restricted zone close to the machine than across their full range.",
    "Check weight, width, tailswing and ground pressure against the route and the surface, and keep every part of the lift at least 6 feet from high voltage overhead lines unless the line's operator has made safety arrangements.",
  ],
  sections: [
    {
      id: "types",
      heading: "Three Types of Lift",
      blocks: [
        { type: "p", text: "An articulating boom, sometimes called a knuckle boom, has an arm that bends at one or more joints. That lets the platform rise, reach out and come back down over an obstacle such as a canopy, a parapet or a run of rooftop equipment. Genie lists this as up-and-over clearance; on its Z-45 XC it's 24 ft 5 in." },
        { type: "p", text: "A telescopic boom, or straight boom, extends in a straight line. It trades some of that flexibility for more height and much more horizontal outreach from one setup: Genie's S-85 XC reaches 74 ft 6 in out at its maximum, and it can also reach 8 ft 8 in below the level the machine sits on." },
        { type: "p", text: "A scissor lift raises a wide platform straight up on crossed supports. It has little or no outreach, but its deck holds a worker alongside materials, and it's often the simplest machine for ceiling and wall work above a level floor. OSHA classifies scissor lifts differently from booms, as the safety section explains." },
      ],
      sources: [sources.genieZ45xc, sources.genieS85xc, shared.oshaScissorLifts],
    },
    {
      id: "best-for",
      heading: "What Each Type Is Best For",
      blocks: [
        {
          type: "columns",
          columns: [
            {
              title: "Articulating boom",
              items: [
                "Reaching up and over canopies, parapets, piping and other obstacles",
                "Working around building features in tight areas",
                "Zero-tailswing models beside walls, traffic or other trades",
                "Narrow electric models for indoor work and finished floors",
                "Facades, lighting, signs and roof edges at low to mid heights",
              ],
            },
            {
              title: "Telescopic boom",
              items: [
                "Maximum height and straight-line outreach from one setup",
                "Reaching across landscaping, trenches or setbacks to a building face",
                "Tall walls, steel and glazing on large commercial and industrial buildings",
                "Covering a long elevation with fewer moves",
                "Some models reach below grade, such as over an excavation edge",
              ],
            },
            {
              title: "Scissor lift",
              items: [
                "Ceilings, lighting, sprinklers, HVAC and drywall directly overhead",
                "Work that needs room for a worker plus materials on the deck",
                "Level slabs and finished floors, with electric slab models",
                "Long runs along a wall or ceiling, driving between tasks",
                "Rough-terrain models for outdoor work on firm, graded ground",
              ],
            },
          ],
        },
        { type: "p", text: "Aerial lifts are built to carry workers and their tools. To lift and place pallets, bundles or roofing, a [telehandler](/equipment/telehandler-rental) is the machine designed for the job. For configurations and sizes, see the [boom lift](/equipment/boom-lift-rental) and [scissor lift](/equipment/scissor-lift-rental) pages." },
      ],
    },
    {
      id: "height-reach",
      heading: "Working Height, Platform Height and Reach",
      blocks: [
        { type: "p", text: "Manufacturers publish two heights. Platform height is how high the floor of the platform goes; working height adds an allowance for a person standing on it. Genie's US spec sheets add 6 feet to platform height, so its Z-45 XC lists 45 ft 6 in of platform height and 51 ft 6 in of working height." },
        { type: "p", text: "Measure to the actual work point, then measure the horizontal distance from the closest spot the machine can safely sit. A boom's maximum height and maximum outreach aren't available at the same time, so check the manufacturer's range-of-motion chart, which shows where the platform can reach at each height, rather than the headline numbers." },
        { type: "p", text: "The specs below are illustrative, not a ranking; confirm the exact machine with your provider." },
        {
          type: "table",
          caption: "Boom lifts",
          columns: ["Model", "Type", "Platform height", "Horizontal reach", "Platform capacity", "Width", "Weight"],
          rows: [
            ["Genie Z-30/20N (electric)", "Articulating, narrow", "30 ft", "21 ft 5 in", "500 lb", "3 ft 11 in", "14,421 lb"],
            ["Genie Z-45 XC (diesel)", "Articulating", "45 ft 6 in", "24 ft 9 in", "660 lb unrestricted; 1,000 lb restricted", "7 ft 6 in", "16,360 lb"],
            ["JLG 600S", "Telescopic", "59 ft 8 in", "50 ft 2 in", "600 lb unrestricted; 1,000 lb restricted", "8 ft 2 in", "21,647 lb"],
            ["Genie S-85 XC (electric)", "Telescopic", "85 ft", "74 ft 6 in", "660 lb unrestricted; 1,000 lb restricted", "8 ft 2 in", "38,908 lb"],
          ],
          note: "Standard configurations as published; options and country standards can change weight. Genie's working heights add 6 ft to platform height.",
        },
        {
          type: "table",
          caption: "Electric slab scissor lifts",
          columns: ["Model", "Platform height, indoor", "Platform height, outdoor", "Capacity", "Width", "Weight"],
          rows: [
            ["Genie GS-1930", "19 ft 3 in", "14 ft 8 in", "500 lb", "2 ft 6.2 in", "3,209 lb"],
            ["Genie GS-3246", "32 ft 1 in", "22 ft", "700 lb", "3 ft 10 in", "5,218 lb"],
          ],
        },
        { type: "p", text: "Note the scissor rows: Genie rates these slab scissors for less height outdoors than indoors. If a scissor will work outside, check the outdoor rating, not the bigger indoor number." },
      ],
      sources: [sources.genieZ3020n, sources.genieZ45xc, sources.jlg600s, sources.genieS85xc, sources.genieGs1930, sources.genieGs3246],
    },
    {
      id: "capacity",
      heading: "Platform Capacity",
      blocks: [
        { type: "p", text: "Platform capacity is the total weight of people, tools and materials the platform is rated to carry, so add it up before you book." },
        { type: "p", text: "Many booms publish two ratings. Genie's Z-45 XC and S-85 XC carry 660 lb anywhere in their working range and up to 1,000 lb in a restricted zone closer to the machine, and JLG lists 600 lb and 1,000 lb for the 600S. If the job needs the higher rating, confirm on the range chart that the work point sits inside that zone. Narrow electric booms are rated lower; the Z-30/20N carries 500 lb." },
        { type: "p", text: "OSHA prohibits exceeding the boom and basket load limits specified by the manufacturer." },
      ],
      sources: [sources.genieZ45xc, sources.genieS85xc, sources.jlg600s, sources.genieZ3020n, shared.oshaAerialLifts],
    },
    {
      id: "ground-access",
      heading: "Weight, Ground and Access",
      blocks: [
        { type: "p", text: "In the table above, booms run from about 14,000 lb for a narrow 30-foot electric model to nearly 39,000 lb for an 85-foot telescopic, and that weight has to rest on whatever is under the tires." },
        { type: "p", text: "Manufacturers publish pressure figures to help. Genie lists the Z-45 XC at 80 psi tire contact pressure and 231 psf occupied floor pressure, and the S-85 XC at 198 psi tire contact pressure; JLG lists a maximum ground bearing pressure of 83 psi for the 600S. Compare those numbers with the slab, deck or soil you'll drive on, and get an engineer's answer before driving onto a suspended slab, a parking deck or fresh backfill." },
        { type: "p", text: "Check width and tailswing for access. The Z-30/20N is 3 ft 11 in wide with zero tailswing, so it fits openings the 7 ft 6 in Z-45 XC can't. Telescopic booms swing wider: JLG lists 4 ft of tailswing on the 600S and Genie 5 ft 9 in on the S-85 XC, so mark off the swing area from traffic and other trades." },
        { type: "p", text: "Slope matters too. Genie lists tilt sensor activation at 4.5 degrees for the Z-45 XC, and JLG a 5-degree tilt cutout for the 600S. North Texas clay, which USDA describes as very sticky and very plastic when wet, can turn a firm pad soft after rain, so plan mats or wait for the ground to dry before driving a loaded boom across it." },
      ],
      sources: [sources.genieZ45xc, sources.genieS85xc, sources.jlg600s, sources.genieZ3020n, shared.usdaHoustonBlack],
    },
    {
      id: "power-lines",
      heading: "Power Lines",
      blocks: [
        { type: "p", text: "Overhead lines are one of the most serious hazards for any lift. Texas Health and Safety Code chapter 752 covers lines carrying more than 600 volts, and unless the danger is guarded against as the chapter prescribes, it bars anyone from bringing any part of a tool, machine or equipment within 6 feet of such a line." },
        { type: "p", text: "Getting closer starts with notice. Whoever is responsible for the work must notify the line's operator at least 48 hours before it begins and can't start until both sides agree on temporary de-energizing and grounding, relocating or raising the line, or mechanical barriers. The person or business responsible for the work pays the operator's actual cost." },
      ],
      sources: [shared.texasHighVoltage],
    },
    {
      id: "safety",
      heading: "OSHA Rules and Safe Use",
      blocks: [
        {
          type: "list",
          items: [
            "Boom lifts are aerial lifts under OSHA 29 CFR 1926.453. Lift controls must be tested each day before use, and only authorized persons may operate the lift.",
            "Workers must stand firmly on the floor of the basket, and may not sit or climb on the edge or use planks, ladders or other devices to gain a working position.",
            "A lanyard must be attached to the boom or basket, and belting off to an adjacent pole, structure or equipment isn't allowed.",
            "Brakes must be set and outriggers, when used, positioned on pads or a solid surface; wheel chocks go in place before using a lift on an incline.",
            "Scissor lifts are treated differently. In a 2000 interpretation letter, OSHA said scissor lifts aren't aerial lifts but mobile scaffolds covered by its scaffold standards, and that properly maintained guardrails provide the fall protection, so tie-off isn't required by that standard.",
            "Everyone working from a scaffold, including a scissor lift, must be trained by a qualified person in its hazards, including electrical hazards, fall hazards and the platform's load capacity.",
          ],
        },
        { type: "p", text: "Weather sets limits as well. Check the operator's manual for the machine's rated wind speed and bring the platform down for storms; the National Weather Service in Fort Worth notes that thunderstorms and severe weather peak in spring. This summary doesn't replace the regulations, the manufacturer's manual or your site's safety plan." },
      ],
      sources: [shared.oshaAerialLifts, shared.oshaScissorLifts, sources.osha454, shared.nwsDfw],
    },
    {
      id: "dfw",
      heading: "Choosing a Lift for DFW Work",
      blocks: [
        { type: "p", text: "The building stock decides a lot. [Grand Prairie](/locations/texas/grand-prairie) says new warehouse, distribution and manufacturing buildings continue to go up in and around the Great Southwest Industrial District, work that calls for telescopic booms on tall walls and roof edges and scissor lifts inside." },
        { type: "p", text: "In older, built-out cities, renovation is the norm. [Richardson](/locations/texas/richardson) encourages reuse, reinvestment and activation of existing buildings in its Collins/Arapaho Innovation District, and [Garland's](/locations/texas/garland) strategic plan describes a largely built-out city reinvesting in aging commercial corridors. Both point to electric scissors and narrow booms inside occupied buildings, as do renovations of open retail and office buildings in [Arlington](/locations/texas/arlington). On [Carrollton's](/locations/texas/carrollton) transit-oriented sites, buildings sit close to the sidewalk, which favors articulating booms that can work up and over from a narrow strip." },
        { type: "p", text: "Local rules shape the schedule. Richardson limits lane closures to 9 a.m. to 3:30 p.m., and Carrollton's noise ordinance limits construction equipment within 1,000 feet of a residence to set hours. [Irving](/locations/texas/irving) borders DFW Airport and Grand Prairie has a municipal airport, and near runways federal rules can require FAA notice for tall equipment, including temporary cranes. Each city page has the details and sources." },
      ],
      sources: [shared.grandPrairieAbout, shared.richardsonEnhancementAreas, shared.garlandStrategicPlan, shared.carrolltonTransitCenter, shared.richardsonRow, shared.carrolltonNoise, shared.faaPart77],
    },
  ],
  faqs: [
    { question: "What's the difference between an articulating and a telescopic boom lift?", answer: "An articulating boom has an arm that bends at joints, so it can reach up and over obstacles and work in tight spaces. A telescopic boom extends in a straight line, giving more height and horizontal outreach from one spot. In this guide's examples, Genie's articulating Z-45 XC reaches 24 ft 9 in out, while its telescopic S-85 XC reaches 74 ft 6 in." },
    { question: "How high a boom lift do I need?", answer: "Measure to the actual work point and the horizontal distance from where the machine can sit, then check the manufacturer's range-of-motion chart. Genie's US spec sheets list working height as platform height plus 6 feet, so a lift with a 45 ft 6 in platform height reaches a 51 ft 6 in working height." },
    { question: "Do I need to tie off in a scissor lift?", answer: "Under a 2000 OSHA interpretation, scissor lifts are mobile scaffolds, not aerial lifts, and properly maintained guardrails provide the required fall protection, so that standard doesn't require tie-off. The manufacturer, your employer or the site may still require it. On a boom lift, OSHA requires a lanyard attached to the boom or basket." },
    { question: "Can I use a boom lift near power lines in Texas?", answer: "Not within 6 feet of a line over 600 volts unless the danger is guarded against under state law. That means notifying the line's operator at least 48 hours ahead and agreeing on de-energizing, relocating or raising the line, or barriers before the work starts, with the person responsible for the work paying the operator's cost." },
  ],
  relatedEquipment: [
    { slug: "boom-lift-rental", reason: "Articulating and telescopic booms for work at height with reach." },
    { slug: "scissor-lift-rental", reason: "Slab and rough-terrain scissors for work directly overhead." },
    { slug: "telehandler-rental", reason: "Lifting and placing materials, rather than people, at height." },
  ],
  relatedGuides: ["site-preparation-equipment"],
};

export const sitePrepGuide: Guide = {
  slug: "site-preparation-equipment",
  title: "Renting Equipment for Site Preparation",
  shortTitle: "Site Preparation Equipment",
  metaTitle: "Site Preparation Equipment: What to Rent and When",
  metaDescription:
    "What to rent to clear, grade, compact and trench a site, in order, with manufacturer specs for loaders and compactors and the permit steps that come first.",
  summary:
    "The machines used to clear, grade, compact and trench a site, the order they usually arrive in, and the permits and checks that come before the first scrape.",
  intro: [
    "Site preparation turns raw or cleared ground into a buildable pad. Erosion controls go in, vegetation and debris come out, soil is cut, filled and compacted to grade, and utility trenches are dug and backfilled. Each step has its own machines, and renting them in order keeps equipment from sitting idle while it waits on the step before.",
    "This guide walks through those steps, separates what each machine is best for using published manufacturer specifications, and points to local permit and compaction rules in Dallas–Fort Worth cities.",
  ],
  heroImage: {
    src: "/images/resources/site-preparation-equipment.webp",
    alt: "Compact track loader moving dirt beside a smooth-drum roller on a graded building pad",
  },
  datePublished: "2026-10-08",
  dateModified: "2026-11-13",
  keyTakeaways: [
    "Permits and erosion controls come before equipment. TCEQ's construction general permit covers sites disturbing an acre or more, and some cities, such as Grand Prairie, won't issue an earthwork permit until a stormwater plan is released.",
    "Match the loader to the volume: a compact track loader or skid steer for small pads and tight sites, a wheel loader for big stockpiles and truck loading, and an excavator for cuts, ponds and trenches.",
    "Match the compactor to the space and the soil: rammers for narrow trenches, vibratory plates for wider small areas, and single-drum rollers for pads and subgrade, with padfoot drums for cohesive clay.",
    "Call 811, check local right-of-way rules and plan the trench protective system before any trenching starts.",
  ],
  sections: [
    {
      id: "sequence",
      heading: "The Usual Order of Work",
      blocks: [
        {
          type: "list",
          items: [
            "Permits and plans: a stormwater pollution prevention plan where required, plus local grading, floodplain and right-of-way permits.",
            "Erosion controls: silt fence, construction entrances and inlet protection before soil is disturbed.",
            "Clearing: vegetation, debris, old paving and topsoil stripping.",
            "Earthwork: cutting, filling and rough grading to the plan.",
            "Underground utilities: trenching, laying pipe and conduit, and backfilling.",
            "Compaction and fine grading: building pads, paving subgrade and trench backfill brought to the specified density.",
          ],
        },
        { type: "p", text: "Real projects overlap these steps, and the plans and specs set the order. The point is to have each machine on site when its work is ready." },
        { type: "p", text: "Erosion controls come first for a reason. TCEQ's construction general permit covers sites that disturb one acre or more and discharge stormwater to surface waters, and it requires a stormwater pollution prevention plan before construction starts. [Frisco](/locations/texas/frisco) requires erosion control devices on all projects before construction begins, and [Grand Prairie](/locations/texas/grand-prairie) won't issue its Clearing, Grubbing and Earthwork Permit, which allows earth-disturbing work to begin, until a stormwater plan has been submitted and released." },
      ],
      sources: [shared.tceq, shared.friscoGeneralNotes, shared.grandPrairieEngineeringPermits],
    },
    {
      id: "best-for",
      heading: "What Each Machine Is Best For",
      blocks: [
        {
          type: "columns",
          columns: [
            {
              title: "Track loader or skid steer",
              items: [
                "Clearing brush, debris and topsoil on small and mid-size sites",
                "Spreading and leveling fill, base and topsoil",
                "Fine grading pads, walks and drives",
                "Loading spoil into trucks on small jobs",
                "Running attachments such as brush cutters, augers and trenchers",
              ],
            },
            {
              title: "Wheel loader",
              items: [
                "Moving large stockpiles across the site",
                "Loading a steady line of trucks",
                "Spreading base and select fill on large pads",
                "Carrying material across firm ground and haul roads",
              ],
            },
            {
              title: "Excavator",
              items: [
                "Mass excavation and deep cuts",
                "Detention ponds and swales",
                "Storm, water and sewer trenches",
                "Loading trucks from a cut or pile",
                "Removing stumps, old foundations and buried debris",
              ],
            },
            {
              title: "Compaction equipment",
              items: [
                "Rammers for narrow trenches and around pipes and footings",
                "Vibratory plates for base and small open areas",
                "Single-drum rollers for building pads and paving subgrade",
                "Padfoot drums for cohesive clay",
              ],
            },
          ],
        },
        { type: "p", text: "Clearing heavily wooded tracts can call for larger forestry or dozer equipment than this guide covers; ask providers what they carry for your site." },
      ],
    },
    {
      id: "earthmoving",
      heading: "Loaders: Track Loader or Wheel Loader",
      blocks: [
        { type: "p", text: "Both carry material in a bucket. A compact track loader spreads its weight on rubber tracks, which helps on soft ground, fits tight sites and runs a wide range of attachments. A wheel loader is a bigger machine on tires that carries far more per trip." },
        { type: "p", text: "These published specs for a few representative models are illustrative, not a ranking. Confirm the exact machine and bucket with your provider." },
        {
          type: "table",
          caption: "Loaders",
          columns: ["Model", "Type", "Operating weight", "Capacity", "Width", "Hinge pin height"],
          rows: [
            ["John Deere 317 P-Tier", "Compact track loader", "8,423 lb", "2,125 lb rated operating capacity", "65.1 in", "121 in"],
            ["Kubota SVL75-3", "Compact track loader", "9,190 lb (open cab)", "2,490 lb rated operating capacity at 35% of tipping load", "65.9 in (standard track)", "122.7 in"],
            ["John Deere 344 P", "Compact wheel loader", "19,533 lb", "2.0 to 2.6 cu yd bucket", "7 ft 9 in over tires", "12 ft 2 in"],
            ["John Deere 644 P", "Mid-size wheel loader", "39,537 to 40,135 lb", "4.00 to 4.25 cu yd bucket", "Not listed", "Not listed"],
          ],
          note: "Track loaders are rated by operating capacity and wheel loaders by bucket volume, so the capacity column isn't a direct comparison. Kubota's weight includes a 165 lb operator. Deere's current 644 P page lists weight and bucket size but not width or hinge pin height.",
        },
        { type: "p", text: "Pick by volume, distance and ground. On a house pad or small commercial lot, a [track loader or skid steer](/equipment/skid-steer-rental) can strip, spread and fine grade. When the job is moving big stockpiles or loading trucks all day, a [wheel loader](/equipment/wheel-loader-rental) earns its size: the 644 P's bucket is about 1.5 to 2 times the 344 P's. Wheel loaders also weigh far more, which matters on soft ground and for delivery." },
        { type: "p", text: "Loaders don't dig deep. Cuts, detention ponds and truck loading from a bank are [excavator](/equipment/excavator-rental) work; our [excavator sizing guide](/resources/what-size-excavator-do-i-need) covers classes, and the [skid steer vs mini excavator guide](/resources/skid-steer-vs-mini-excavator) compares the compact pair." },
      ],
      sources: [sources.deere317p, sources.kubotaSvl753, sources.deere344p, sources.deere644p],
    },
    {
      id: "compaction",
      heading: "Compaction: Rammer, Plate or Roller",
      blocks: [
        {
          type: "table",
          caption: "Compaction equipment",
          columns: ["Model", "Type", "Operating weight", "Force or power", "Working width", "Area per hour"],
          rows: [
            ["Wacker Neuson BS60-4As 11in", "Rammer", "72 kg (about 159 lb)", "18.0 kN impact (about 4,050 lbf)", "280 mm shoe (about 11 in)", "148 m² (about 1,600 sq ft)"],
            ["Wacker Neuson WP1550A", "Vibratory plate", "198.4 lb", "3,372 lbf centrifugal", "19.7 in", "9,365 sq ft"],
            ["BOMAG BW 211 D-5 SL", "Single-drum roller, smooth drum", "10,630 kg (about 23,400 lb)", "82 kW (about 110 hp) engine", "2,130 mm (about 84 in)", "Not listed"],
          ],
          note: "Illustrative published figures; conversions are rounded. Area figures are the manufacturer's rated output, not a field production estimate.",
        },
        { type: "p", text: "Rammers deliver hard, rapid blows through a small shoe; Wacker lists 656 blows a minute for the BS60-4As. The narrow shoe fits trenches and works around pipes, structures and footings. Plates vibrate a wider base and cover far more ground per hour, and Wacker says its single-direction plates are designed to maneuver around tight corners and into confined areas. Rollers take over on building pads, streets and parking subgrade." },
        { type: "p", text: "Drum type follows the soil. BOMAG describes its smooth-drum single-drum rollers as ideal for sand, gravel, crushed rock and weakly cohesive soils, and its padfoot models as designed for highly cohesive soils, with a padfoot segment kit available for the smooth drum. Much of North Texas sits on Blackland Prairie clay that USDA describes as very sticky and very plastic when wet, with very high shrink-swell potential, so check the geotechnical report for the specified fill, lift thickness and moisture before choosing a drum." },
        { type: "p", text: "Local specs set the target. [McKinney's](/locations/texas/mckinney) right-of-way manual requires backfill in lifts no deeper than 8 inches, compacted to at least 95% of Standard Proctor density, and [Grand Prairie](/locations/texas/grand-prairie) requires mechanical tamping of utility ditch lines in the right-of-way to the same 95% density. Thin lifts and density tests favor a compactor matched to the trench width. See [compactor rentals](/equipment/compactor-rental) for the range of sizes." },
      ],
      sources: [sources.wackerBs60, sources.wackerWp1550, sources.bomagBw211, shared.usdaHoustonBlack, shared.mckinneyRow, shared.grandPrairieFranchisePermit],
    },
    {
      id: "trenching",
      heading: "Trenching for Utilities",
      blocks: [
        { type: "p", text: "For long, narrow, shallow runs such as irrigation, conduit and small water lines, a [trencher](/equipment/trencher-rental) cuts a consistent trench with less spoil to handle. Deeper lines, larger pipe and trenches that need a trench box call for a [mini excavator](/equipment/mini-excavator-rental) or a full-size excavator." },
        { type: "p", text: "OSHA requires the estimated location of underground utilities to be determined before an excavation is opened, and a protective system such as sloping, shoring or a trench box for excavations 5 feet deep or more unless they're entirely in stable rock. Spoil has to stay at least 2 feet from the edge, and trenches 4 feet or deeper need a ladder, stairway or ramp within 25 feet of lateral travel." },
        { type: "p", text: "In Texas, notice to the one-call system is due at least 48 hours before excavating, not counting weekends and holidays. Some cities add their own steps for right-of-way work: [Mesquite](/locations/texas/mesquite) requires City utility locates to be requested at least 48 hours ahead and says GIS maps and plans of record don't count as a locate, and [Garland](/locations/texas/garland) notes that storm drains aren't located and must be verified from plans and by potholing." },
      ],
      sources: [sources.osha651, sources.osha652, shared.utilitiesCode251, shared.texas811, shared.mesquiteRow, shared.garlandRowChecklist],
    },
    {
      id: "weather",
      heading: "Weather and Ground Conditions",
      blocks: [
        { type: "p", text: "Earthwork runs on moisture. The National Weather Service in Fort Worth notes that spring and fall are the wettest seasons in Dallas–Fort Worth, and that July and August highs are consistently in the 90s and often reach 100 degrees. Wet, sticky clay slows machines and can push fill outside the moisture range your spec calls for." },
        { type: "p", text: "Build weather days into the schedule, shape stockpiles to shed water, and check silt fence and construction entrances after storms. Tracked machines spread their weight better on soft ground; ask the provider about tracks and mats when the site is wet." },
      ],
      sources: [shared.nwsDfw, shared.usdaHoustonBlack],
    },
    {
      id: "jobs",
      heading: "Starting Points by Site Type",
      blocks: [
        {
          type: "table",
          caption: "Starting points by site type",
          columns: ["Site", "Clearing and grading", "Compaction", "Trenching"],
          rows: [
            ["Residential lot or small addition", "Compact track loader or skid steer", "Rammer and plate", "Mini excavator or trencher"],
            ["Small commercial pad", "Track loader plus a mini or midi excavator", "Plate and a single-drum roller", "Mini or midi excavator"],
            ["Subdivision or large commercial site", "Excavators and wheel loaders, track loaders for fine grading", "Single-drum rollers, padfoot for clay", "Excavator with a trench box"],
            ["Industrial building pad and truck court", "Excavators and wheel loaders, track loaders for fine grading", "Smooth-drum and padfoot rollers", "Excavator; trencher for conduit runs"],
          ],
          note: "Starting points only. The geotechnical report, plans and specs decide the final equipment.",
        },
      ],
    },
    {
      id: "dfw",
      heading: "Site Preparation Across DFW",
      blocks: [
        { type: "p", text: "Where the open land is shapes the work. [Mesquite's](/locations/texas/mesquite) 2019 comprehensive plan places its largest contiguous undeveloped tracts south of Cartwright Road and along the I-20 corridor, and puts about 9 percent of the city in flood hazard areas. [Frisco's](/locations/texas/frisco) plan says roughly 13% of its land is still undeveloped, and [Grand Prairie](/locations/texas/grand-prairie) says land remains in and around the Great Southwest Industrial District and to the south, where hill country–like terrain around Joe Pool Lake is drawing residential development." },
        { type: "p", text: "Permits differ by city. Grand Prairie requires a Floodplain Development Permit for development within 200 feet of a special flood hazard area or floodplain, and [McKinney](/locations/texas/mckinney) requires erosion control measures to be inspected and approved before construction begins. Each city page has the details and sources." },
      ],
      sources: [shared.mesquitePlan, shared.friscoPlan, shared.grandPrairieAbout, shared.grandPrairieEngineeringPermits, shared.mckinneyRow],
    },
  ],
  faqs: [
    { question: "What equipment do I need to prepare a small building pad?", answer: "For a residential or small commercial pad, a compact track loader or skid steer handles clearing, spreading and fine grading, a mini excavator digs footings and utility trenches, and a rammer, plate or small roller compacts fill and backfill. Larger sites add excavators, wheel loaders and single-drum rollers. The geotechnical report and plans decide the final list." },
    { question: "Should I rent a rammer or a vibratory plate?", answer: "It depends on the space and the soil. A rammer's narrow shoe fits trenches and tight spots around pipes and footings, while a plate covers far more area: Wacker rates its WP1550A at 9,365 sq ft an hour against about 1,600 sq ft for its BS60-4As rammer. For cohesive clay over larger areas, a padfoot roller is designed for the job." },
    { question: "Do I need a permit before grading a site in Texas?", answer: "Often, yes. TCEQ's construction general permit covers sites disturbing one acre or more that discharge stormwater to surface waters, and cities have their own grading, floodplain and right-of-way permits. Grand Prairie, for example, requires a released stormwater plan before it issues the permit that allows earth-disturbing work. Check with your city before booking equipment." },
    { question: "Is a wheel loader or a compact track loader better for site work?", answer: "A compact track loader suits small and tight sites, soft ground and attachment work. A wheel loader suits big stockpiles and truck loading: in this guide's examples, Deere's 344 P carries a 2.0 to 2.6 cu yd bucket and its 644 P a 4.00 to 4.25 cu yd bucket. Many large sites use both." },
  ],
  relatedEquipment: [
    { slug: "skid-steer-rental", reason: "Clearing, spreading and fine grading on small and tight sites." },
    { slug: "wheel-loader-rental", reason: "Moving stockpiles and loading trucks on large sites." },
    { slug: "excavator-rental", reason: "Cuts, detention ponds, utilities and truck loading." },
    { slug: "compactor-rental", reason: "Rammers, plates and rollers for trenches, pads and subgrade." },
    { slug: "trencher-rental", reason: "Long, narrow utility and conduit runs." },
  ],
  relatedGuides: ["what-size-excavator-do-i-need", "skid-steer-vs-mini-excavator"],
};

export const rentalChecklistGuide: Guide = {
  slug: "equipment-rental-checklist",
  title: "Construction Equipment Rental Checklist",
  shortTitle: "Rental Checklist",
  metaTitle: "Construction Equipment Rental Checklist",
  metaDescription:
    "A practical checklist for renting construction equipment: site access, locating utilities, operator rules, delivery, fuel and return, with OSHA and Texas 811 sources.",
  summary:
    "What to confirm before the truck arrives, while the machine is on site, and when it goes back, so the rental matches the job.",
  intro: [
    "A construction equipment rental goes smoothly when the site, the machine and the paperwork line up before delivery. Missed gate measurements, unmarked utilities and unclear operator requirements cause more delays than the wrong attachment.",
    "This checklist walks through what to confirm before you book, on delivery day and at return. It cites OSHA rules and Texas locate law where they apply, and it links to related equipment and city pages. It does not include prices.",
  ],
  heroImage: {
    src: "/images/resources/equipment-rental-checklist.webp",
    alt: "Worker in hi-vis with a clipboard inspecting a delivered track loader on a trailer next to a scissor lift",
  },
  datePublished: "2026-10-15",
  dateModified: "2026-10-15",
  keyTakeaways: [
    "Measure access first: gate width, overhead clearance, surface bearing and where the delivery truck can turn around.",
    "Call 811 at least 48 hours before digging, excluding weekends and holidays, and complete any city locate or ROW steps your permit requires.",
    "Match the machine to the task and the operator rules: aerial lifts and powered industrial trucks have specific OSHA training and daily inspection requirements.",
    "Agree in writing on delivery window, fuel policy, damage expectations and who can operate before the truck leaves the yard.",
  ],
  sections: [
    {
      id: "before-you-book",
      heading: "Before You Book",
      blocks: [
        {
          type: "list",
          items: [
            "Job description: digging, lifting people, lifting materials, compacting, generating power or moving pallets.",
            "Work height, dig depth, reach and capacity you actually need, not the marketing maximum.",
            "Site access: gate width, overhead lines and trees, curb cuts, truck turning radius and whether the machine must be tracked or rubber-tired.",
            "Ground conditions: soft clay, finished slabs, slopes and whether outriggers or mats are required.",
            "Schedule: start date, expected duration, weekend or night work limits in your city, and who accepts delivery.",
            "Attachments: buckets, forks, augers, breakers, non-marking tires, or a trench box sized to the excavation.",
          ],
        },
        { type: "p", text: "For compact digging and material handling, compare machines with the [skid steer vs mini excavator](/resources/skid-steer-vs-mini-excavator) guide. For dig depth and machine class, use [what size excavator do I need](/resources/what-size-excavator-do-i-need). For work at height, see [how to choose a boom lift](/resources/how-to-choose-a-boom-lift)." },
        {
          type: "columns",
          columns: [
            { title: "Access questions", items: ["Can a flatbed or trailer reach the pad?", "Will the machine fit the gate and any tunnels or garage doors?", "Are there height limits under trees, canopies or lines?"] },
            { title: "Site questions", items: ["Is the work on private property, City ROW, or both?", "Do you need mats for lawns, sidewalks or finished floors?", "Where will spoil, fuel and the delivery truck stage?"] },
          ],
        },
      ],
    },
    {
      id: "utilities-permits",
      heading: "Utilities, Permits and Hours",
      blocks: [
        { type: "p", text: "Texas Utilities Code chapter 251 requires excavators to notify a one-call center no earlier than 14 days and no later than 48 hours before excavation, excluding weekends and legal holidays. Texas811 asks you to call 811 or submit online at least two business days before digging." },
        { type: "p", text: "City rules often add a second step. [Frisco](/locations/texas/frisco) and [Allen](/locations/texas/allen) both require separate City utility locates for municipal lines. [Denton](/locations/texas/denton) requires 48-hour notice to the inspector and affected neighbors before ROW work starts. [Flower Mound](/locations/texas/flower-mound) requires a permit for excavation in Town easements or right-of-way." },
        { type: "p", text: "Confirm construction hours before you plan early deliveries. Flower Mound limits construction to 7 a.m.–7 p.m. weekdays and 9 a.m.–5 p.m. weekends. Denton's hours start at 6 a.m. on summer weekdays and 7 a.m. the rest of the year. Right-of-way lane closures often have their own peak-hour bans." },
        {
          type: "list",
          items: [
            "Pull or confirm grading, floodplain and ROW permits before earthwork.",
            "For sites disturbing one acre or more that discharge to surface water, confirm TCEQ construction stormwater coverage and a SWP3.",
            "Photograph existing site conditions before the machine arrives.",
          ],
        },
      ],
      sources: [shared.utilitiesCode251, shared.texas811, shared.tceq, citySources.flowerMoundFaq, citySources.dentonNoise, citySources.allenRow],
    },
    {
      id: "operators-safety",
      heading: "Operators and Safety",
      blocks: [
        { type: "p", text: "OSHA treats different machines differently. Aerial lifts under 29 CFR 1926.453 require daily control tests, authorized operators and a lanyard attached to the boom or basket. Construction forklifts follow powered industrial truck training under 1926.602(d). Excavations five feet deep or more generally need a protective system unless in stable rock, with spoils kept at least two feet from the edge." },
        { type: "p", text: "Texas Health and Safety Code chapter 752 bars bringing tools or equipment within six feet of a high-voltage overhead line over 600 volts unless the line operator has been notified at least 48 hours ahead and protections such as de-energizing, relocating or barriers are arranged." },
        {
          type: "list",
          items: [
            "Name who is authorized to operate, and confirm training cards the provider requires.",
            "Plan a competent person for excavations and daily trench inspections.",
            "Keep the operator's manual and load chart with the machine.",
            "Stop work for storms; NWS Fort Worth notes severe weather peaks in spring across the Metroplex.",
          ],
        },
      ],
      sources: [shared.oshaAerialLifts, citySources.oshaMaterialHandling, shared.oshaTrenching, shared.texasHighVoltage, shared.nwsDfw],
    },
    {
      id: "delivery-return",
      heading: "Delivery, On-Site Use and Return",
      blocks: [
        {
          type: "table",
          caption: "Checklist by phase",
          columns: ["Phase", "Confirm"],
          rows: [
            ["Before delivery", "Access route, contact on site, placement spot, attachments, fuel starting level, rental period and after-hours contacts"],
            ["At delivery", "Walk-around photos, hour meter, existing damage, function of controls, presence of manuals and safety devices"],
            ["During rental", "Daily inspections, fuel and DEF, secure overnight storage, unauthorized-use rules, weather delays"],
            ["At pickup", "Cleanliness expectations, fuel level, hour meter, missing attachments, final photos, off-rent time"],
          ],
          note: "Providers differ on fuel and cleaning policies. Get the written terms for your rental.",
        },
        { type: "p", text: "If the job is mostly clearing, grading and compaction, the [site preparation equipment](/resources/site-preparation-equipment) guide covers machine order. For longer commercial builds that keep generators or forklifts on site for weeks, see [short-term vs long-term rentals](/resources/short-term-vs-long-term-rentals)." },
      ],
    },
    {
      id: "dfw",
      heading: "DFW Notes",
      blocks: [
        { type: "p", text: "North Texas clay, summer heat and city-by-city hours shape rentals as much as the machine list. [Mansfield](/locations/texas/mansfield), [Allen](/locations/texas/allen) and [Lewisville](/locations/texas/lewisville) still have active pad and corridor work, while built-out first-ring suburbs lean on renovations and compact equipment. Always read the city page for the site you are on." },
      ],
      sources: [shared.nwsDfw, shared.usdaHoustonBlack],
    },
  ],
  faqs: [
    { question: "How far ahead should I call 811 in Texas?", answer: "State law requires notice no earlier than 14 days and no later than 48 hours before excavating, excluding weekends and legal holidays. Texas811 recommends calling or submitting online at least two business days ahead. Some cities also require separate municipal locates." },
    { question: "What should I photograph at delivery?", answer: "Walk around the machine and photograph existing scratches, tire or track wear, glass, lights, attachments, hour meter and fuel level. Note anything missing from the agreed attachment list before you sign the delivery ticket." },
    { question: "Who can operate a rented boom lift or forklift?", answer: "Only authorized, trained people. OSHA requires aerial lift operators to be authorized and to test controls each day, and construction forklift training follows the powered industrial truck rules. Ask the provider what documentation they require." },
    { question: "What delays a delivery most often?", answer: "Gates that are too narrow, overhead lines, soft ground that will not support the truck, missing on-site contacts, and incomplete locate or permit steps. Measure access and finish locates before you lock a delivery window." },
  ],
  relatedEquipment: [
    { slug: "excavator-rental", reason: "Confirm dig depth, transport width and trench protection before delivery." },
    { slug: "telehandler-rental", reason: "Check load charts at the reach you need and overhead clearance on site." },
    { slug: "boom-lift-rental", reason: "Verify platform height, outrigger space and operator authorization." },
    { slug: "skid-steer-rental", reason: "Match width, tracks versus tires and attachments to the gate and ground." },
  ],
  relatedGuides: ["short-term-vs-long-term-rentals", "site-preparation-equipment", "how-to-choose-a-boom-lift"],
};

export const shortVsLongGuide: Guide = {
  slug: "short-term-vs-long-term-rentals",
  title: "Short-Term vs Long-Term Equipment Rentals",
  shortTitle: "Short-Term vs Long-Term",
  metaTitle: "Short-Term vs Long-Term Equipment Rentals",
  metaDescription:
    "How to plan daily, weekly and monthly construction equipment rentals around schedule, utilization, delivery and site rules, without rate tables.",
  summary:
    "How to choose a rental length around your schedule, how hard the machine will work each day, and what changes when a rental stretches from days into weeks.",
  intro: [
    "Rental length is a scheduling decision, not just a line on a quote. A machine that works six hours a day for three days is a different rental from one that sits as backup power for a month, even if both come from the same yard.",
    "This guide explains how to plan daily, weekly and monthly rentals around utilization, delivery, operators and site rules. It does not publish prices or rate ranges. Ask providers for current terms for your dates and locations.",
  ],
  heroImage: {
    src: "/images/resources/short-term-vs-long-term-rentals.webp",
    alt: "Telehandler, boom lift and mini excavator at a steel-frame commercial building site at golden hour",
  },
  datePublished: "2026-10-15",
  dateModified: "2026-10-15",
  keyTakeaways: [
    "Estimate working hours per day and calendar days on site before you ask for a quote, so the provider can propose a coherent term.",
    "Delivery, pickup and mobilization often dominate very short rentals; longer terms shift the focus to utilization, fuel, storage and who operates day to day.",
    "City construction hours, weather and permit windows can force idle days that still count on the rental calendar.",
    "Generators, forklifts and lifts often stay longer on commercial fit-outs; excavators and compactors more often track short site-prep bursts.",
  ],
  sections: [
    {
      id: "how-length-works",
      heading: "How Rental Length Usually Works",
      blocks: [
        { type: "p", text: "Providers commonly quote by the day, week and month, with definitions that vary by company. Some count a day as a calendar day, others as a working shift. Weekly and monthly terms may include a set number of hours, with overtime billed separately. Get the written definition for your quote." },
        {
          type: "columns",
          columns: [
            { title: "Short-term fits", items: ["A defined task with a clear end: a trench, a pour, a weekend facade job", "One operator and one attachment list", "Sites that will not store equipment overnight securely"] },
            { title: "Longer terms fit", items: ["Multi-week commercial or industrial builds", "Backup power or material handling that stays on site between tasks", "Projects where remobilizing would cost more time than leaving the machine"] },
          ],
        },
        { type: "p", text: "Use the [equipment rental checklist](/resources/equipment-rental-checklist) to lock access, locates and operator rules before you debate length." },
      ],
    },
    {
      id: "utilization",
      heading: "Utilization Beats Calendar Guesswork",
      blocks: [
        { type: "p", text: "Ask how many hours the machine will actually work each day it is on rent. A skid steer that runs all day on a pad is highly utilized. A generator that idles overnight for temporary power is a different pattern. Share both the calendar span and the expected hours with the provider." },
        {
          type: "table",
          caption: "Planning prompts by equipment type",
          columns: ["Equipment", "Short burst clues", "Longer stay clues"],
          rows: [
            ["Excavator / mini excavator", "One trench, one footing package, one demo day", "Phased utilities across a subdivision or industrial park"],
            ["Skid steer / track loader", "Backfill and final grade in a few days", "Ongoing site support across multiple trades"],
            ["Boom / scissor lift", "A weekend facade or ceiling package", "Multi-week tenant finish or warehouse racking"],
            ["Forklift", "A delivery day or short warehouse move", "Fit-out and stocking across weeks"],
            ["Generator", "A pour or short outage bridge", "Temp power until permanent service is live"],
          ],
          note: "Illustrative planning only. Your schedule and the provider's terms decide the term.",
        },
      ],
    },
    {
      id: "delivery-idle",
      heading: "Delivery, Idle Days and City Hours",
      blocks: [
        { type: "p", text: "Every rental pays a mobilization cost in time, if not as a separate fee: loading, transit, unloading and pickup. On a one-day rental those steps can consume a large share of the working window. On a four-week rental they matter less than keeping the machine fueled, secure and assigned to trained operators." },
        { type: "p", text: "Idle days still sit on the calendar. [Flower Mound](/locations/texas/flower-mound) limits construction to set daytime hours seven days a week. [Denton](/locations/texas/denton) shifts weekday starts between summer and the rest of the year. Rain, heat and permit holds can strand earthmoving gear even when the crew is ready. Build contingency into the term instead of assuming every rented day is a working day." },
        { type: "p", text: "NWS Fort Worth notes Metroplex summer highs consistently in the 90s and often 100 degrees, with spring and fall the wettest seasons. Open pads in [Mansfield](/locations/texas/mansfield), [Allen](/locations/texas/allen) and [Frisco](/locations/texas/frisco) lose grading days after storms." },
      ],
      sources: [shared.nwsDfw],
    },
    {
      id: "operators-care",
      heading: "Operators, Care and Change Orders",
      blocks: [
        {
          type: "list",
          items: [
            "Name every authorized operator before a long rental starts; turnover is a common source of misuse claims.",
            "Set a daily inspection routine for longer stays: fluids, leaks, safety devices, hour meter.",
            "Decide who buys fuel and DEF, and whether the machine must return full.",
            "If the scope grows, call the provider before the term expires instead of keeping the machine past the off-rent time.",
            "For lifts and forklifts, keep training documentation available for the whole rental, not only day one.",
          ],
        },
        { type: "p", text: "OSHA still applies for the full duration: aerial lift daily control tests, excavation protective systems, and powered industrial truck rules do not relax because the rental is monthly." },
      ],
      sources: [shared.oshaAerialLifts, citySources.oshaMaterialHandling, shared.oshaTrenching],
    },
    {
      id: "choosing",
      heading: "Choosing a Term Without a Rate Card",
      blocks: [
        { type: "p", text: "Because this site does not publish rental rates, treat length as a planning input you bring to providers:" },
        {
          type: "list",
          items: [
            "Write down first need date, last need date and expected hours per working day.",
            "Note blackout times from city hours, inspections and concrete schedules.",
            "Ask for day, week and month options on the same machine and attachment list.",
            "Compare remobilizing for a second short rental against leaving the machine through a gap in the schedule.",
            "Confirm off-rent notice rules so pickup timing is under your control.",
          ],
        },
        { type: "p", text: "Related reading: [site preparation equipment](/resources/site-preparation-equipment) for sequencing earthwork machines, and [how to choose a boom lift](/resources/how-to-choose-a-boom-lift) when aerial work spans multiple weeks of a commercial build." },
      ],
    },
  ],
  faqs: [
    { question: "Should I rent by the day or the week?", answer: "Estimate working hours and calendar days first, then ask the provider for both options on the same machine. Very short jobs can be dominated by delivery and pickup time, while multi-day tasks often fit a weekly term better. Get the written definition of a day and any hour caps." },
    { question: "What makes a long-term rental harder to manage?", answer: "Operator turnover, fuel and maintenance routines, overnight security, and city hours that create idle calendar days. Assign authorized operators and a daily inspection habit before the first week ends." },
    { question: "Do weather delays extend my rental automatically?", answer: "Not unless your agreement says so. Rain and heat commonly idle earthmoving equipment in North Texas, but the rental calendar usually keeps running. Ask about weather terms when you book." },
    { question: "Which machines are often kept longer on commercial jobs?", answer: "Generators for temporary power, forklifts for material handling, and boom or scissor lifts during extended finish-out. Excavators and compactors more often track shorter site-prep windows. Your schedule decides." },
  ],
  relatedEquipment: [
    { slug: "generator-rental", reason: "Often stays through temporary power needs on multi-week builds." },
    { slug: "forklift-rental", reason: "Common on longer commercial fit-outs and warehouse stocking." },
    { slug: "boom-lift-rental", reason: "May stay for multi-week facade or interior height work." },
    { slug: "excavator-rental", reason: "Often tracks shorter earthwork packages with clearer end dates." },
  ],
  relatedGuides: ["equipment-rental-checklist", "site-preparation-equipment", "how-to-choose-a-boom-lift"],
};

export const telehandlerVsForkliftGuide: Guide = {
  slug: "telehandler-vs-forklift",
  title: "Telehandler vs Forklift: Which Material Handler to Rent",
  shortTitle: "Telehandler vs Forklift",
  metaTitle: "Telehandler vs Forklift: Which to Rent",
  metaDescription:
    "Compare telehandlers and forklifts for construction: reach, ground conditions, attachments, load charts and OSHA operator training, without rate tables.",
  summary:
    "When a telehandler's reach and rough-terrain ability beat a forklift's simplicity on paved ground, and what OSHA expects of operators of either machine.",
  intro: [
    "Telehandlers and forklifts both lift and carry palletized loads, and both show up on the same commercial jobs. They solve different problems. A forklift lifts straight up on a mast and is happiest on firm, level, paved ground. A telehandler extends a boom up and out, so it can set a load over an obstacle or onto an upper floor, and it is built for unfinished ground.",
    "This guide compares the two by the questions that decide a rental: where the load has to go, what the ground is like, which attachments the job needs, and who will operate. It does not publish prices. Ask providers for current terms for your dates and location.",
  ],
  heroImage: {
    src: "/images/resources/telehandler-vs-forklift.webp",
    alt: "Telehandler and forklift side by side at a slab edge in a steel-framed building",
  },
  datePublished: "2026-10-22",
  dateModified: "2026-10-22",
  keyTakeaways: [
    "Choose a forklift when loads move on firm, level, paved surfaces and only need vertical lift: docks, slabs, warehouses and paved staging yards.",
    "Choose a telehandler when loads have to go up and out, over a wall, onto a roof or an upper floor, or across rough and unfinished ground.",
    "Read the load chart, not the headline capacity. A telehandler's capacity falls as the boom extends; a forklift's rating depends on the load center.",
    "OSHA requires trained, evaluated and certified operators for powered industrial trucks in construction, with an evaluation at least every three years.",
  ],
  sections: [
    {
      id: "how-they-differ",
      heading: "How the Two Machines Differ",
      blocks: [
        { type: "p", text: "A forklift carries the load on forks attached to a vertical mast at the front of the machine, with a counterweight at the back. It lifts straight up and drives with the load low. Most of its stability comes from the counterweight and the machine's three-point stability triangle." },
        { type: "p", text: "A telehandler, or telescopic handler, mounts the forks or another attachment on the end of a telescoping boom. The boom can lift and reach forward, which lets the operator place a load beyond the front wheels: over a fence, onto a second-story deck, or across a trench. Larger units use stabilizers or frame leveling to stay stable at full reach." },
        {
          type: "columns",
          columns: [
            { title: "Forklift is best for", items: ["Unloading trucks on paved lots and docks", "Moving pallets on finished slabs and in warehouses", "Tight indoor aisles where a boom would not fit", "Repeated short cycles at low lift heights"] },
            { title: "Telehandler is best for", items: ["Placing loads on roofs, upper floors and scaffold landings", "Reaching over walls, trenches or landscaping", "Rough, sloped or unpaved construction ground", "Jobs that need buckets, jibs or other boom attachments"] },
          ],
        },
      ],
      sources: [sources.osha1910178],
    },
    {
      id: "where-the-load-goes",
      heading: "Start With Where the Load Has to Go",
      blocks: [
        { type: "p", text: "Sketch the delivery point before you call a provider. If the load only needs to come off a truck and move across a slab, a forklift usually does the job with less machine. If it has to land on a roof, a balcony, or the far side of a wall or excavation, you need forward reach, which a forklift's mast cannot provide." },
        { type: "list", items: [
          "Height: the highest point a load must reach, plus clearance over parapets or guardrails.",
          "Forward reach: horizontal distance from where the machine can safely stand to where the load lands.",
          "Load: weight and dimensions of the heaviest pick, including pallets and packaging.",
          "Path: the route from the delivery truck to the set point, including gates, grades and overhead lines.",
        ] },
        { type: "p", text: "Multi-story mixed-use projects around the TEXRail station districts in [North Richland Hills](/locations/texas/north-richland-hills) and in the form-based districts of [Rowlett](/locations/texas/rowlett) are typical telehandler jobs: materials have to go up, often over finished streetscape. Paved commercial and distribution sites in [DeSoto](/locations/texas/desoto) and [Euless](/locations/texas/euless) are more often forklift territory once slabs and lots are in." },
      ],
    },
    {
      id: "load-charts",
      heading: "Load Charts and Load Centers",
      blocks: [
        { type: "p", text: "Every forklift must have its rated capacity clearly posted where the operator can see it, and that rating must not be exceeded. If the manufacturer offers removable counterweights, the alternate ratings must be shown too. Modifications that affect capacity need the manufacturer's written approval." },
        { type: "p", text: "Forklift ratings are tied to a load center, the distance from the face of the forks to the load's center of gravity. OSHA's stability appendix explains that trucks rated at 30,000 pounds or less are normally rated at a 24-inch load center. A longer or off-center load moves its center of gravity forward and lowers the weight the truck can safely carry." },
        { type: "p", text: "Telehandler capacity depends on boom angle and extension as well as load center, so the number in a brochure is only the starting point. Ask the provider for the load chart for the exact model and attachment, and check the pick at the reach you actually need." },
        {
          type: "table",
          caption: "Questions to ask before you book",
          columns: ["Question", "Why it matters"],
          rows: [
            ["What is the heaviest load, and how long is it?", "Long loads push the center of gravity out and cut rated capacity."],
            ["How far forward and how high must it go?", "Telehandler capacity drops as the boom extends; a forklift cannot reach forward at all."],
            ["Which attachment will be on the machine?", "Attachments change the rating; non-factory attachments must be marked with the combined weight."],
            ["What surface will the machine work on?", "Soft, sloped or rutted ground calls for a rough-terrain machine and ground prep."],
          ],
          note: "Illustrative planning only. The manufacturer's load chart for the exact machine and attachment governs.",
        },
      ],
      sources: [sources.osha602c, sources.osha1910178],
    },
    {
      id: "ground-conditions",
      heading: "Ground, Slopes and Weather",
      blocks: [
        { type: "p", text: "Ground conditions decide many of these rentals. Industrial forklifts are built for firm, level floors. Rough-terrain forklifts and telehandlers have larger tires and more clearance for construction sites, but every machine needs a surface that can carry it with the load raised." },
        { type: "p", text: "OSHA's truck rules require loaded trucks to travel with the load upgrade on grades over 10 percent, with the load tilted back and raised only enough to clear the surface. No one may stand or pass under an elevated load. Operators should slow down for wet and slippery surfaces." },
        { type: "p", text: "North Texas clay complicates this. USDA describes Houston Black, the Blackland Prairie's signature soil, as very high in shrink-swell, and NWS Fort Worth notes spring and fall are the region's wettest seasons. After rain, an unpaved staging area that carried a telehandler last week may not carry it today. Plan gravel, mats or a paved setup point." },
      ],
      sources: [sources.osha1910178, shared.usdaHoustonBlack, shared.nwsDfw],
    },
    {
      id: "attachments",
      heading: "Attachments and Lifting People",
      blocks: [
        { type: "p", text: "Forks handle most work for both machines. Telehandlers commonly take a wider range of boom attachments, such as buckets, truss booms or jibs, which is part of why they show up on framing and roofing jobs. Ask which attachments are approved for the model, and whether the provider supplies the matching load charts." },
        { type: "p", text: "OSHA requires trucks with front-end attachments other than factory installed ones to be marked with the attachment and the approximate weight of the combination at maximum elevation. When a truck is used to lift personnel, OSHA requires a safety platform firmly secured to the carriage or forks, a way for the people on the platform to shut off power, and protection from falling objects where conditions call for it." },
        { type: "p", text: "For regular work at height, an aerial lift is usually the better rental. See [how to choose a boom lift](/resources/how-to-choose-a-boom-lift)." },
      ],
      sources: [sources.osha1910178, sources.osha602c],
    },
    {
      id: "operators",
      heading: "Operator Training and Certification",
      blocks: [
        { type: "p", text: "OSHA's construction rule for powered industrial truck operator training (29 CFR 1926.602(d)) is identical to the general industry rule at 1910.178(l). Before anyone operates a truck outside of training, the employer must make sure they have completed training and an evaluation." },
        { type: "list", items: [
          "Training combines formal instruction, practical exercises and an evaluation of the operator's performance in the workplace.",
          "Topics include the specific truck type, its capacity and stability, and workplace conditions such as surfaces, ramps, pedestrian traffic and ventilation.",
          "Refresher training is required after unsafe operation, an accident or near miss, a poor evaluation, a change of truck type, or a change in workplace conditions.",
          "Each operator's performance must be evaluated at least once every three years.",
          "The employer must certify each operator's training and evaluation with names and dates.",
        ] },
        { type: "p", text: "Ask the provider for the operator's manual and any machine-specific familiarization before the first lift, especially when moving operators from a forklift to a telehandler. A change of truck type is one of the triggers for refresher training." },
      ],
      sources: [citySources.oshaMaterialHandling, sources.osha1910178],
    },
    {
      id: "site-rules",
      heading: "Site Rules That Affect Material Handling",
      blocks: [
        { type: "p", text: "Local rules decide when deliveries and lifts can happen. [Wylie](/locations/texas/wylie) prohibits deliveries outside its 7 a.m. to 9 p.m. Monday-through-Saturday construction hours. [DeSoto](/locations/texas/desoto) bars heavy equipment on Sundays without written consent. [North Richland Hills](/locations/texas/north-richland-hills) shifts its outdoor construction hours between standard and daylight saving time." },
        { type: "p", text: "Near airports, tall booms can raise FAA notice questions. [Euless](/locations/texas/euless) sits on the southwest side of DFW Airport, where federal rules can require FAA notice for tall equipment, including temporary cranes, near runways. Overhead power lines matter on every site; Texas law restricts work near high-voltage lines." },
        { type: "p", text: "Use the [equipment rental checklist](/resources/equipment-rental-checklist) to confirm access, delivery windows and operators before the machine arrives." },
      ],
      sources: [shared.faaPart77, shared.texasHighVoltage],
    },
  ],
  faqs: [
    { question: "Is a telehandler a forklift?", answer: "Both lift palletized loads on forks, but a telehandler uses a telescoping boom that reaches up and forward, while a forklift lifts straight up on a mast. Telehandlers suit rough ground and placing loads on roofs or upper floors; forklifts suit firm, level, paved surfaces." },
    { question: "Do I need training to operate a rented telehandler or forklift?", answer: "Yes. OSHA requires powered industrial truck operators in construction to be trained, evaluated and certified by the employer, with a performance evaluation at least every three years and refresher training when the truck type changes." },
    { question: "Why is the capacity lower than the brochure number?", answer: "Rated capacity depends on the load center and, for a telehandler, on boom angle and extension. Long or off-center loads and extended reach reduce the safe load. Check the load chart for the exact machine and attachment." },
    { question: "Can I use a forklift or telehandler to lift workers?", answer: "Only with a safety platform firmly secured to the carriage or forks, a way for the people on the platform to shut off power, and falling-object protection where needed. For regular work at height, an aerial lift is usually the better choice." },
  ],
  relatedEquipment: [
    { slug: "telehandler-rental", reason: "Reach up and out over obstacles and onto upper floors on rough ground." },
    { slug: "forklift-rental", reason: "Vertical lifting and pallet moves on firm, level, paved surfaces." },
    { slug: "boom-lift-rental", reason: "Better choice than a material handler when crews work at height." },
    { slug: "scissor-lift-rental", reason: "Interior work at height on finished slabs." },
  ],
  relatedGuides: ["how-to-choose-a-boom-lift", "equipment-rental-checklist", "short-term-vs-long-term-rentals"],
};

export const utilityLocatesGuide: Guide = {
  slug: "utility-locates-before-digging",
  title: "Utility Locates Before Digging: Texas811, City Lines and Permits",
  shortTitle: "Utility Locates Before Digging",
  metaTitle: "Utility Locates Before Digging in Texas",
  metaDescription:
    "How to line up Texas811 notice, city water and sewer locates and right-of-way permits before you dig with rented excavators, trenchers or mini excavators.",
  summary:
    "What Texas law requires before excavation, why many DFW cities locate their own water and sewer lines separately, and how to fit both into a rental schedule.",
  intro: [
    "Renting an excavator, mini excavator or trencher starts a clock. If the locate marks aren't on the ground when the machine arrives, it sits idle, or worse, someone digs anyway. Texas law sets the minimum notice, but many North Texas cities add their own locate step for City-owned water, sewer and signal lines.",
    "This guide walks through the statewide rule, the city layer, and how to schedule both around a rental. It does not give legal advice; confirm requirements with Texas811 and the city for your site.",
  ],
  heroImage: {
    src: "/images/resources/utility-locates-before-digging.webp",
    alt: "Mini excavator on a lawn with colored utility locate paint lines and flags, houses behind",
  },
  datePublished: "2026-10-22",
  dateModified: "2026-10-22",
  keyTakeaways: [
    "Texas Utilities Code sec. 251.151 requires notice through the one-call system no earlier than 14 days and no later than 48 hours before excavating, excluding weekends and legal holidays.",
    "Many cities locate their own water and sewer lines separately; some state plainly that 811 does not mark them.",
    "Work in the public right-of-way usually needs a city permit too, and some cities tie their locate request to that permit.",
    "Schedule the excavator's delivery after the marks are confirmed, and keep OSHA trench rules in the plan once digging starts.",
  ],
  sections: [
    {
      id: "state-rule",
      heading: "The Texas Rule: Notice Before You Excavate",
      blocks: [
        { type: "p", text: "Texas Utilities Code chapter 251 requires an excavator to notify the one-call notification system before excavating. Under section 251.151, notice must be given no earlier than the 14th day and no later than 48 hours before the excavation starts, not counting Saturdays, Sundays and legal holidays." },
        { type: "p", text: "Texas811 is the one-call center most contractors use. It accepts requests by calling 811 or online, and it asks for at least two business days before digging. The ticket goes to member utility operators, who mark their lines." },
        { type: "list", items: [
          "Count only business days: a Friday afternoon request does not clear a Monday morning dig.",
          "Describe the dig area precisely so operators mark the right place.",
          "Keep the ticket number on site; some city permits ask for it.",
          "Wait for every notified operator to respond before digging.",
        ] },
      ],
      sources: [shared.utilitiesCode251, shared.texas811],
    },
    {
      id: "city-lines",
      heading: "City-Owned Lines Often Need a Separate Request",
      blocks: [
        { type: "p", text: "The statewide system does not always reach City-owned infrastructure. Several DFW cities spell out a separate step:" },
        {
          type: "table",
          caption: "How some DFW cities handle their own locates",
          columns: ["City", "What the City says"],
          rows: [
            ["[North Richland Hills](/locations/texas/north-richland-hills)", "811 does not mark City-owned water or sewer lines; an approved ROW permit serves as the request for City locates, and excavation begins only after 811 clears the site and the permit is issued."],
            ["[DeSoto](/locations/texas/desoto)", "The ROW application requires 48 hours' notice for City water, sewer and sign or signal locates, all complete before the project starts, and the permit does not replace contacting the one-call system."],
            ["[Arlington](/locations/texas/arlington)", "Separate City locates are requested at least two working days ahead; private services and storm pipes are not marked."],
            ["[Frisco](/locations/texas/frisco)", "City lines are not part of 811; City locates are needed for digging deeper than 18 inches, require an active ROW, TxDOT or irrigation permit, and are not done on private property."],
          ],
          note: "Summaries of each City's published material as checked for this guide. Confirm current procedures with the City before digging.",
        },
        { type: "p", text: "Private lines are another gap. Arlington's manual notes that private services are not marked by the City. Service lines on private property, irrigation, site lighting and private storm drains may need a private locator." },
      ],
      sources: [citySources.nrhPermits, citySources.desotoRowApplication, shared.arlingtonRow, shared.friscoLineLocates],
    },
    {
      id: "row-permits",
      heading: "Right-of-Way Permits Come First",
      blocks: [
        { type: "p", text: "Digging in a street, alley, sidewalk or utility easement usually needs a city right-of-way permit in addition to locates. The details vary by city:" },
        { type: "list", items: [
          "North Richland Hills requires a ROW permit for any construction, maintenance or excavation in the right-of-way, asks for two to three business days of review, and requires the permit to be displayed on site.",
          "DeSoto requires plans and a traffic control plan sealed by a Texas professional engineer, mechanical compaction of all ROW excavations with test reports, and temporary security fencing around open excavations overnight.",
          "Rowlett will not issue ROW permits to contractors that are not registered with the City.",
          "Wylie takes right-of-way construction permits and contractor registration online through its CitizenServe portal.",
        ] },
        { type: "p", text: "See the city pages for [Rowlett](/locations/texas/rowlett) and [Wylie](/locations/texas/wylie) for links to each City's process." },
      ],
      sources: [citySources.nrhPermits, citySources.desotoRowApplication, citySources.rowlettDevEngineering, citySources.wylieRow],
    },
    {
      id: "schedule",
      heading: "Fitting Locates Into a Rental Schedule",
      blocks: [
        { type: "p", text: "The most common scheduling mistake is booking the machine for the day the ticket is filed. Work backward from the first dig:" },
        {
          type: "table",
          caption: "Example sequence for a utility tie-in",
          columns: ["Step", "What to confirm"],
          rows: [
            ["Permit", "ROW or grading permit applied for and issued, with any traffic control plan approved."],
            ["Texas811 ticket", "Filed at least two business days ahead, within the 14-day window."],
            ["City locates", "Requested as the City directs, sometimes through the permit itself."],
            ["Marks verified", "Every operator responded; private lines located if needed."],
            ["Machine delivery", "Excavator, trencher or mini excavator arrives after marks are verified."],
          ],
          note: "Illustrative sequence. Lead times vary by city, permit type and season.",
        },
        { type: "p", text: "City hours can push the window further. [Euless](/locations/texas/euless) treats building excavation outside 7 a.m. to 6 p.m. on weekdays as a noise nuisance, and [Wylie](/locations/texas/wylie) requires a permit and a City inspector for Saturday work on engineering permits. A ticket that clears on a Friday may not mean a Saturday dig." },
        { type: "p", text: "For choosing the right machine once the marks are in, see [what size excavator do I need](/resources/what-size-excavator-do-i-need) and [skid steer vs mini excavator](/resources/skid-steer-vs-mini-excavator)." },
      ],
      sources: [shared.utilitiesCode251, shared.texas811, citySources.eulessNoise, citySources.wylieEngineeringApplications],
    },
    {
      id: "digging",
      heading: "Once Digging Starts",
      blocks: [
        { type: "p", text: "Locates tell you where lines are, not how deep. Expose marked lines carefully near the marks, and stop to call the operator if you find an unmarked line or damage one." },
        { type: "p", text: "OSHA's trenching rules apply as soon as a trench gets deep enough. OSHA's fact sheet calls for protective systems in trenches 5 feet deep or more unless the excavation is in stable rock, a design by a registered professional engineer for trenches 20 feet deep or more, spoils and other loads kept at least 2 feet from the edge, and daily inspection by a competent person." },
        { type: "list", items: [
          "Keep the excavator's spoil pile back from the trench edge.",
          "Plan access and egress before the trench is open.",
          "Backfill and compact to the City's specification; DeSoto requires mechanical compaction and test reports for ROW excavations.",
          "Restore pavement, sod and sprinklers as the permit requires.",
        ] },
        { type: "p", text: "The [site preparation equipment](/resources/site-preparation-equipment) guide covers trenchers, compactors and loaders for the rest of the job." },
      ],
      sources: [shared.oshaTrenching, citySources.desotoRowApplication],
    },
  ],
  faqs: [
    { question: "How far ahead do I have to call 811 in Texas?", answer: "Texas Utilities Code section 251.151 requires notice no earlier than 14 days and no later than 48 hours before excavating, not counting weekends and legal holidays. Texas811 asks for at least two business days." },
    { question: "Does 811 mark city water and sewer lines?", answer: "Not always. North Richland Hills, for example, states that 811 does not mark City-owned water or sewer lines, and DeSoto requires a separate City locate request with 48 hours' notice. Check the city's process for your site." },
    { question: "Do I need a permit to dig in the right-of-way?", answer: "Usually. Cities such as North Richland Hills, DeSoto, Rowlett and Wylie require a right-of-way permit for work in streets, alleys and easements, in addition to locates." },
    { question: "When should the rental excavator arrive?", answer: "After the permit is issued and every locate is marked and verified. Booking the machine for the day the ticket is filed often means paying for idle days." },
  ],
  relatedEquipment: [
    { slug: "mini-excavator-rental", reason: "Common for service line and tie-in work around marked utilities." },
    { slug: "excavator-rental", reason: "Larger utility trenches and tie-ins once locates and permits are in place." },
    { slug: "trencher-rental", reason: "Long, narrow utility runs that need clear locate marks along the route." },
    { slug: "compactor-rental", reason: "Trench backfill to City specification after the line is installed." },
  ],
  relatedGuides: ["site-preparation-equipment", "what-size-excavator-do-i-need", "equipment-rental-checklist"],
};

export const generatorSizingGuide: Guide = {
  slug: "jobsite-generator-sizing",
  title: "Jobsite Generator Sizing: How to Choose the Right Rental Generator",
  shortTitle: "Jobsite Generator Sizing",
  metaTitle: "Jobsite Generator Sizing for Construction Rentals",
  metaDescription:
    "Size a rental generator for a jobsite: rated vs maximum output, prime vs standby ratings, runtime, receptacles and the OSHA rules for GFCI, grounding and carbon monoxide.",
  summary:
    "How to read generator ratings, add up the load, plan fuel and runtime, and set up temporary power that meets OSHA rules.",
  intro: [
    "Temporary power runs tools, lights, site trailers and charging before permanent service is live. Renting too small trips breakers and stalls work; renting far too large adds weight, fuel and trailer space for nothing.",
    "This guide explains the ratings printed on generator spec sheets, how to total a jobsite load, what to ask about fuel and receptacles, and the OSHA rules that apply to generator power on construction sites. Figures come from the manufacturer pages cited in each section.",
  ],
  heroImage: {
    src: "/images/resources/jobsite-generator-sizing.webp",
    alt: "Towable diesel generator on gravel with cables to a power distribution box beside a steel building frame and light tower",
  },
  datePublished: "2026-10-29",
  dateModified: "2026-10-29",
  keyTakeaways: [
    "Size to the rated output, not the maximum: Honda lists the EU7000iS at 7,000 W maximum and 5,500 W rated.",
    "On towable diesel units, compare prime ratings for jobsite use. Generac defines prime power as supplying a varying load in place of utility power for unlimited running time; standby is for outages.",
    "Total the nameplate watts or amps of everything that runs at once, and allow for motors that draw more when they start.",
    "Use GFCIs or an assured equipment grounding conductor program, keep generators outdoors with 3 to 4 feet of clearance, and never back-feed a building without a transfer switch.",
  ],
  sections: [
    {
      id: "ratings",
      heading: "Read the Ratings: Maximum, Rated, Prime and Standby",
      blocks: [
        { type: "p", text: "Portable generators usually list two outputs. Honda's EU7000iS, for example, is listed at 7,000 W maximum and 5,500 W rated at 120/240 V. Plan the steady load against the rated figure rather than the maximum." },
        { type: "p", text: "Towable diesel units use prime and standby ratings instead. Generac Mobile's MDG25IF4 is rated 20 kW / 25 kVA prime and 25 kW / 31 kVA standby; the MDG75DF4 is rated 60 kW / 75 kVA prime and 68 kW / 85 kVA standby. Generac defines standby as serving a varying emergency load for the duration of a utility outage, and prime as supplying a varying load in lieu of utility power for an unlimited amount of running time. A jobsite running all day on generator power is a prime application." },
        { type: "p", text: "kW is real power; kVA includes the effect of the load's power factor. Spec sheets list both because motor-heavy loads use more of a generator's capacity than their kW alone suggests." },
      ],
      sources: [sources.hondaEu7000, sources.generacMdg25, sources.generacMdg75],
    },
    {
      id: "total-the-load",
      heading: "Total the Load",
      blocks: [
        { type: "p", text: "List everything that will run at the same time: saws, drills, compressors, pumps, lighting, heaters or fans, site office equipment and battery chargers. Use the nameplate on each item. When the nameplate gives amps instead of watts, multiply amps by the circuit voltage (for example, a 120-volt tool at 10 amps draws about 1,200 watts)." },
        {
          type: "list",
          items: [
            "Add the running loads that overlap. Equipment that never runs together does not need to be added together.",
            "Allow for motor starting. Compressors, pumps and other motor loads draw more current for a moment when they start; check the equipment manufacturer's starting requirement and stagger starts where possible.",
            "Check voltage and phase. Small portables supply 120 V and 120/240 V single-phase; towable units such as the MDG25IF4 add a voltage selection switch and connection lugs.",
            "Leave headroom so the generator is not running at its limit. OSHA warns that overloading a generator can lead to overheating and fire.",
          ],
        },
      ],
      sources: [sources.oshaGeneratorFactSheet, sources.generacMdg25],
    },
    {
      id: "size-classes",
      heading: "Size Classes from Published Specs",
      blocks: [
        {
          type: "table",
          caption: "Illustrative generator classes from cited spec sheets",
          columns: ["Example", "Output", "Fuel and runtime", "Receptacles", "Typical fit"],
          rows: [
            ["Honda EU7000iS (portable inverter)", "5,500 W rated, 7,000 W max; 120/240 V", "5.1 gal; 6.4 h at rated load, 16 h at 1/4 load", "Two 20 A 120 V GFCI duplexes, 30 A 125 V and 30 A 125/250 V locking", "Hand tools, small crews, lighting, sensitive electronics"],
            ["Generac Mobile MDG25IF4 (towable diesel)", "20 kW / 25 kVA prime; 25 kW / 31 kVA standby", "56 gal usable; 35 h at 75% load", "Two 120 V 20 A GFCI duplexes, three 120/240 V 50 A twist-lock, lugs", "Site trailers, multiple trades, small pumps and compressors"],
            ["Generac Mobile MDG75DF4 (towable diesel)", "60 kW / 75 kVA prime; 68 kW / 85 kVA standby", "Up to 39 h at 75% load (standard tank)", "Two 120 V 20 A GFCI duplexes, three 120/240 V 50 A twist-lock, lugs", "Larger commercial sites, temporary distribution panels, bigger motor loads"],
          ],
          note: "Configurations vary by model year and options. Confirm the exact unit, voltage setup and tank with the provider.",
        },
        { type: "p", text: "Runtime figures assume a stated load. Honda lists 6.4 hours at rated load and 16 hours at a quarter load on one 5.1-gallon tank; Generac lists the MDG25IF4 at 35 hours on 56 usable gallons at 75% load. Plan refueling around the real load, not the best-case number." },
      ],
      sources: [sources.hondaEu7000, sources.generacMdg25, sources.generacMdg75],
    },
    {
      id: "osha",
      heading: "OSHA Rules for Generator Power on Construction Sites",
      blocks: [
        { type: "p", text: "On construction sites, all 120-volt, single-phase, 15- and 20-amp receptacles that aren't part of a building's permanent wiring and are in use by employees need GFCI protection, unless the employer runs an assured equipment grounding conductor program instead. Receptacles on a two-wire, single-phase portable or vehicle-mounted generator rated not more than 5 kW, with circuit conductors insulated from the frame, are exempt from the GFCI requirement." },
        { type: "p", text: "The frame of a portable generator need not be grounded, and may serve as the grounding electrode, when it supplies only equipment mounted on it or cord-and-plug equipment through its own receptacles, and the receptacle grounding terminals are bonded to the frame. Feeding a temporary distribution system is a different case; plan that with a qualified electrician." },
        {
          type: "list",
          items: [
            "Never connect a generator to a building's electrical system without a transfer switch installed by a qualified electrician. Back-feeding can energize lines far from the site.",
            "Use grounded, undamaged cords rated for the load.",
            "Keep generators dry, or under a canopy in rain.",
          ],
        },
      ],
      sources: [sources.osha404, sources.oshaGeneratorFactSheet],
    },
    {
      id: "placement",
      heading: "Placement, Carbon Monoxide, Fuel and Noise",
      blocks: [
        { type: "p", text: "OSHA warns that carbon monoxide from generator exhaust is colorless and odorless. Never run a generator indoors or in enclosed spaces such as garages, crawl spaces and basements; open doors and windows may not prevent buildup. Keep 3 to 4 feet of clear space on all sides and above the unit, and keep it away from doors, windows and vents of occupied spaces." },
        { type: "p", text: "Shut the generator down and let it cool before refueling, store fuel in approved containers away from the generator, and keep units as far as possible from work areas to limit noise and vibration exposure." },
        { type: "p", text: "Local rules can also shape where and when generators run. [Carrollton](/locations/texas/carrollton) treats engine-generators running from 10 p.m. to 7 a.m. as unlawful noise, with an affirmative defense during power outages. [Rockwall](/locations/texas/rockwall) includes fueling and servicing of construction equipment within its construction hours. On occupied commercial sites in [Arlington](/locations/texas/arlington) and building-upgrade work in [Richardson](/locations/texas/richardson), placement away from entries and air intakes matters as much as size." },
      ],
      sources: [sources.oshaGeneratorFactSheet, shared.carrolltonNoise, citySources.rockwallConstructionNotes],
    },
    {
      id: "before-you-book",
      heading: "What to Tell the Provider",
      blocks: [
        {
          type: "list",
          items: [
            "Your load list with nameplate watts or amps, which items run together, and any large motor starts.",
            "Voltage and phase needed, plus any receptacles, distribution panel or lug connections.",
            "Hours of operation per day and how you plan to refuel; ask about larger tanks or fuel service for long runs.",
            "Where the unit will sit, how it will be delivered (pickup tow or truck) and any noise limits near homes.",
          ],
        },
        { type: "p", text: "See also the [equipment rental checklist](/resources/equipment-rental-checklist) for delivery and site details, and [short-term vs long-term rentals](/resources/short-term-vs-long-term-rentals) when temporary power will stay for weeks." },
      ],
    },
  ],
  faqs: [
    { question: "Should I size a generator by its maximum or rated output?", answer: "By rated output. Honda, for example, lists the EU7000iS at 7,000 watts maximum and 5,500 watts rated." },
    { question: "What is the difference between prime and standby ratings?", answer: "Generac defines standby as serving a varying emergency load during a utility outage, and prime as supplying a varying load in place of utility power for unlimited running time. Use prime ratings for all-day jobsite power." },
    { question: "Do generator outlets need GFCI protection on a jobsite?", answer: "OSHA requires GFCI protection on 120-volt, single-phase, 15- and 20-amp temporary receptacles in use by employees, unless an assured equipment grounding conductor program is used. Small two-wire generators rated 5 kW or less with insulated conductors are exempt." },
    { question: "How far should a generator be from a building?", answer: "OSHA says to keep 3 to 4 feet of clear space on all sides and above a generator, never run it indoors or in enclosed spaces, and keep it away from doors, windows and vents where exhaust could enter." },
  ],
  relatedEquipment: [
    { slug: "generator-rental", reason: "Portable and towable units sized to the jobsite load, voltage and runtime." },
  ],
  relatedGuides: ["equipment-rental-checklist", "short-term-vs-long-term-rentals", "how-to-choose-a-boom-lift"],
};

export const trenchSafetyGuide: Guide = {
  slug: "trench-safety-basics",
  title: "Trench Safety Basics: Sloping, Shoring and Trench Boxes for Rented Excavators",
  shortTitle: "Trench Safety Basics",
  metaTitle: "Trench Safety Basics: Sloping, Shoring and Trench Boxes",
  metaDescription:
    "OSHA trench safety basics for equipment renters: when protective systems are required, soil types, sloping ratios, shoring and trench boxes, access, spoil and inspections.",
  summary:
    "When OSHA requires a protective system, how soil type drives sloping, how shields and shoring work, and the daily rules for spoil, access and inspection.",
  intro: [
    "Renting an excavator, mini excavator or trencher puts a trench on the schedule, and the trench brings OSHA's excavation rules with it. Cave-ins happen fast, and the rules set out when a trench needs sloping, shoring or a shield before anyone goes in.",
    "This guide summarizes 29 CFR 1926 Subpart P for planning purposes and points to the local plan requirements that many DFW cities add. It is not a substitute for a competent person on site or an engineer's design where one is required.",
  ],
  heroImage: {
    src: "/images/resources/trench-safety-basics.webp",
    alt: "Steel trench box with a ladder in a clay trench, spoil set back, an excavator and pipe stack behind orange fencing",
  },
  datePublished: "2026-10-29",
  dateModified: "2026-10-29",
  keyTakeaways: [
    "Trenches 5 feet deep or more need a protective system unless they are entirely in stable rock; shallower trenches need one too if a competent person sees signs of a possible cave-in.",
    "Trenches 20 feet deep or more need a protective system designed by a registered professional engineer or based on tabulated data.",
    "Soil type sets the maximum slope: 3/4:1 for Type A, 1:1 for Type B and 1-1/2:1 for Type C, horizontal to vertical, for excavations 20 feet deep or less.",
    "Keep spoil and equipment at least 2 feet from the edge, provide a way out within 25 feet in trenches 4 feet or deeper, and inspect daily and after rain.",
  ],
  sections: [
    {
      id: "when-required",
      heading: "When a Protective System Is Required",
      blocks: [
        { type: "p", text: "OSHA requires each employee in an excavation to be protected from cave-ins by an adequate protective system, except when the excavation is made entirely in stable rock, or is less than 5 feet deep and a competent person examines the ground and finds no indication of a potential cave-in." },
        { type: "p", text: "Depth changes who designs the system. OSHA's trenching fact sheet notes that trenches 20 feet deep or greater require a protective system designed by a registered professional engineer or based on tabulated data prepared or approved by one." },
        { type: "p", text: "Cities often go further on public work. [Frisco](/locations/texas/frisco) requires a trench safety plan before the pre-construction meeting for storm, water and wastewater work; [McKinney](/locations/texas/mckinney) requires a City-accepted plan on site for right-of-way excavations deeper than 5 feet; and [Grapevine](/locations/texas/grapevine) requires plans prepared by a licensed professional engineer for trenches deeper than 5 feet." },
      ],
      sources: [sources.osha652, shared.oshaTrenching, shared.friscoGeneralNotes, shared.mckinneyRow, citySources.grapevineGeneralNotes],
    },
    {
      id: "soil-types",
      heading: "Soil Types: Stable Rock, Type A, B and C",
      blocks: [
        { type: "p", text: "Sloping and benching, and most tabulated shoring data, depend on soil classification. A competent person classifies each deposit using at least one visual and one manual test, and reclassifies it if conditions change." },
        {
          type: "columns",
          columns: [
            { title: "Type A", items: ["Cohesive soil with unconfined compressive strength of 1.5 tons per square foot or more", "Not Type A if fissured, subject to vibration from heavy traffic or pile driving, or previously disturbed"] },
            { title: "Type B", items: ["Cohesive soil between 0.5 and 1.5 tsf", "Previously disturbed soils, and Type A-strength soil that is fissured or subject to vibration"] },
            { title: "Type C", items: ["Cohesive soil at 0.5 tsf or less, and granular soils such as gravel and sand", "Submerged soil or soil with water freely seeping"] },
          ],
        },
        { type: "p", text: "Rain changes the answer. OSHA's appendix says that if an excavation is later exposed to wetting, the classification must be changed accordingly. Blackland Prairie clays common across DFW are described by USDA as very high in shrink-swell, and NWS Fort Worth notes spring and fall are the wettest seasons, so a trench classified on a dry morning may need reclassifying after a storm. Old utility trenches and backfilled lots are previously disturbed soil, which can't be Type A." },
      ],
      sources: [sources.oshaAppendixA, shared.usdaHoustonBlack, shared.nwsDfw],
    },
    {
      id: "sloping",
      heading: "Sloping and Benching",
      blocks: [
        {
          type: "table",
          caption: "Maximum allowable slopes for excavations 20 feet deep or less (OSHA Appendix B)",
          columns: ["Soil", "Maximum slope (H:V)", "Notes"],
          rows: [
            ["Stable rock", "Vertical", "Must remain intact while exposed"],
            ["Type A", "3/4:1", "1/2:1 allowed for short-term excavations 12 ft deep or less, open 24 hours or less"],
            ["Type B", "1:1", "Vertically sided lower portions must be shielded or supported"],
            ["Type C", "1-1/2:1", "Vertically sided lower portions must be shielded or supported"],
          ],
          note: "Signs of distress require cutting the slope back at least 1/2H:1V flatter. Surcharge loads from spoil, equipment or traffic require a competent person to reduce the slope further.",
        },
        { type: "p", text: "Sloping takes room. A 10-foot-deep cut in Type C soil at 1-1/2:1 reaches back 15 feet on each side, which is often more than a residential lot or street right-of-way can give. That is when shoring or a trench box becomes the practical choice, and it affects what size excavator can reach and where spoil can go. See [what size excavator do I need](/resources/what-size-excavator-do-i-need) for reach and dig depth." },
      ],
      sources: [sources.oshaAppendixB],
    },
    {
      id: "shields-and-shoring",
      heading: "Trench Boxes and Shoring",
      blocks: [
        { type: "p", text: "Shield systems, often called trench boxes, protect workers inside them rather than holding the trench walls in place. OSHA requires shields to be installed in a way that restricts lateral or other hazardous movement, and no one may be inside a shield while it is installed, removed or moved vertically. Excavating up to 2 feet below the bottom of a shield is permitted only if the shield is designed for the full depth and there's no sign of soil loss from behind or below it." },
        { type: "p", text: "Support systems such as hydraulic or timber shoring hold the walls. They are installed and removed in ways that protect workers, removal starts at the bottom, and backfill follows closely. Design options include OSHA's appendices for timber and aluminum hydraulic shoring, manufacturer tabulated data, and engineer-designed systems." },
        { type: "p", text: "Renting a box or shoring means sizing it to trench depth, width and pipe length, and making sure the excavator can lift and set it. Get the manufacturer's tabulated data with the rental and keep it on site." },
      ],
      sources: [sources.osha652],
    },
    {
      id: "daily-rules",
      heading: "Daily Rules: Locates, Spoil, Access and Inspections",
      blocks: [
        {
          type: "list",
          items: [
            "Locate utilities before opening the excavation, and find their exact location by safe means as digging approaches them. See [utility locates before digging](/resources/utility-locates-before-digging).",
            "Keep spoil, materials and equipment at least 2 feet from the edge, or use retaining devices.",
            "Provide a stairway, ladder, ramp or other safe exit in trenches 4 feet or deeper, within 25 feet of lateral travel for every worker.",
            "Keep workers out from under loads handled by lifting or digging equipment, and away from vehicles being loaded.",
            "Test the atmosphere in excavations deeper than 4 feet where oxygen deficiency or hazardous atmospheres could exist, such as near landfills or fuel storage.",
            "Don't work in accumulated water unless precautions are taken; water removal is monitored by a competent person.",
            "Have a competent person inspect excavations and protective systems daily before work, as needed during the shift, and after every rainstorm or other hazard-increasing event.",
          ],
        },
        { type: "p", text: "Local permits add backfill and site rules. [Cedar Hill](/locations/texas/cedar-hill) requires a temporary security fence around every right-of-way excavation at the end of each day, and [Burleson](/locations/texas/burleson) doesn't permit street cuts in its right-of-way. Compaction equipment for backfill is covered in [site preparation equipment](/resources/site-preparation-equipment)." },
      ],
      sources: [sources.osha651, citySources.cedarHillPreCon, citySources.burlesonRowApplication],
    },
  ],
  faqs: [
    { question: "How deep can a trench be before it needs shoring or a trench box?", answer: "OSHA requires a protective system for trenches 5 feet deep or more unless they are entirely in stable rock. Shallower trenches also need protection if a competent person sees signs of a possible cave-in." },
    { question: "What slope does OSHA allow for a trench in clay?", answer: "It depends on classification. For excavations 20 feet deep or less, the maximum slopes are 3/4:1 for Type A, 1:1 for Type B and 1-1/2:1 for Type C, horizontal to vertical. Previously disturbed or wet soil cannot be Type A." },
    { question: "How far from the trench does spoil need to be?", answer: "At least 2 feet from the edge of the excavation, or held back by retaining devices, and the same applies to materials and equipment." },
    { question: "How often does a trench need to be inspected?", answer: "A competent person inspects excavations, adjacent areas and protective systems daily before work starts, as needed during the shift, and after every rainstorm or other hazard-increasing event." },
  ],
  relatedEquipment: [
    { slug: "excavator-rental", reason: "Digging deeper utility trenches and setting trench boxes within its lift capacity." },
    { slug: "mini-excavator-rental", reason: "Shallow service trenches and tie-ins in tight spaces." },
    { slug: "trencher-rental", reason: "Long, narrow, shallow runs where crews don't need to enter the trench." },
    { slug: "compactor-rental", reason: "Rammers and plates for backfill in lifts after the pipe is set." },
  ],
  relatedGuides: ["utility-locates-before-digging", "what-size-excavator-do-i-need", "site-preparation-equipment"],
};

export const scissorLiftGuide: Guide = {
  slug: "how-to-choose-a-scissor-lift",
  title: "How to Choose a Scissor Lift for Construction Rentals",
  shortTitle: "How to Choose a Scissor Lift",
  metaTitle: "How to Choose a Scissor Lift for Construction Rentals",
  metaDescription:
    "Choose a rental scissor lift by indoor vs outdoor height, capacity, width and floor loading, plus OSHA scaffold rules that differ from boom lifts.",
  summary:
    "Match platform height, capacity, width and floor loading to the work, and treat scissor lifts as scaffolds under OSHA—not as aerial lifts.",
  intro: [
    "Scissor lifts put a flat work platform straight up over the base. They fit interior fit-outs, warehouse racking and exterior work where you need deck space more than side reach.",
    "This guide covers how manufacturer specs describe indoor and outdoor heights, capacity and machine width, when a boom lift is the better rental, and the OSHA rules that apply because scissor lifts are regulated as scaffolds rather than aerial lifts. Figures come from the Genie spec sheets cited in each section.",
  ],
  heroImage: {
    src: "/images/resources/how-to-choose-a-scissor-lift.webp",
    alt: "Electric slab scissor lift raised beside steel racking inside a commercial warehouse under construction",
  },
  datePublished: "2026-11-06",
  dateModified: "2026-11-06",
  keyTakeaways: [
    "OSHA treats scissor lifts as scaffolds under Subpart L, not as aerial lifts under §1926.453; properly maintained guardrails are the fall protection, and employees are not required to tie off solely because the platform extends past the wheelbase.",
    "Indoor and outdoor platform heights differ on the same model. A Genie GS-1930 lists 19 ft 3 in indoor and 14 ft 8 in outdoor platform height.",
    "Capacity and occupancy change with height zone: the GS-1930 is rated 500 lb with 2 occupants indoors and 1 outdoors; the GS-3246 is rated 700 lb.",
    "Check stowed width, floor loading and gradeability before delivery. Slab scissors are built for firm, level floors; rough-terrain models belong on unfinished site grades.",
  ],
  sections: [
    {
      id: "scissor-vs-boom",
      heading: "Scissor Lift or Boom Lift?",
      blocks: [
        {
          type: "columns",
          columns: [
            { title: "Scissor lift fits", items: ["Work directly above the base on a flat platform", "Interior fit-outs, painting, MEP and racking", "Jobs that need deck space for tools and materials", "Sites where side reach past obstacles is not required"] },
            { title: "Boom lift fits", items: ["Work that reaches up and out over obstacles", "Facade, roof-edge and atrium work", "Sites that need articulating or telescopic reach", "Jobs where a compact scissor cannot get close enough"] },
          ],
        },
        { type: "p", text: "If the work is straight overhead on a finished slab, start with a scissor. If you need to reach over a wall, trench or parked equipment, see [how to choose a boom lift](/resources/how-to-choose-a-boom-lift)." },
      ],
      sources: [sources.genieGs1930, sources.genieGs3246, shared.oshaScissorLifts],
    },
    {
      id: "height-and-capacity",
      heading: "Platform Height, Capacity and Occupancy",
      blocks: [
        { type: "p", text: "Spec sheets list platform height and working height separately. Genie notes that U.S. working height adds 6 feet to platform height. Always size to the platform height you need to stand on, not the working-height marketing number." },
        {
          type: "table",
          caption: "Illustrative slab scissor classes from Genie 2026 ANSI specs",
          columns: ["Example", "Platform height (in / out)", "Lift capacity", "Width", "Typical fit"],
          rows: [
            ["Genie GS-1930", "19 ft 3 in / 14 ft 8 in", "500 lb; 2 in / 1 out", "About 30 in (2 ft 6 in)", "Tight interior corridors, storefronts, light MEP"],
            ["Genie GS-3246", "32 ft 1 in / 22 ft", "700 lb; 2 in / 1 out", "3 ft 10 in", "Higher interiors, warehouse work, more deck load"],
          ],
          note: "Outdoor ratings are lower on these models. Confirm indoor versus outdoor zoning, extension-deck capacity and options with the provider.",
        },
        { type: "p", text: "Extension decks carry less. Both examples list 250 lb on the slide-out deck when extended. Keep heavy materials on the main platform and stay inside the load chart for the height zone you are using." },
      ],
      sources: [sources.genieGs1930, sources.genieGs3246],
    },
    {
      id: "site-fit",
      heading: "Width, Floor Loading and Ground Conditions",
      blocks: [
        { type: "p", text: "Measure doorways, aisles and elevator cabs before you order. The GS-1930 stows about 30 inches wide; the GS-3246 is 3 ft 10 in wide. Stowed height with rails up is about 7 ft 1 in on the GS-1930 and 8 ft on the GS-3246, with lower heights when rails are folded." },
        { type: "p", text: "Floor loading matters on upper levels and podium slabs. Genie lists occupied floor pressure around 287 psf for the GS-1930 and 210 psf for the GS-3246 in the cited configurations. Share those figures with the structural engineer or GC when the slab has posted limits." },
        {
          type: "list",
          items: [
            "Slab scissors use solid non-marking tires and pothole guards for firm, level floors.",
            "Gradeability figures on these models (25% stowed) apply to driving, not to working on a slope; follow the operator manual for slope limits when elevated.",
            "Rough, muddy or unfinished grades usually need a rough-terrain scissor or a boom lift instead of a slab machine.",
            "In cities such as [Carrollton](/locations/texas/carrollton) and [Coppell](/locations/texas/coppell), interior commercial work is common; confirm delivery into the building and elevator or hoist plans.",
          ],
        },
      ],
      sources: [sources.genieGs1930, sources.genieGs3246],
    },
    {
      id: "osha-rules",
      heading: "OSHA Rules: Scaffolds, Not Aerial Lifts",
      blocks: [
        { type: "p", text: "OSHA's August 1, 2000 interpretation letter states that scissor lifts are not covered by the aerial lift requirements in §1926.453. They meet the definition of a scaffold, so employers must follow the applicable Subpart L scaffold rules, including the mobile scaffold provisions in §1926.452(w)." },
        { type: "p", text: "Employees are not required to tie off when working from a scissor lift that has properly maintained guardrails, including when the platform extends beyond the wheelbase. That differs from aerial-lift practice, where §1926.453 requires a harness and lanyard attached to the boom or basket." },
        { type: "p", text: "Training still applies. §1926.454 requires scaffold training by a qualified person covering electrical and fall hazards, falling-object hazards and load capacity. Keep the operator manual and the provider's familiarization on site." },
        { type: "p", text: "Near overhead lines, Texas Health and Safety Code chapter 752 still applies: stay at least 6 feet from lines over 600 volts unless the operator has arranged de-energizing, relocation or barriers. See also [utility locates before digging](/resources/utility-locates-before-digging) when the job mixes aerial work with excavation." },
      ],
      sources: [shared.oshaScissorLifts, sources.osha454, shared.texasHighVoltage, shared.oshaAerialLifts],
    },
    {
      id: "before-you-rent",
      heading: "Before You Rent",
      blocks: [
        {
          type: "list",
          items: [
            "Platform height needed indoors and outdoors, and whether the work stays in one zone.",
            "Total weight of people, tools and materials, including anything on the extension deck.",
            "Door, aisle and elevator clearances; stowed width and rail height.",
            "Floor or ground condition, slope and any posted floor-load limits.",
            "Power: electric slab machines for interiors; confirm charging access on multi-day rentals.",
            "Operator authorization and the provider's familiarization before the first lift.",
          ],
        },
        { type: "p", text: "For a broader rental walk-through, see the [equipment rental checklist](/resources/equipment-rental-checklist). For material handling at height instead of people, see [telehandler vs forklift](/resources/telehandler-vs-forklift)." },
      ],
      sources: [sources.genieGs1930, sources.genieGs3246],
    },
  ],
  faqs: [
    { question: "Do I have to wear a harness on a scissor lift?", answer: "OSHA's August 1, 2000 letter says employees are not required to tie off on a scissor lift that has properly maintained guardrails, including when the platform extends past the wheelbase. Employer or site rules may still require a harness." },
    { question: "Why is outdoor height lower than indoor height on the same scissor?", answer: "Manufacturer ratings set separate indoor and outdoor zones. A Genie GS-1930, for example, lists 19 ft 3 in maximum platform height indoors and 14 ft 8 in outdoors, with occupancy dropping from two people to one." },
    { question: "How wide is a typical slab scissor lift?", answer: "It varies by model. Genie's GS-1930 is about 30 inches wide; the GS-3246 is 3 ft 10 in. Measure doors and aisles before you order." },
    { question: "When should I rent a boom lift instead?", answer: "When the work reaches up and out over obstacles, or when a scissor cannot get the platform close enough. See the boom lift guide for articulating and telescopic options." },
  ],
  relatedEquipment: [
    { slug: "scissor-lift-rental", reason: "Slab and rough-terrain scissors for work directly overhead." },
    { slug: "boom-lift-rental", reason: "When the job needs reach out over obstacles, not only straight up." },
    { slug: "telehandler-rental", reason: "Moving materials at height rather than putting people on a platform." },
    { slug: "forklift-rental", reason: "Pallet moves on firm, level floors when a work platform is not needed." },
  ],
  relatedGuides: ["how-to-choose-a-boom-lift", "telehandler-vs-forklift", "equipment-rental-checklist"],
};

export const compactionGuide: Guide = {
  slug: "choosing-compaction-equipment",
  title: "Choosing Compaction Equipment: Rammers, Plates and Rollers",
  shortTitle: "Choosing Compaction Equipment",
  metaTitle: "Choosing Compaction Equipment for Construction Rentals",
  metaDescription:
    "Choose a rental rammer, vibratory plate or roller for trenches, pads and clay soils, with manufacturer specs and DFW Blackland Prairie context.",
  summary:
    "Match rammer, plate or roller to trench width, pad size and soil type—especially cohesive clay common across North Texas.",
  intro: [
    "Compaction equipment turns loose fill into a surface that can carry a slab, pavement or pipe. The wrong machine leaves soft spots; the right one matches the lift thickness, moisture and space on the plans.",
    "This guide compares rammers, vibratory plates and single-drum rollers using published manufacturer figures, and explains why drum type matters on Blackland Prairie clay. It complements [site preparation equipment](/resources/site-preparation-equipment), which covers the broader earthwork spread.",
  ],
  heroImage: {
    src: "/images/resources/choosing-compaction-equipment.webp",
    alt: "Padfoot single-drum roller and plate compactor on a clay building pad with silt fence in the background",
  },
  datePublished: "2026-11-06",
  dateModified: "2026-11-06",
  keyTakeaways: [
    "Use a rammer in narrow trenches, a vibratory plate on wider small areas and a single-drum roller on pads and subgrade.",
    "Smooth drums suit granular soils; padfoot drums are built for highly cohesive soils. BOMAG offers a padfoot segment kit for its BW 211 D-5 SL smooth drum.",
    "Wacker rates its BS60-4As rammer at about 1,600 sq ft per hour and its WP1550A plate at 9,365 sq ft per hour—coverage is not interchangeable with impact force alone.",
    "City specs often set lift thickness and density (for example 95% Standard Proctor). Confirm the geotechnical report before you choose a machine.",
  ],
  sections: [
    {
      id: "match-the-machine",
      heading: "Match the Machine to the Space",
      blocks: [
        {
          type: "columns",
          columns: [
            { title: "Rammer", items: ["Narrow trenches and bore pits", "Around pipes, structures and footings", "Cohesive soils in tight spots", "Slow coverage, high impact on a small shoe"] },
            { title: "Vibratory plate", items: ["Wider trenches and small pads", "Base and patch work in confined areas", "Granular and mixed soils on flat ground", "Much higher area coverage than a rammer"] },
            { title: "Single-drum roller", items: ["Building pads, streets and parking subgrade", "Smooth drum for granular soils", "Padfoot drum for highly cohesive clay", "Needs room to turn and stage"] },
          ],
        },
        { type: "p", text: "Cities often specify both density and lift thickness. [Rockwall](/locations/texas/rockwall) fill instructions call for compaction to 95% density with a sheepsfoot roller in 8- to 12-inch lifts; [Coppell](/locations/texas/coppell) may require density tests in trench lines at the applicant's expense. Bring the spec to the provider, not just the machine name." },
      ],
      sources: [sources.wackerBs60, sources.wackerWp1550, sources.bomagBw211, citySources.rockwallFill, citySources.coppellRowPermit],
    },
    {
      id: "spec-classes",
      heading: "Size Classes from Published Specs",
      blocks: [
        {
          type: "table",
          caption: "Illustrative compaction classes from cited manufacturer data",
          columns: ["Example", "Type", "Weight", "Force / power", "Width", "Area capacity"],
          rows: [
            ["Wacker Neuson BS60-4As 11in", "Rammer", "72 kg (about 159 lb)", "18.0 kN impact (about 4,050 lbf); 656 blows/min", "280 mm shoe (about 11 in)", "148 m²/h (about 1,600 sq ft/h)"],
            ["Wacker Neuson WP1550A", "Vibratory plate", "198.4 lb", "3,372 lbf centrifugal", "19.7 × 22.9 in plate", "9,365 sq ft/h"],
            ["BOMAG BW 211 D-5 SL", "Single-drum roller", "10,630 kg (about 23,400 lb)", "82 kW engine", "2,130 mm (about 84 in)", "Not listed as area/hour"],
          ],
          note: "Figures are from the cited manufacturer pages and datasheets. Options and model years vary; confirm the exact unit with the provider.",
        },
        { type: "p", text: "Rammers deliver hard, rapid blows through a small shoe. Plates vibrate a wider base and cover far more ground per hour; Wacker describes its single-direction plates as suited to tight corners and confined areas. Rollers take over when the pad or street is too large for walk-behind equipment." },
      ],
      sources: [sources.wackerBs60, sources.wackerWp1550, sources.bomagBw211],
    },
    {
      id: "clay-and-drum-type",
      heading: "Clay Soils and Drum Type",
      blocks: [
        { type: "p", text: "BOMAG describes smooth-drum single-drum rollers as ideal for sand, gravel, crushed rock and weakly cohesive soils, and padfoot models as designed for highly cohesive soils. A padfoot segment kit can convert the BW 211 D-5 SL smooth drum when the soil demands it." },
        { type: "p", text: "Much of North Texas sits on Blackland Prairie clay. USDA describes Houston Black as very sticky and very plastic when wet, with very high shrink-swell potential. NWS Fort Worth notes spring and fall as the wettest seasons, so a pad that compacted cleanly on a dry afternoon can fail density tests after rain." },
        { type: "p", text: "Moisture conditioning is part of the rental plan. If the geotechnical report sets a moisture window, you may need water trucks or drying time—not a bigger roller. For trench work deeper than a few feet, pair compaction with [trench safety basics](/resources/trench-safety-basics)." },
      ],
      sources: [sources.bomagBw211, shared.usdaHoustonBlack, shared.usdaOsd, shared.nwsDfw],
    },
    {
      id: "trenches-and-pads",
      heading: "Trenches, Pads and City Specs",
      blocks: [
        {
          type: "list",
          items: [
            "Trenches: rammer first when the trench is narrow; switch to a plate when the trench widens and the pipe is bedded.",
            "Keep spoil and the machine far enough from the edge to meet OSHA's 2-foot rule unless retaining devices are used.",
            "Pads and subgrade: rollers for production; plates for edges, returns and around structures the roller cannot reach.",
            "Ask whether the City requires density tests, and who pays for them, before backfill starts.",
            "Erosion controls and construction entrances often go in before the first lift—see local grading rules on city pages such as [The Colony](/locations/texas/the-colony) and [Bedford](/locations/texas/bedford).",
          ],
        },
      ],
      sources: [shared.oshaTrenching, sources.osha651, citySources.theColonyEdm, citySources.bedfordGeneralNotes],
    },
    {
      id: "before-you-rent",
      heading: "Before You Rent",
      blocks: [
        {
          type: "list",
          items: [
            "Soil type and whether the fill is cohesive clay, granular or mixed.",
            "Lift thickness and density required by the plans or City notes.",
            "Trench width, pad size and access for a walk-behind versus a roller.",
            "Whether density testing is required and who schedules it.",
            "Moisture conditioning: water available on site, or drying time after rain.",
          ],
        },
        { type: "p", text: "For the machines that move the dirt before you compact it, see [site preparation equipment](/resources/site-preparation-equipment) and [what size excavator do I need](/resources/what-size-excavator-do-i-need)." },
      ],
      sources: [sources.bomagBw211, sources.wackerBs60, sources.wackerWp1550],
    },
  ],
  faqs: [
    { question: "Should I rent a rammer or a vibratory plate?", answer: "A rammer fits narrow trenches and tight spots around pipes and footings. A plate covers far more area on wider trenches and small pads: Wacker rates its WP1550A at 9,365 sq ft an hour against about 1,600 sq ft for its BS60-4As rammer." },
    { question: "When do I need a padfoot roller instead of a smooth drum?", answer: "On highly cohesive soils. BOMAG designs padfoot drums for cohesive soils and offers a padfoot segment kit for its BW 211 D-5 SL smooth drum. Blackland Prairie clay across North Texas is a common reason to ask for padfoot." },
    { question: "What does 95% Standard Proctor mean for equipment choice?", answer: "It is a density target set in the plans or City notes, not a machine setting. Choose equipment that can compact the specified lift thickness at the required moisture, and confirm with density tests when the City requires them." },
    { question: "Can one roller handle both trench edges and a building pad?", answer: "Usually not efficiently. Rollers need room to turn on pads and streets; trench edges and returns still need a plate or rammer. Most jobs rent more than one compaction class." },
  ],
  relatedEquipment: [
    { slug: "compactor-rental", reason: "Rammers, plates and rollers matched to trenches, pads and subgrade." },
    { slug: "skid-steer-rental", reason: "Spreading fill and fine grading before compaction." },
    { slug: "excavator-rental", reason: "Digging the trenches and pads that later need compaction." },
    { slug: "trencher-rental", reason: "Long, narrow runs that backfill with a rammer or plate." },
  ],
  relatedGuides: ["site-preparation-equipment", "trench-safety-basics", "what-size-excavator-do-i-need"],
};

export const wheelLoaderVsSkidSteerGuide: Guide = {
  slug: "wheel-loader-vs-skid-steer",
  title: "Wheel Loader vs Skid Steer: Which Loader Should You Rent?",
  shortTitle: "Wheel Loader vs Skid Steer",
  metaTitle: "Wheel Loader vs Skid Steer Rental: How to Choose",
  metaDescription:
    "Compare wheel loaders and skid steers for rental: capacity ratings, steering, ground, hauling and OSHA rules, with John Deere spec examples.",
  summary:
    "When a compact skid steer is enough, and when stockpiles, truck loading and travel distance call for a wheel loader.",
  intro: [
    "Skid steers and wheel loaders both carry a bucket, and both load, carry and spread material. They're built for different amounts of material, different distances and different ground, and they're rated in different ways, which is where rental mix-ups start.",
    "This guide compares the two with published John Deere figures, explains why a skid steer's rated operating capacity and a wheel loader's bucket size aren't the same kind of number, and lists the OSHA rules that apply on site. For the wider earthwork spread, see [site preparation equipment](/resources/site-preparation-equipment).",
  ],
  heroImage: {
    src: "/images/resources/wheel-loader-vs-skid-steer.webp",
    alt: "Mid-size wheel loader scooping a clay stockpile beside a compact skid steer on a graded dirt jobsite",
  },
  datePublished: "2026-11-12",
  dateModified: "2026-11-12",
  keyTakeaways: [
    "Skid steers suit tight lots, attachment work and small volumes; wheel loaders suit stockpiles, truck loading and longer carries.",
    "Skid steers are rated by rated operating capacity (Deere's 318 P: 1,945 lb); wheel loaders are usually specified by bucket volume (Deere's 344 P: 2.0 to 2.6 cu yd).",
    "Deere's compact wheel loaders run from 12,258 lb (244 P) to 19,533 lb (344 P); its 644 P lists 39,537 to 40,135 lb, which changes delivery and site access.",
    "OSHA's earthmoving rules in 1926.602(a) cover loaders; specific rules for rubber-tired skid-steer equipment are reserved, so follow the manufacturer's manual and general equipment rules.",
  ],
  sections: [
    {
      id: "quick-comparison",
      heading: "The Short Comparison",
      blocks: [
        {
          type: "columns",
          columns: [
            { title: "Skid steer", items: ["Tight residential and infill lots", "Attachment work: forks, augers, brooms, grapples", "Small piles, backfill and cleanup", "Short carries inside the site"] },
            { title: "Wheel loader", items: ["Stockpiles and truck loading", "Larger buckets and longer carries", "Firm, open yards and graded pads", "Hours of repetitive loading"] },
          ],
        },
        { type: "p", text: "A [skid steer](/equipment/skid-steer-rental) earns its place where space is tight and the job changes during the day. A [wheel loader](/equipment/wheel-loader-rental) earns its place when the same material moves in volume, over distance, into trucks. Many sites use both: a wheel loader on the stockpile and a skid steer at the edges." },
      ],
      sources: [sources.deere318p, sources.deere344p],
    },
    {
      id: "size-classes",
      heading: "Size Classes from Published Specs",
      blocks: [
        {
          type: "table",
          caption: "Illustrative loader sizes from John Deere product pages (checked 2026-11-12)",
          columns: ["Example", "Type", "Operating weight", "Capacity as published", "Net power"],
          rows: [
            ["John Deere 318 P", "Skid steer", "6,542 lb", "1,945 lb rated operating capacity", "61 hp"],
            ["John Deere 334 P", "Skid steer", "10,264 lb", "4,000 lb rated operating capacity (with one standard counterweight set)", "114.7 hp net peak"],
            ["John Deere 244 P", "Compact wheel loader", "12,258 lb", "1.0 to 1.4 cu yd bucket", "71 hp"],
            ["John Deere 344 P", "Compact wheel loader", "19,533 lb", "2.0 to 2.6 cu yd bucket", "103 hp"],
            ["John Deere 644 P", "Mid-size wheel loader", "39,537 to 40,135 lb", "4.00 to 4.25 cu yd bucket", "227 hp"],
          ],
          note: "Figures are as listed on the cited Deere pages on the date checked. Configurations and model years vary; confirm the exact unit and bucket with the provider.",
        },
        { type: "p", text: "The heaviest skid steer in the table weighs less than the smallest wheel loader. Between Deere's 318 P and its 644 P, operating weight rises more than sixfold, and that weight is what carries a bigger bucket without tipping." },
      ],
      sources: [sources.deere318p, sources.deere334p, sources.deere244p, sources.deere344p, sources.deere644p],
    },
    {
      id: "capacity-ratings",
      heading: "Why Capacity Numbers Don't Compare Directly",
      blocks: [
        { type: "p", text: "Skid steer makers publish rated operating capacity, a weight the machine is rated to carry. Wheel loader pages usually lead with bucket volume in cubic yards. A cubic yard of wet clay and a cubic yard of mulch weigh very different amounts, so a bucket size alone doesn't tell you how much weight you're lifting." },
        {
          type: "list",
          items: [
            "Start from the material: what it is, how much of it there is and where it goes.",
            "For a skid steer, compare the load you'll carry with the published rated operating capacity, and remember that attachments change it.",
            "For a wheel loader, ask the provider which bucket comes with the machine and what material it's sized for.",
            "If trucks are being loaded, match bucket size and dump height to the trucks on the job.",
          ],
        },
        { type: "p", text: "Deere lists the 334 P's 4,000 lb rating with one standard counterweight set, a reminder that published capacity depends on configuration. Ask for the exact spec of the unit you'll get, not the model family." },
      ],
      sources: [sources.deere318p, sources.deere334p, sources.deere344p],
    },
    {
      id: "steering-and-ground",
      heading: "Steering, Ground and Turning Room",
      blocks: [
        { type: "p", text: "A skid steer turns by driving the wheels on each side at different speeds, which lets it spin in its own length but drags the tires sideways. On turf, finished concrete or soft ground, that scuffing can leave a mess. Ground protection mats, a tracked compact loader or a wheel loader may be better choices on surfaces you have to restore." },
        { type: "p", text: "Wheel loaders steer by articulating in the middle. Deere's Articulation Plus steering on its compact models combines 30 degrees of articulation with 10 degrees of rear-wheel steering for tighter turns, and Deere says it gives a higher full-turn tipping load without excessive articulation. A wheel loader still needs more room to turn and stage than a skid steer." },
        { type: "p", text: "North Texas clay changes the answer after rain. On wet sites, tracked machines often keep working when tires can't; the [site preparation guide](/resources/site-preparation-equipment) compares compact track loaders for that reason." },
      ],
      sources: [sources.deere244p, sources.deere344p, shared.usdaHoustonBlack],
    },
    {
      id: "local-rules",
      heading: "Local Rules That Change the Loader Choice",
      blocks: [
        { type: "p", text: "City rules on spoil and grading often decide how much loader you need. In right-of-way work, [Duncanville](/locations/texas/duncanville) prohibits storing dirt or debris on traveled lanes or paved surfaces and requires excavated material to be removed the same day, and [Farmers Branch](/locations/texas/farmers-branch) requires debris and unused excavated material to be removed daily. A skid steer and a truck often cover that." },
        { type: "p", text: "Larger earthwork brings permits first. [Waxahachie](/locations/texas/waxahachie) requires grading and erosion control plans, inspected erosion controls and a letter of authorization before grading an acre or more, and [Lancaster](/locations/texas/lancaster) asks for an engineer-sealed erosion control plan with its grading permit. Once grading is approved, a wheel loader keeps stockpiles and trucks moving." },
      ],
      sources: [citySources.duncanvilleRowInspections, citySources.farmersBranchRow, citySources.waxahachieGrading, citySources.lancasterGrading],
    },
    {
      id: "safety-and-transport",
      heading: "Safety Rules and Getting the Machine There",
      blocks: [
        {
          type: "list",
          items: [
            "OSHA 1926.602(a) covers loaders and similar earthmoving equipment. Specific rules for rubber-tired skid-steer equipment are reserved, so follow the manufacturer's manual and OSHA's general equipment rules.",
            "Seat belts are required on covered equipment that has rollover protection; operators should wear them.",
            "Bidirectional machines such as front-end loaders need a horn that can be heard over the site and is used as needed.",
            "Equipment with an obstructed view to the rear can't back up unless it has a working reverse alarm or someone signals that it's safe.",
            "Scissor points on front-end loaders that are a hazard to the operator during normal operation must be guarded.",
          ],
        },
        { type: "p", text: "Weight drives delivery. A machine in the 6,000 to 10,000 lb class and one around 40,000 lb need very different trailers, and Texas sets size and weight limits and permits for oversize or overweight loads. Ask the provider what the delivery truck needs for access, turning and unloading room." },
      ],
      sources: [sources.osha602a, sources.osha600, sources.txdmvSize],
    },
    {
      id: "before-you-rent",
      heading: "Before You Rent",
      blocks: [
        {
          type: "list",
          items: [
            "Material type, volume and where it goes: on site, into trucks or off site.",
            "Site access: gate width, overhead clearance, turning room and surfaces to protect.",
            "Ground conditions after rain, and whether tracks make more sense than tires.",
            "Attachments needed, such as forks, grapple or broom, and their effect on rated capacity.",
            "Bucket supplied with the machine, and dump height for the trucks you'll load.",
            "Delivery: trailer type, unloading space and any City or ROW limits on staging.",
          ],
        },
        { type: "p", text: "For digging rather than loading, compare [skid steers and mini excavators](/resources/skid-steer-vs-mini-excavator). For the finish work after the loader, see [choosing compaction equipment](/resources/choosing-compaction-equipment)." },
      ],
      sources: [sources.deere318p, sources.deere344p],
    },
  ],
  faqs: [
    { question: "Is a wheel loader or a skid steer better for loading trucks?", answer: "A wheel loader usually is, especially for repeated loading from a stockpile. Deere's 344 P compact wheel loader carries a 2.0 to 2.6 cu yd bucket, while skid steers are rated by carrying weight, such as 1,945 lb for Deere's 318 P. Match bucket size and dump height to the trucks on the job." },
    { question: "Can I compare a skid steer's capacity with a wheel loader's bucket size?", answer: "Not directly. Skid steers are rated by rated operating capacity, a weight, while wheel loaders are usually listed by bucket volume. How much a bucket weighs full depends on the material, so start from the material and ask for the exact unit's specs." },
    { question: "Will a skid steer damage a lawn or finished surface?", answer: "It can. A skid steer turns by dragging its tires sideways. On turf or finished surfaces, use ground protection or consider a tracked or articulated machine, and plan restoration." },
    { question: "What OSHA rules apply to loaders on a construction site?", answer: "OSHA 1926.602(a) covers loaders and similar earthmoving equipment: seat belts on machines with rollover protection, service brakes, a horn on bidirectional machines, a reverse alarm or signaler when the rear view is obstructed and guarded scissor points on front-end loaders. Specific skid-steer rules are reserved." },
  ],
  relatedEquipment: [
    { slug: "wheel-loader-rental", reason: "Stockpiles, truck loading and long carries on open sites." },
    { slug: "skid-steer-rental", reason: "Tight lots, attachments, backfill and cleanup." },
    { slug: "excavator-rental", reason: "Digging the material the loaders move and load." },
    { slug: "compactor-rental", reason: "Compacting fill after the loader spreads it." },
  ],
  relatedGuides: ["site-preparation-equipment", "skid-steer-vs-mini-excavator", "choosing-compaction-equipment"],
};

export const concreteEquipmentGuide: Guide = {
  slug: "choosing-concrete-equipment",
  title: "Choosing Concrete Equipment: Mixers, Power Trowels and Saws",
  shortTitle: "Choosing Concrete Equipment",
  metaTitle: "Choosing Concrete Equipment Rentals: Mixers, Trowels, Saws",
  metaDescription:
    "Choose rental concrete mixers, power trowels and saws with manufacturer specs, OSHA concrete equipment rules and silica Table 1 controls for cutting.",
  summary:
    "Match mixer, trowel and saw to the pour or cut, and plan OSHA silica controls before anyone cuts concrete.",
  intro: [
    "Concrete rentals fall into three jobs: mixing small batches, placing and finishing the slab, and cutting hardened concrete or pavement. Each has its own equipment and its own safety rules.",
    "This guide uses published manufacturer figures to show what common rental units do, then covers the OSHA rules that apply to concrete tools and to silica dust from cutting. It also points to city rules for street cuts and pavement repair in the right-of-way.",
  ],
  heroImage: {
    src: "/images/resources/choosing-concrete-equipment.webp",
    alt: "Towable drum mixer beside a walk-behind power trowel and a cut-off saw on a formed concrete slab",
  },
  datePublished: "2026-11-12",
  dateModified: "2026-11-12",
  keyTakeaways: [
    "A towable drum mixer such as Multiquip's MC94P holds 9 cu ft, a one-bag batch, which suits small pours and repairs.",
    "Walk-behind power trowels are sized by ring diameter; Whiteman's J36 has a 36-inch ring and four blades, and OSHA requires a dead-man control on manually guided trowels.",
    "Husqvarna's K 770 cuts up to 5 inches deep with a 14-inch blade; deeper cuts call for a walk-behind saw.",
    "OSHA Table 1 requires water-fed saws for concrete cutting, and respirators indoors or for handheld cutting over four hours a shift outdoors.",
  ],
  sections: [
    {
      id: "three-jobs",
      heading: "Three Jobs, Three Kinds of Equipment",
      blocks: [
        {
          type: "columns",
          columns: [
            { title: "Mixing", items: ["Drum mixers for footings, posts and repairs", "Electric and gas models", "Towable units for moving between sites", "Ready-mix trucks for larger pours"] },
            { title: "Placing and finishing", items: ["Buggies and chutes to move concrete", "Bull floats for early finishing", "Walk-behind power trowels on slabs", "Vibrators to consolidate in forms"] },
            { title: "Cutting", items: ["Handheld power cutters for shallow cuts", "Walk-behind saws for longer, deeper cuts", "Joint cutting in new slabs", "Pavement cuts for utility work"] },
          ],
        },
        { type: "p", text: "Most rental [concrete equipment](/equipment/concrete-equipment-rental) orders mix all three. Plan the pour from the subgrade up: a slab that cracks over soft fill isn't an equipment problem, so pair this guide with [choosing compaction equipment](/resources/choosing-compaction-equipment)." },
      ],
      sources: [sources.multiquipMc94, sources.whitemanJ36, sources.husqvarnaK770],
    },
    {
      id: "spec-examples",
      heading: "What Common Rental Units Do",
      blocks: [
        {
          type: "table",
          caption: "Illustrative concrete equipment from manufacturer spec pages (checked 2026-11-12)",
          columns: ["Example", "Type", "Key capacity", "Other published specs"],
          rows: [
            ["Multiquip MC94P series", "Towable drum mixer", "9 cu ft drum (one bag)", "Manual dump; 23 in discharge height; B78x13 tires; 106 × 51 × 72 in overall"],
            ["Whiteman J36B65", "Walk-behind power trowel", "36 in ring, 4 blades", "60 to 115 RPM rotor speed; 184 lb operating weight"],
            ["Husqvarna K 770 (14 in)", "Handheld power cutter", "5 in maximum cutting depth", "14 in maximum blade; 5 hp; 22.4 lb"],
            ["Husqvarna K 770 (12 in)", "Handheld power cutter", "4 in maximum cutting depth", "12 in maximum blade; 5 hp; 22 lb"],
          ],
          note: "Figures are as published on the cited pages on the date checked. Multiquip's MC94P page lists conflicting operating-weight units, so weight is omitted. Confirm the exact unit with the provider.",
        },
        { type: "p", text: "Read the capacity before the brand. A 9 cu ft drum mixes about one bag at a time, so it fits post holes, steps and patch work, not a driveway. A 36-inch trowel finishes slabs that a crew can reach while the concrete is workable. A handheld cutter's 4 or 5 inches of depth covers many sidewalk and slab cuts, while thicker pavement needs a larger saw." },
      ],
      sources: [sources.multiquipMc94, sources.whitemanJ36, sources.husqvarnaK770],
    },
    {
      id: "mixing-and-placing",
      heading: "Mixing and Placing Safely",
      blocks: [
        { type: "p", text: "OSHA's concrete rules in Subpart Q apply to the tools around the pour. Mixers with loading skips of one cubic yard or more need a mechanical device to clear the skip and guardrails on each side of it. Concrete buggy handles can't extend beyond the wheels, and concrete buckets with hydraulic or pneumatic gates need positive safety latches to prevent accidental dumping." },
        {
          type: "list",
          items: [
            "Guard protruding rebar that workers could fall onto, to eliminate the impalement hazard.",
            "Don't let anyone ride concrete buckets or work under them while they're raised or lowered.",
            "Bull float handles used where they could touch energized conductors must be nonconductive or insulated.",
            "Lock out and tag mixers and pumps before maintenance or repair.",
          ],
        },
      ],
      sources: [sources.osha702, sources.osha701],
    },
    {
      id: "finishing",
      heading: "Power Trowels and Finishing",
      blocks: [
        { type: "p", text: "Manually guided power trowels must have a control switch that shuts off power automatically when the operator's hands leave the handles. Test it before the slab is ready, not during finishing." },
        { type: "p", text: "Whiteman lists the J36's rotor speed at 60 to 115 RPM and its operating weight at 184 lb. Ask the provider which blades or pans come with the trowel, since float and finish passes use different setups, and confirm fuel type for indoor work." },
      ],
      sources: [sources.osha702, sources.whitemanJ36],
    },
    {
      id: "cutting-and-silica",
      heading: "Cutting Concrete: Silica Rules",
      blocks: [
        { type: "p", text: "Cutting concrete makes respirable crystalline silica dust, and OSHA's construction silica standard applies. Following Table 1 for the tool is the simplest way to comply." },
        {
          type: "table",
          caption: "OSHA Table 1 controls for common concrete saws (29 CFR 1926.1153)",
          columns: ["Tool", "Engineering control", "Respirator, 4 hours or less per shift", "Respirator, more than 4 hours per shift"],
          rows: [
            ["Handheld power saw, outdoors", "Integrated water delivery feeding the blade continuously", "None", "APF 10"],
            ["Handheld power saw, indoors or enclosed", "Integrated water delivery feeding the blade continuously", "APF 10", "APF 10"],
            ["Walk-behind saw, outdoors", "Integrated water delivery feeding the blade continuously", "None", "None"],
            ["Walk-behind saw, indoors or enclosed", "Integrated water delivery feeding the blade continuously", "APF 10", "APF 10"],
          ],
          note: "Tools must also be operated and maintained to the manufacturer's instructions to minimize dust. APF is the assigned protection factor of the required respirator.",
        },
        {
          type: "list",
          items: [
            "Don't dry sweep or dry brush silica dust where wet sweeping or HEPA vacuuming is feasible.",
            "Don't use compressed air to clean clothing or surfaces unless it's paired with a ventilation system that captures the dust, or no alternative is feasible.",
            "Employers need a written exposure control plan for tasks that create silica exposure.",
            "Stationary masonry saws need a semicircular blade guard that retains blade fragments.",
          ],
        },
      ],
      sources: [sources.osha1153, sources.osha702],
    },
    {
      id: "street-cuts",
      heading: "Street Cuts and Pavement Repairs",
      blocks: [
        { type: "p", text: "In the right-of-way, the city decides how pavement is cut and restored. [Farmers Branch](/locations/texas/farmers-branch) requires full-depth saw cuts, removal at least 3 feet wider than the trench, temporary repairs within two business days and permanent concrete within 14 working days that reaches 3,600 psi within 72 hours, plated until it does. [Duncanville](/locations/texas/duncanville) requires steel plates at least 1 inch thick that extend 1 foot past the trench. In [Hurst](/locations/texas/hurst), cutting streets, curbs, sidewalks or drive approaches needs a bond as well as a ROW permit." },
        { type: "p", text: "A saw cut is still digging once the pavement comes out. Call 811 before excavating, and see [utility locates before digging](/resources/utility-locates-before-digging) for City locate requirements." },
      ],
      sources: [citySources.farmersBranchRow, citySources.duncanvilleRowInspections, citySources.hurstRow, shared.texas811],
    },
    {
      id: "before-you-rent",
      heading: "Before You Rent",
      blocks: [
        {
          type: "list",
          items: [
            "Pour size and whether a drum mixer or ready-mix delivery fits it.",
            "Slab area and finish, and the trowel ring size and blades needed.",
            "Cut depth and length, indoors or outdoors, and the matching Table 1 controls.",
            "Water supply for wet cutting and a plan for slurry cleanup.",
            "Power: electric tools need a suitable source; see [jobsite generator sizing](/resources/jobsite-generator-sizing).",
            "City ROW rules for street cuts, plates and restoration timing.",
          ],
        },
      ],
      sources: [sources.osha1153, sources.multiquipMc94],
    },
  ],
  faqs: [
    { question: "What size concrete mixer should I rent?", answer: "Match it to the batch. Multiquip's MC94P drum holds 9 cu ft, a one-bag batch, which suits footings, posts and repairs. Larger pours are usually better served by ready-mix delivery." },
    { question: "How deep can a handheld concrete saw cut?", answer: "Husqvarna lists 5 inches maximum for its K 770 with a 14-inch blade and 4 inches with a 12-inch blade. Deeper cuts need a walk-behind saw." },
    { question: "Do I need a respirator to cut concrete outdoors?", answer: "Under OSHA Table 1, a handheld saw with continuous water feed needs no respirator outdoors for four hours or less per shift and an APF 10 respirator beyond that. Indoors or in enclosed areas, APF 10 is required regardless of time." },
    { question: "What safety feature must a rental power trowel have?", answer: "OSHA requires manually guided power trowels to have a control switch that automatically shuts off power when the operator's hands leave the handles." },
  ],
  relatedEquipment: [
    { slug: "concrete-equipment-rental", reason: "Mixers, trowels and saws for pours, finishing and cutting." },
    { slug: "compactor-rental", reason: "Compacting subgrade and base before the pour." },
    { slug: "generator-rental", reason: "Power for electric mixers, saws and lights." },
    { slug: "skid-steer-rental", reason: "Moving materials and clearing debris around the pour." },
  ],
  relatedGuides: ["choosing-compaction-equipment", "jobsite-generator-sizing", "equipment-rental-checklist"],
};

export const trencherGuide: Guide = {
  slug: "how-to-choose-a-trencher",
  title: "How to Choose a Trencher: Walk-Behind, Ride-On or Mini Excavator",
  shortTitle: "How to Choose a Trencher",
  metaTitle: "How to Choose a Trencher Rental",
  metaDescription:
    "Choose a rental trencher by trench depth, width, ground and access, with manufacturer specs, Texas811 notice, OSHA trench rules and city boring limits.",
  summary:
    "Match a walk-behind, ride-on trencher or mini excavator to the trench, then line up locates and city rules before you dig.",
  intro: [
    "A trencher cuts a long, narrow trench in one pass with a digging chain on a boom. It is the fast way to run irrigation, conduit, drain lines and small service lines, and the wrong tool for short, deep or wide holes.",
    "This guide compares walk-behind and ride-on trenchers using published manufacturer figures, shows when a mini excavator is the better rental, and covers the locate, trench safety and city rules that apply before the chain touches the ground. It does not publish prices.",
  ],
  heroImage: {
    src: "/images/resources/how-to-choose-a-trencher.webp",
    alt: "Ride-on tracked trencher beside a fresh backyard trench and spoil pile, with a mini excavator at a bore pit behind",
  },
  datePublished: "2026-11-19",
  dateModified: "2026-11-19",
  keyTakeaways: [
    "Walk-behind trenchers such as Toro's TRX-16 and Ditch Witch's C16X cut trenches 4 to 6 inches wide and 24 to 48 inches deep, depending on the boom.",
    "Ride-on trenchers go deeper and wider: Ditch Witch lists 63 inches and 6 to 12 inches for the RT45's H516 trencher attachment.",
    "Rent a mini excavator instead for short runs, wide trenches, bore pits, fittings and tie-ins, or spoil that has to be sorted.",
    "Texas law requires notice to the one-call system at least 48 hours before digging, and some cities run their own locates and restrict boring.",
  ],
  sections: [
    {
      id: "what-trenchers-do",
      heading: "What a Trencher Does Well",
      blocks: [
        { type: "p", text: "A trencher's chain cuts a trench of fixed width to a set depth and an auger moves the spoil to the side. Once it is set up, it keeps that width and depth for as long as the run lasts, which is why it beats an excavator on long lines. It cannot open a wide trench or a bell hole for a fitting." },
        {
          type: "columns",
          columns: [
            { title: "Walk-behind trencher", items: ["Irrigation, low-voltage and small conduit runs", "Yards and lots with gates and finished turf", "Trenches up to about 4 feet deep and 6 inches wide", "One operator, light trailer"] },
            { title: "Ride-on trencher", items: ["Longer and deeper utility runs", "Wider chains, up to 12 inches on the cited example", "Attachments such as vibratory plows and backhoes", "Open sites with room for a larger machine"] },
            { title: "Mini excavator", items: ["Short runs, wide trenches and bore pits", "Tie-ins, fittings and service connections", "Rocky ground where spoil must be sorted", "Backfilling and grading with the blade"] },
          ],
        },
        { type: "p", text: "Most rental [trencher](/equipment/trencher-rental) orders are for walk-behind units. For anything that needs a wider hole, compare a [mini excavator](/equipment/mini-excavator-rental) and see [what size excavator you need](/resources/what-size-excavator-do-i-need)." },
      ],
      sources: [sources.toroTrx16, sources.ditchWitchCx, sources.ditchWitchRt45],
    },
    {
      id: "spec-examples",
      heading: "What Common Rental Trenchers Dig",
      blocks: [
        {
          type: "table",
          caption: "Illustrative trenchers from manufacturer spec pages (checked 2026-11-19)",
          columns: ["Example", "Type", "Maximum trench", "Other published specs"],
          rows: [
            ["Toro TRX-16", "Tracked walk-behind", "24, 36 or 48 in deep by boom; 4 or 6 in wide", "14.5 hp; 1,114 lb; 33.8 in wide with 24 in boom; 4.1 to 4.4 psi ground pressure"],
            ["Ditch Witch C16X", "Tracked walk-behind", "36 in deep; 6 in wide", "16 hp; up to 1,895 lb; 35.8 in transport width; 4.5 psi ground pressure"],
            ["Ditch Witch C30X", "Tracked walk-behind", "48 in deep; 6 in wide", "31 hp; 35.8 in transport width; 5 psi ground pressure"],
            ["Ditch Witch RT45 with H516 trencher", "Ride-on", "63 in deep; 6 to 12 in wide", "3,240 lb basic unit; 64 in transport width; backhoe and plow attachments available"],
          ],
          note: "Figures are as published on the cited pages on the date checked. Ditch Witch's CX literature lists the C30X operating weight with conflicting units, and its RT45 literature gives two different engine ratings, so those figures are omitted. Confirm the exact unit and boom with the provider.",
        },
        { type: "p", text: "Read the boom before the brand. A walk-behind with a 36-inch boom cannot reach 48 inches, and the same machine may come with a different boom from one rental yard to the next. Ground pressure matters on finished lawns: the walk-behinds above list 4.1 to 5 psi on rubber tracks." },
      ],
      sources: [sources.toroTrx16, sources.ditchWitchCx, sources.ditchWitchRt45],
    },
    {
      id: "size-the-trench",
      heading: "Size the Trench First",
      blocks: [
        {
          type: "list",
          items: [
            "Depth: the cover the line needs plus any bedding below it. Plans or the utility's standard set the cover; Weatherford, for example, requires 42 inches over City water lines.",
            "Width: the pipe or conduit's outside diameter plus room for bedding. A 4-inch chain suits drip line and low-voltage wire; a 6-inch chain covers most small conduit.",
            "Length: long, continuous runs favor a trencher; a run broken up by fittings, crossings and tie-ins favors a mini excavator.",
            "Crossings: where the line passes under a driveway, sidewalk or street, plan a bore and a pit on each side rather than a cut.",
          ],
        },
        { type: "p", text: "If the depth you need is beyond the walk-behind booms in the table, step up to a ride-on unit or an excavator, and plan trench protection for anyone who will enter it." },
      ],
      sources: [citySources.weatherfordEdcm, sources.toroTrx16, sources.ditchWitchCx],
    },
    {
      id: "trencher-or-mini",
      heading: "Trencher or Mini Excavator?",
      blocks: [
        {
          type: "table",
          caption: "Choosing between a trencher and a mini excavator",
          columns: ["Job", "Better rental", "Why"],
          rows: [
            ["100+ ft of irrigation or conduit in open ground", "Walk-behind trencher", "Fixed width and depth in one pass, light surface footprint"],
            ["Sewer service from property line to house", "Either", "A trencher for a straight, open run; a mini excavator where the route bends or meets a cleanout"],
            ["Bore pits under a driveway or street", "Mini excavator", "Pits are short, wide and deep enough to set and receive the bore"],
            ["Trench wider than 12 inches", "Mini excavator", "Beyond the chain widths on the cited trenchers"],
            ["Rocky spoil to sort before backfill", "Mini excavator", "Bucket work lets the crew set rock aside"],
          ],
          note: "Illustrative planning only. Ground, access and the provider's fleet decide the final choice.",
        },
        { type: "p", text: "For a broader comparison of compact machines, see [skid steer vs mini excavator](/resources/skid-steer-vs-mini-excavator)." },
      ],
    },
    {
      id: "ground-and-chains",
      heading: "Ground Conditions and Chains",
      blocks: [
        { type: "p", text: "Chains are set up for the ground. Toro lists two-pitch chains with soil teeth and with soil and rock teeth for the TRX series, and Ditch Witch specifies its own digging chains for the CX machines. Tell the provider what you expect to hit so the chain on the machine matches it." },
        { type: "p", text: "North Texas clay behaves differently by season. USDA describes Houston Black, the Blackland Prairie's signature soil, as very high in shrink-swell: hard and cracked when dry, sticky when wet. NWS Fort Worth notes spring and fall are the wettest seasons. Wet clay packs a chain and auger, and dry clay slows the cut, so schedule long runs for workable moisture when you can." },
        { type: "p", text: "Some cities also care about what goes back in the trench. In [Midlothian](/locations/texas/midlothian), utility backfill in Eagle Ford clay is compacted in lifts and tested, and [Weatherford](/locations/texas/weatherford) allows excavated soil back into water line trenches only after rocks and stones over 2 inches and roots are removed and the City Inspector approves." },
      ],
      sources: [sources.toroTrx16, sources.ditchWitchCx, shared.usdaHoustonBlack, shared.nwsDfw, citySources.midlothianEagleFord, citySources.weatherfordEdcm],
    },
    {
      id: "locates",
      heading: "Locates Before the First Cut",
      blocks: [
        { type: "p", text: "Texas law requires excavators to notify the one-call system at least 48 hours before digging, not counting weekends and legal holidays. A trencher digs fast, so a missed line is cut before anyone sees it. Mark the route before the call and keep the ticket on site." },
        { type: "p", text: "City lines can need their own request. The Town of [Prosper](/locations/texas/prosper) is not part of the 811 program for its water and sewer lines; crews request Town locates at least 48 hours ahead, and the request needs the ROW permit number. In [Southlake](/locations/texas/southlake), any work in ROW or easements needs a Texas811 locate request, which the City's ROW Inspector reviews." },
        { type: "p", text: "See [utility locates before digging](/resources/utility-locates-before-digging) for how Texas811 and City locates fit together." },
      ],
      sources: [shared.utilitiesCode251, shared.texas811, citySources.prosperRowPrecon, citySources.southlakeRowInspections],
    },
    {
      id: "trench-safety",
      heading: "Trench Depth and OSHA",
      blocks: [
        { type: "p", text: "OSHA's excavation rules apply to trenches no matter which machine dug them. Workers in a trench 5 feet deep or more need a protective system such as sloping, shoring or a trench box unless the excavation is entirely in stable rock, and trenches 4 feet or deeper need a ladder, ramp or other way out within 25 feet of lateral travel. Spoil and equipment stay at least 2 feet back from the edge." },
        { type: "p", text: "Most walk-behind trenches are shallow and narrow enough that no one needs to enter them, but ride-on and excavator trenches can pass those depths quickly. See [trench safety basics](/resources/trench-safety-basics) before anyone climbs in." },
      ],
      sources: [sources.osha651, sources.osha652],
    },
    {
      id: "city-rules",
      heading: "City Rules That Change the Method",
      blocks: [
        { type: "p", text: "Right-of-way rules often decide whether a line is trenched, bored or dug. [Weatherford](/locations/texas/weatherford) bars directional boring along City water and sewer mains 12 inches or larger unless waived, so those installations are open cut. [Cleburne](/locations/texas/cleburne) requires concrete streets and driveways to be bored rather than cut. [Prosper](/locations/texas/prosper) requires bores at least 36 inches deep under streets, plywood under mini excavators and bore rigs, and bans missiles for tunneling." },
        { type: "p", text: "Open trench is limited too. [Midlothian](/locations/texas/midlothian) won't let crews open more trench in the right-of-way than they can backfill before sunset that workday. On private lots, [Southlake](/locations/texas/southlake) septic-to-sewer conversions run a new service line from the property line to the house and end with the old tank collapsed and backfilled before City inspection." },
      ],
      sources: [citySources.weatherfordRow, citySources.cleburneRowCode, citySources.prosperRowPrecon, citySources.midlothianRow, citySources.southlakeSepticToSewer, citySources.southlakeSepticAbandon],
    },
    {
      id: "before-you-rent",
      heading: "Before You Rent",
      blocks: [
        {
          type: "list",
          items: [
            "Trench depth and width, and the boom length and chain width that deliver them.",
            "Run length, crossings and tie-ins, and whether a mini excavator handles part of the job better.",
            "Soil and rock, so the chain teeth match the ground.",
            "Gate width and turf: transport widths in the table run from 33.8 to 64 inches.",
            "Locate tickets, City locate requests and any ROW permit.",
            "How the trench will be backfilled and compacted; see [choosing compaction equipment](/resources/choosing-compaction-equipment).",
          ],
        },
      ],
      sources: [sources.toroTrx16, sources.ditchWitchRt45],
    },
  ],
  faqs: [
    { question: "How deep can a walk-behind trencher dig?", answer: "It depends on the boom. Toro offers 24, 36 and 48 inch booms for the TRX-16, Ditch Witch lists 36 inches for the C16X and 48 inches for the C30X. Ask the provider which boom is on the machine." },
    { question: "How wide a trench does a rental trencher cut?", answer: "The walk-behind examples cited here cut 4 or 6 inches wide. Ditch Witch lists 6 to 12 inches for the RT45's H516 ride-on trencher attachment. Wider trenches usually call for a mini excavator." },
    { question: "Should I rent a trencher or a mini excavator?", answer: "A trencher for long, continuous runs at a fixed depth and width, such as irrigation or conduit. A mini excavator for short or wide trenches, bore pits, fittings, tie-ins and rocky spoil." },
    { question: "Do I need to call 811 before trenching in Texas?", answer: "Yes. Texas law requires notice to the one-call system at least 48 hours before digging, not counting weekends and legal holidays. Some cities, such as Prosper, take separate locate requests for their own water and sewer lines." },
  ],
  relatedEquipment: [
    { slug: "trencher-rental", reason: "Walk-behind and ride-on trenchers for long, narrow runs." },
    { slug: "mini-excavator-rental", reason: "Short or wide trenches, bore pits and tie-ins." },
    { slug: "compactor-rental", reason: "Rammers and plates for trench backfill." },
    { slug: "skid-steer-rental", reason: "Backfilling and cleanup along the trench line." },
  ],
  relatedGuides: ["utility-locates-before-digging", "trench-safety-basics", "skid-steer-vs-mini-excavator"],
};

export const telehandlerSizeGuide: Guide = {
  slug: "what-size-telehandler-do-i-need",
  title: "What Size Telehandler Do You Need? Capacity, Height and Reach",
  shortTitle: "What Size Telehandler",
  metaTitle: "What Size Telehandler Do I Need?",
  metaDescription:
    "Size a rental telehandler by capacity at height and reach, machine weight and site access, using Genie spec sheets and OSHA rules for suspended loads.",
  summary:
    "Read capacity at the height and reach you need, then check the machine's size, weight and setup on your site.",
  intro: [
    "Telehandlers are marketed by two headline numbers, maximum capacity and maximum lift height, but neither tells you what the machine can place where you need it. Capacity falls as the boom rises and extends, and the bigger machines that solve that problem are heavier and longer and need more room to set up.",
    "This guide uses four Genie spec sheets to show common size classes, how to read capacity at height and reach, and the site and OSHA questions that change the choice. It does not publish prices.",
  ],
  heroImage: {
    src: "/images/resources/what-size-telehandler-do-i-need.webp",
    alt: "Compact and high-reach telehandlers lifting materials at a framed building site",
  },
  datePublished: "2026-11-19",
  dateModified: "2026-11-19",
  keyTakeaways: [
    "Genie's lineup shows the classes: 5,500 lb and 18 ft 10 in (GTH-5519), 6,000 lb and 36 ft (GTH-636), 8,000 lb and 43 ft 10 in (GTH-844), and 10,000 lb and 56 ft 7 in (GTH-1056).",
    "Capacity at full forward reach is a fraction of the headline number: 1,500 to 3,000 lb on those four machines.",
    "More reach means more machine: listed weight runs from 10,360 lb on the GTH-5519 to 31,900 lb on the GTH-1056.",
    "A telehandler set up with a winch or hook to hoist and move a suspended load falls under OSHA's crane rules.",
  ],
  sections: [
    {
      id: "size-classes",
      heading: "Four Common Size Classes",
      blocks: [
        {
          type: "table",
          caption: "Illustrative telehandlers from Genie specification sheets (checked 2026-11-19)",
          columns: ["Model", "Max capacity", "Max lift height", "Max forward reach", "Capacity at max height", "Capacity at max reach", "Weight"],
          rows: [
            ["Genie GTH-5519", "5,500 lb", "18 ft 10 in", "11 ft 3 in", "4,400 lb", "1,900 lb", "10,360 lb"],
            ["Genie GTH-636", "6,000 lb", "36 ft", "21 ft 11 in", "5,000 lb", "1,500 lb", "17,600 lb"],
            ["Genie GTH-844", "8,000 lb", "43 ft 10 in", "28 ft 2 in", "6,000 lb", "2,000 lb", "22,600 lb"],
            ["Genie GTH-1056", "10,000 lb", "56 ft 7 in", "42 ft", "5,000 lb", "3,000 lb", "31,900 lb"],
          ],
          note: "Figures are as published on the cited spec sheets on the date checked. Genie notes that weight varies with options and country standards. Other manufacturers' machines in each class differ; use the load chart for the exact unit and attachment.",
        },
        { type: "p", text: "The model names encode the headline numbers: capacity in hundreds of pounds, then height in feet. Those two figures are the start of the conversation, not the answer. The columns that decide most rentals are the last three." },
      ],
      sources: [sources.genieGth5519, sources.genieGth636, sources.genieGth844, sources.genieGth1056],
    },
    {
      id: "capacity-at-reach",
      heading: "Read Capacity at Height and Reach",
      blocks: [
        { type: "p", text: "Every machine in the table loses capacity as the boom goes out. The GTH-844 lifts 8,000 lb close in, 6,000 lb at full height, and 2,000 lb at its 28-foot maximum reach. The GTH-1056 handles 3,000 lb at full reach, but only because it is a much larger machine." },
        {
          type: "list",
          items: [
            "Measure the set point: how high the load lands and how far it is from the closest spot where the machine can stand on firm, level ground.",
            "Weigh the heaviest pick, including the pallet, packaging and any attachment.",
            "Find that height and distance on the load chart for the exact model and attachment, and confirm the load falls inside the rated zone.",
            "Leave margin for setup: a machine that has to stand farther back than planned loses capacity.",
          ],
        },
        { type: "p", text: "For how load charts and load centers work, and when a forklift is the better machine, see [telehandler vs forklift](/resources/telehandler-vs-forklift)." },
      ],
      sources: [sources.genieGth844, sources.genieGth1056, sources.osha602c],
    },
    {
      id: "compact-class",
      heading: "When a Compact Telehandler Fits",
      blocks: [
        { type: "p", text: "A compact machine like the GTH-5519 trades height for size. Genie lists it at 6 ft 6 in tall and 12 ft 3 in long stowed, with an 11-foot outside turning radius and two-wheel, four-wheel and crab steering. That suits residential lots, landscaping and material moves around buildings with low openings or tight side yards." },
        { type: "p", text: "Its limit is reach: 11 ft 3 in forward and 1,900 lb at that reach. If the load has to go over a wall or onto an upper floor, the compact class usually isn't enough." },
      ],
      sources: [sources.genieGth5519],
    },
    {
      id: "mid-and-high",
      heading: "Mid-Size and High-Reach Machines",
      blocks: [
        { type: "p", text: "The 6,000 and 8,000 lb classes cover most commercial and multifamily placement. The GTH-844 reaches 43 ft 10 in and stows at 7 ft 10 in tall and 20 ft 3 in long, with a 13 ft 9 in turning radius. The GTH-636, GTH-844 and GTH-1056 list 10 degrees of side-to-side frame leveling for uneven ground." },
        { type: "p", text: "High-reach machines like the GTH-1056 add stabilizers and reach 42 feet forward, which helps where the machine can't get close to the building. They are also 22 ft 6 in long stowed and weigh about 32,000 lb, so they need firm ground, a clear path and room to set the stabilizers." },
      ],
      sources: [sources.genieGth636, sources.genieGth844, sources.genieGth1056],
    },
    {
      id: "transport-and-ground",
      heading: "Weight, Delivery and Ground",
      blocks: [
        { type: "p", text: "The listed weights in the table range from about 5 to 16 tons. Heavier machines need larger trailers, and Texas sets size and weight limits and permits for oversize or overweight loads, so ask the provider what the delivery truck needs for access and unloading." },
        { type: "p", text: "On site, the machine's weight plus the load has to be carried by the ground under the tires or stabilizers. North Texas clay loses strength when wet; USDA describes Houston Black as very high in shrink-swell, and NWS Fort Worth notes spring and fall are the wettest seasons. Plan gravel, mats or a paved setup pad for the heavier classes." },
      ],
      sources: [sources.txdmvSize, shared.usdaHoustonBlack, shared.nwsDfw],
    },
    {
      id: "suspended-loads",
      heading: "Hooks, Winches and OSHA's Crane Rules",
      blocks: [
        { type: "p", text: "OSHA's construction crane standard covers equipment that can hoist, lower and horizontally move a suspended load, including multi-purpose machines when configured to do that with a winch or hook. Powered industrial trucks, including forklifts, are excluded except when configured to hoist and lower by winch or hook and move a suspended load horizontally." },
        { type: "p", text: "In practice, a telehandler on forks is a powered industrial truck, with operator training under 1926.602(d). Fit a jib with a hook or a winch and swing a suspended load, and the crane rules in Subpart CC can apply. Ask the provider which lifting attachments are approved for the model and get the matching load chart." },
      ],
      sources: [sources.osha1400, sources.osha602c, citySources.oshaMaterialHandling],
    },
    {
      id: "site-limits",
      heading: "Power Lines, Airspace and Local Hours",
      blocks: [
        { type: "p", text: "A 44- or 57-foot boom reaches overhead lines easily. Texas Health and Safety Code chapter 752 bars bringing equipment within 6 feet of lines over 600 volts unless protections are arranged with the line operator. In [Weatherford](/locations/texas/weatherford), electric service may come from the City's own utility, Oncor or a co-op, so confirm who owns the line." },
        { type: "p", text: "Near airports, tall equipment can trigger FAA notice; [Euless](/locations/texas/euless) sits on the southwest side of DFW Airport. Local hours decide when lifts happen: [Southlake](/locations/texas/southlake) allows construction from 7 a.m. to 9 p.m. Monday through Saturday, and [Cleburne](/locations/texas/cleburne) sets public infrastructure hours of 7 a.m. to 7 p.m. on weekdays and 8 a.m. to 6 p.m. Saturday." },
      ],
      sources: [shared.texasHighVoltage, citySources.weatherfordUtilityEmergencies, shared.faaPart77, citySources.southlakeCommercialGuidelines, citySources.cleburneConstruction],
    },
    {
      id: "before-you-rent",
      heading: "Before You Rent",
      blocks: [
        {
          type: "list",
          items: [
            "The heaviest load, and the height and distance where it lands.",
            "Capacity at that point on the load chart, with the attachment you'll use.",
            "Stowed height, length and turning radius against gates, openings and the site path.",
            "Ground under the setup point, and whether stabilizers or frame leveling are needed.",
            "Any hook, jib or winch work, which can bring in crane rules.",
            "Overhead lines, airspace and local work hours; see the [equipment rental checklist](/resources/equipment-rental-checklist).",
          ],
        },
      ],
      sources: [sources.genieGth5519, sources.osha1400],
    },
  ],
  faqs: [
    { question: "What size telehandler do I need for a two-story building?", answer: "Start from the set point, not the building. Measure how high the load lands and how far it is from where the machine can stand, then check that point on the load chart. A compact 19-foot machine rarely reaches over an upper-floor edge; mid-size 36- to 44-foot machines are more common." },
    { question: "Why is a telehandler's capacity at reach so low?", answer: "Capacity falls as the boom extends. Genie lists the GTH-844 at 8,000 lb maximum, 6,000 lb at full height and 2,000 lb at its 28 ft 2 in maximum reach." },
    { question: "How heavy is a rental telehandler?", answer: "Genie lists 10,360 lb for the compact GTH-5519, 17,600 lb for the GTH-636, 22,600 lb for the GTH-844 and 31,900 lb for the GTH-1056. Weight varies with options." },
    { question: "Can I use a telehandler as a crane?", answer: "Only with attachments the manufacturer approves, and OSHA's crane standard can apply when a telehandler is set up with a winch or hook to hoist and horizontally move a suspended load." },
  ],
  relatedEquipment: [
    { slug: "telehandler-rental", reason: "Compact, mid-size and high-reach material handlers." },
    { slug: "forklift-rental", reason: "Vertical lifting on firm, paved surfaces when no reach is needed." },
    { slug: "boom-lift-rental", reason: "Lifting people for work at height instead of materials." },
  ],
  relatedGuides: ["telehandler-vs-forklift", "how-to-choose-a-boom-lift", "equipment-rental-checklist"],
};

export const boringVsOpenCutGuide: Guide = {
  slug: "boring-vs-open-cut",
  title: "Boring vs Open Cut: How Utility Lines Cross Streets, Driveways and Trees",
  shortTitle: "Boring vs Open Cut",
  metaTitle: "Boring vs Open Cut for Utility Crossings",
  metaDescription:
    "When DFW cities require a bore instead of an open cut, what each method needs from a rental fleet, and the potholing, pit and restoration rules that apply.",
  summary:
    "Which crossings cities make you bore, where open cut still applies, and the equipment, potholing and restoration each method needs.",
  intro: [
    "A new water service, sewer lateral, conduit or gas line has to get from one side of a street, driveway or tree root zone to the other. Crews either open cut, trenching across and restoring the surface, or bore, digging a pit on each side and pushing the line underneath.",
    "Across Dallas–Fort Worth, city right-of-way rules often make that choice before the crew does. This guide covers what each method asks of a rental fleet, the crossings local codes say must be bored, the places where open excavation is still required, and the potholing, pit and restoration rules that apply either way. It covers methods and rules, not prices or bore rig specifications.",
  ],
  heroImage: {
    src: "/images/resources/boring-vs-open-cut.webp",
    alt: "Mini excavator digging a bore pit beside a concrete driveway while a compact directional drill works across the street",
  },
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  keyTakeaways: [
    "Several DFW cities require concrete streets and driveways to be bored rather than cut, including Greenville, Cleburne and McKinney; University Park's stated policy is not to cut streets or sidewalks.",
    "Open cut is still required in some places: Weatherford bars directional boring along City water and sewer mains 12 inches or larger unless the Director of Utilities waives it.",
    "Expose what you will cross before you bore. OSHA requires the exact location of underground installations once excavation approaches them, and cities such as Greenville and Grapevine spell out where to pothole.",
    "Impact tools are restricted: Greenville bans missiles and jetting, Grapevine and Prosper ban missiles, and Duncanville prohibits missile or similar impact boring.",
  ],
  sections: [
    {
      id: "two-methods",
      heading: "Two Ways Across",
      blocks: [
        { type: "p", text: "An open cut is a trench straight across the surface. The pavement is saw cut, the trench is dug, the line is bedded, and the backfill goes back in compacted lifts before the surface is rebuilt. A bore leaves the surface in place: crews dig an entry pit and an exit pit, push or drill the line between them, then backfill the pits." },
        {
          type: "columns",
          columns: [
            {
              title: "Open cut",
              items: [
                "Concrete saw for pavement and curb",
                "Mini excavator or [trencher](/equipment/trencher-rental) for the trench",
                "Rammer or plate [compactor](/equipment/compactor-rental) for lifts",
                "Concrete or asphalt restoration crew and materials",
                "Longer lane closure while the street is open",
              ],
            },
            {
              title: "Bore",
              items: [
                "[Mini excavator](/equipment/mini-excavator-rental) for entry and exit pits and potholes",
                "Directional drill or other trenchless tool, as the city allows",
                "Locating equipment to track the bore head",
                "Compactor to backfill the pits",
                "Smaller work zone, usually at the pits",
              ],
            },
          ],
        },
        { type: "p", text: "The choice changes more than the trench. A bore shifts the rental list from a saw and a long dig toward pits, potholes and tracking, and it usually shortens the time a lane is closed. An open cut needs a restoration plan the city will accept, which in some places means full panels, specific materials or a warranty." },
      ],
    },
    {
      id: "where-cities-require-a-bore",
      heading: "Where Cities Require a Bore",
      blocks: [
        { type: "p", text: "Most of the bore requirements below apply to concrete pavement, newly built streets or protected trees. Check the rule for the city you are working in; exceptions usually take written approval before work starts." },
        {
          type: "table",
          caption: "Bore requirements in DFW right-of-way rules",
          columns: ["City", "What must be bored", "Related limits"],
          rows: [
            ["[Greenville](/locations/texas/greenville)", "Concrete driveways and streets", "Bore spans the street's full planned width; no missiles or jetting"],
            ["[Cleburne](/locations/texas/cleburne)", "Concrete driveways and streets (Code sec. 157.08)", "No cuts in new or resurfaced asphalt for 60 months, with listed exceptions"],
            ["[McKinney](/locations/texas/mckinney)", "Concrete driveways and streets", "No cuts in streets built or resurfaced within 36 months"],
            ["[Grapevine](/locations/texas/grapevine)", "Directional boring is the required method under pavement", "Missiles prohibited; call the City before any pavement cut"],
            ["[University Park](/locations/texas/university-park)", "City policy is not to cut streets or sidewalks", "A cut needs Public Works approval first"],
            ["[Colleyville](/locations/texas/colleyville)", "Utilities under a protected tree's critical root zone", "Unless pre-approved; irrigation isn't trenched across the zone"],
          ],
          note: "Summarized from each city's rules as cited on its city page. Confirm the current rule and permit conditions before you schedule.",
        },
        { type: "p", text: "Some cities rule out the cut instead of requiring a particular method. Cedar Hill's pre-construction packet states that open cutting of public streets is prohibited, and Burleson's ROW application says street cuts are not permitted." },
      ],
      sources: [citySources.greenvilleRowPolicy, citySources.cleburneRowCode, citySources.mckinneyRowManual, citySources.grapevineRowNotes, citySources.upRowCode, citySources.colleyvilleForestry, citySources.cedarHillPreCon, citySources.burlesonRowApplication],
    },
    {
      id: "when-open-cut",
      heading: "When Open Cut Is the Answer",
      blocks: [
        { type: "p", text: "Boring isn't always allowed. In [Weatherford](/locations/texas/weatherford), no one may directionally bore longitudinally or vertically with City water and sewer mains 12 inches or larger unless the Director of Utilities waives the rule in writing, so those facilities go in by open excavation. The City's mapping shows where those mains are." },
        { type: "p", text: "Away from pavement, open cut is often the simplest option. A service or conduit run across a yard or easement is ordinary [trencher](/resources/how-to-choose-a-trencher) work, as long as it stays out of protected root zones and the locates are marked." },
        { type: "p", text: "Where a street cut is allowed, cities shape how it is made. [Midlothian](/locations/texas/midlothian) wants street cuts perpendicular, requires full-panel, curb-to-curb repair for other cuts, and won't let crews open more trench in the right-of-way than they can backfill before sunset. [Grand Prairie](/locations/texas/grand-prairie) doesn't let street cuts stay open overnight without approval." },
      ],
      sources: [citySources.weatherfordRow, citySources.midlothianRow, citySources.grandPrairieFranchisePermit],
    },
    {
      id: "find-what-you-cross",
      heading: "Find Every Line You Will Cross",
      blocks: [
        { type: "p", text: "A bore can't be watched as it advances, so the lines it crosses are exposed first. Texas law requires notice to a one-call center at least 48 hours before excavating, not counting weekends and holidays. Under OSHA 29 CFR 1926.651(b), the estimated location of underground installations is determined before excavation, and once excavation approaches them, their exact location is found by safe and acceptable means." },
        { type: "p", text: "Some cities locate their own lines outside Texas811: [Colleyville](/locations/texas/colleyville) and [Prosper](/locations/texas/prosper) for City water and sewer, [University Park](/locations/texas/university-park) for water, sewer, traffic signal and fiber, and the Benbrook Water Authority in [Benbrook](/locations/texas/benbrook). City potholing rules go further:" },
        {
          type: "list",
          items: [
            "Greenville: a test hole at every City water, sanitary sewer and storm main and lateral the bore crosses, with at least 36 inches of separation; a bore within 10 feet of a parallel City line needs that line located at intervals.",
            "Grapevine: City water, wastewater, drainage and telecom lines potholed at 100-foot intervals and at each crossing, with the contractor supplying the potholing equipment.",
            "Prosper: pothole all gas crossings and water lines 16 inches and larger before boring, where the inspector can see them.",
            "Garland and Mesquite: confirm each line's horizontal and vertical location before excavating or boring; Garland names potholing or hand digging.",
            "Benbrook: new franchise utilities go at least 2 feet below existing public utilities, which only works if those depths are known.",
          ],
        },
        { type: "p", text: "Potholing is mini excavator or vacuum excavation work, so plan it into the schedule before the bore crew arrives. Our [utility locates guide](/resources/utility-locates-before-digging) covers the 811 process in more detail." },
      ],
      sources: [citySources.utilitiesCode251, citySources.texas811, sources.osha651, citySources.greenvilleRowPolicy, citySources.grapevineRowNotes, citySources.prosperRowPrecon, citySources.garlandRowDirectives, citySources.mesquiteRow, citySources.benbrookRowPermit],
    },
    {
      id: "pits-tracking-tools",
      heading: "Bore Pits, Tracking and Tools",
      blocks: [
        { type: "p", text: "Pits are where a bore touches the surface, and that is where most city rules land." },
        {
          type: "list",
          items: [
            "Setbacks: Greenville keeps bore pits at least 5 feet from the roadway so curb, gutter and shoulder aren't undermined.",
            "Backfill timing: Greenville backfills pits and test holes immediately after use, and University Park backfills bore pits, potholes and trenches in the right-of-way daily.",
            "Open time: Grand Prairie requires bore pits to be fenced and closed within 48 hours.",
            "Depth: bores under streets and fire lanes in Prosper are at least 36 inches deep, and Duncanville puts bores at least 36 inches below top of curb.",
            "Tracking: in Greenville, University Park and Weatherford, the bore gets a paint mark at each stem and its depth at least every other stem as it progresses.",
            "Voids and damage checks: Greenville pressure grouts voids for the full bore length and can require a camera run of sewer or storm lines within 3 feet of a bore.",
          ],
        },
        { type: "p", text: "Tool limits matter when picking equipment. Greenville bans missiles and jetting, Grapevine and Prosper prohibit missiles, and Duncanville prohibits missile or similar impact boring. Timing rules also apply to bores specifically: Grand Prairie allows no boring of any type on Fridays, University Park limits directional boring to weekdays from 7 a.m. to 6 p.m. unless approved, and Greenville stops boring within 10 feet of a City main by noon Friday." },
      ],
      sources: [citySources.greenvilleRowPolicy, citySources.upRowCode, citySources.grandPrairieFranchisePermit, citySources.prosperRowPrecon, citySources.duncanvilleRowInspections, citySources.weatherfordRow, citySources.grapevineRowNotes],
    },
    {
      id: "restoring-an-open-cut",
      heading: "Restoring an Open Cut",
      blocks: [
        { type: "p", text: "An approved cut is only finished when the city accepts the repair. In [Benbrook](/locations/texas/benbrook), the cut and repair follow Items 402 and 504 of the NCTCOG Standard Specifications for Public Works Construction once the Public Services Inspector authorizes the work. Midlothian compacts backfill to 95 percent of standard Proctor and wants final pavement repairs within 7 days on major thoroughfares and 30 days on residential streets, with a two-year warranty. Cleburne's right-of-way work carries a two-year maintenance period." },
        { type: "p", text: "Density testing is common. University Park's ROW permit has the contractor verify that backfill densities were met, and McKinney compacts right-of-way backfill in lifts of 8 inches or less to at least 95 percent of Standard Proctor. Our [compaction guide](/resources/choosing-compaction-equipment) covers matching the compactor to the lift, and the [concrete equipment guide](/resources/choosing-concrete-equipment) covers saws and pavement repair." },
      ],
      sources: [citySources.benbrookDesignStandards, citySources.midlothianRow, citySources.cleburneRowCode, citySources.upRowPermit, citySources.mckinneyRowManual],
    },
    {
      id: "trees-and-yards",
      heading: "Yards, Easements and Tree Roots",
      blocks: [
        { type: "p", text: "Tree rules often decide the method on residential lots. Colleyville sizes a preserved tree's critical root zone at one foot of radius per inch of trunk diameter, bars digging inside it, and bores utilities underneath unless an alternative is pre-approved. McKinney fences protected trees 12 inches outside the drip line with no equipment or materials inside, and Southlake requires drip-line fencing before grading or construction begins." },
        { type: "p", text: "In practice that means routing a trencher around fenced zones, keeping mini excavators and loaders outside them, and setting bore pits beyond the fence when a line has to pass under a tree." },
      ],
      sources: [citySources.colleyvilleForestry, citySources.mckinneyRowManual, citySources.southlakeCommercialGuidelines],
    },
    {
      id: "before-you-rent",
      heading: "Before You Rent",
      blocks: [
        {
          type: "list",
          items: [
            "Read the city's right-of-way rules for bore requirements, banned tools, depth minimums and Friday or holiday limits.",
            "Mark the route and request locates from Texas811 and from any city or water authority that locates its own lines.",
            "List every crossing and plan a pothole or test hole at each one the city requires.",
            "Size the mini excavator for the pits and potholes, and add a compactor for daily or immediate backfill.",
            "If a cut is allowed, line up the saw, the backfill compaction and the restoration the city will inspect.",
            "Check the lane closure window, since a bore pit or cut in the street needs traffic control. See our [lane closure guide](/resources/lane-closures-and-traffic-control).",
          ],
        },
      ],
    },
  ],
  faqs: [
    { question: "Do I have to bore under a driveway in DFW?", answer: "Often, if it is concrete. Greenville, Cleburne and McKinney require concrete driveways and streets to be bored, and University Park's policy is not to cut streets or sidewalks. Check the rules for the city you are working in." },
    { question: "What equipment does a bore need besides the drill?", answer: "A mini excavator for the entry and exit pits and any potholes, a compactor to backfill the pits, and locating equipment to track the bore head. Some cities also require marks at every stem." },
    { question: "Can I use a missile to bore under a sidewalk?", answer: "Not everywhere. Greenville bans missiles and jetting, Grapevine and Prosper prohibit missiles, and Duncanville prohibits missile or similar impact boring." },
    { question: "Why do cities require potholing before a bore?", answer: "A bore can't be seen as it advances, so the lines it crosses are exposed first to confirm their location and depth. OSHA also requires the exact location of underground installations once excavation approaches them." },
  ],
  relatedEquipment: [
    { slug: "mini-excavator-rental", reason: "Bore pits, potholes and test holes at each crossing." },
    { slug: "trencher-rental", reason: "Open-cut runs in yards and easements where cutting is allowed." },
    { slug: "concrete-equipment-rental", reason: "Saw cuts and pavement repair when a city approves an open cut." },
    { slug: "compactor-rental", reason: "Backfilling bore pits and open-cut trenches in lifts." },
  ],
  relatedGuides: ["utility-locates-before-digging", "how-to-choose-a-trencher", "lane-closures-and-traffic-control"],
};

export const laneClosureGuide: Guide = {
  slug: "lane-closures-and-traffic-control",
  title: "Lane Closures and Traffic Control for Equipment Work in the Street",
  shortTitle: "Lane Closures and Traffic Control",
  metaTitle: "Lane Closures and Traffic Control for Street Work",
  metaDescription:
    "How Texas MUTCD Part 6 and DFW city rules shape a lane closure for equipment work: traffic control plans, taper lengths, closure windows, pedestrians and flaggers.",
  summary:
    "What a traffic control plan covers, how long tapers run, when DFW cities allow closures, and the apparel and flagger rules for street work.",
  intro: [
    "Any rental that works in or beside a street, from a mini excavator on a bore pit to a boom lift on a storefront, needs a plan for traffic. In Texas, the rules come from Part 6 of the Texas Manual on Uniform Traffic Control Devices (TMUTCD), which OSHA also points to for signs, devices and flaggers on construction sites.",
    "On top of that, cities set their own permit steps and closure windows. This guide explains the parts of Part 6 that shape an equipment job, compares closure rules across DFW cities, and lists what to settle before the machine is delivered. It is a planning overview, not a substitute for a site-specific plan.",
  ],
  heroImage: {
    src: "/images/resources/lane-closures-and-traffic-control.webp",
    alt: "Cones and a trailer-mounted arrow board closing one lane beside a skid steer working at a curb on a suburban arterial",
  },
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  keyTakeaways: [
    "OSHA requires construction traffic control signs and devices, and flagging, to follow Part VI of the MUTCD; in Texas that is TMUTCD Part 6. The 2025 TMUTCD Revision 1 took effect Nov. 18, 2026.",
    "A merging taper at 35 mph with a 12-foot offset is at least 245 feet under Table 6B-4A; at 45 mph it is 540 feet.",
    "City windows differ: Sachse, University Park, Frisco and Richardson allow closures from 9 a.m. to 3:30 p.m., Southlake from 9 a.m. to 3 p.m., and Greenville and McKinney cap major-thoroughfare closures at two hours per daylight period.",
    "Workers in a temporary traffic control zone wear Class 2 or 3 high-visibility apparel, and Class 3 is recommended for flaggers at night.",
  ],
  sections: [
    {
      id: "which-rules-apply",
      heading: "Which Rules Apply",
      blocks: [
        { type: "p", text: "OSHA's construction standards tie street work to the MUTCD. Under 29 CFR 1926.200(g)(2), construction traffic control signs and devices conform to Part VI of the MUTCD, and under 1926.201(a), flagging signals and flagger garments follow Part VI as well. In excavations, 1926.651(d) requires employees exposed to public vehicular traffic to wear warning vests or other high-visibility garments." },
        { type: "p", text: "Texas publishes its own version. TxDOT says the 2025 TMUTCD Revision 1 became effective on Nov. 18, 2026, and stays in force until a new edition is adopted. City permits then layer on their own requirements: who prepares the plan, how far ahead it is due, and which hours a lane may be closed." },
      ],
      sources: [sources.osha200, sources.osha201, sources.osha651, sources.txdotTmutcd],
    },
    {
      id: "traffic-control-plans",
      heading: "The Traffic Control Plan",
      blocks: [
        { type: "p", text: "TMUTCD Section 6B.01 describes a temporary traffic control (TTC) plan as the measures used to move road users through a work zone. Plans range from detailed drawings to references to the manual's typical applications, and the level of detail depends on how complex the situation is. The manual recommends a plan for any planned activity that affects road users, including minor maintenance and utility work, prepared by people trained in TTC principles." },
        { type: "p", text: "DFW cities often ask for more than a typical drawing:" },
        {
          type: "list",
          items: [
            "[Greenville](/locations/texas/greenville): a closure permit application at least five days ahead, with a barricading layout and a traffic control plan sealed by a professional engineer.",
            "[Sachse](/locations/texas/sachse): a site-specific plan sealed by a Texas professional engineer at least 10 business days before work on a City street.",
            "[Cedar Hill](/locations/texas/cedar-hill) and [DeSoto](/locations/texas/desoto): plans signed and sealed by a Texas professional engineer with the ROW application.",
            "[Plano](/locations/texas/plano): a plan when work is within 12 inches of a sidewalk, 2 feet of a road posted 40 mph or less or 6 feet of a faster road, or when it detours traffic.",
            "[Lancaster](/locations/texas/lancaster): a TMUTCD plan when working closer than 36 inches to the edge of pavement or back of curb.",
            "[Weatherford](/locations/texas/weatherford): an approved TMUTCD plan for work that blocks a street, alley or sidewalk for more than two hours.",
          ],
        },
      ],
      sources: [sources.tmutcdPart6, citySources.greenvilleStreetClosings, citySources.sachseConstructionDetails, citySources.cedarHillPreCon, citySources.desotoRowApplication, citySources.planoTcp, citySources.lancasterRowInfo, citySources.weatherfordRow],
    },
    {
      id: "zone-and-tapers",
      heading: "Zone Areas and Taper Lengths",
      blocks: [
        { type: "p", text: "Part 6 divides a work zone into four areas: an advance warning area that tells drivers what is ahead, a transition area where tapers move traffic out of its normal path, the activity area where the work, equipment and buffer space sit, and a termination area that returns traffic to normal. The equipment's footprint, with its swing radius and any outriggers, has to fit in the activity area." },
        {
          type: "table",
          caption: "Taper types (TMUTCD Table 6B-3)",
          columns: ["Taper", "Length"],
          rows: [
            ["Merging taper", "At least L"],
            ["Shifting taper", "At least 0.5 L"],
            ["Shoulder taper", "At least 0.33 L"],
            ["One-lane, two-way traffic taper", "50 ft minimum, 100 ft maximum"],
            ["Downstream taper", "50 ft minimum, 100 ft maximum"],
          ],
        },
        {
          type: "table",
          caption: "Merging taper lengths and device spacing at urban speeds (TMUTCD Table 6B-4A)",
          columns: ["Posted speed", "10 ft offset", "11 ft offset", "12 ft offset", "Spacing on taper", "Spacing on tangent"],
          rows: [
            ["30 mph", "150 ft", "165 ft", "180 ft", "30 ft", "60 ft"],
            ["35 mph", "205 ft", "225 ft", "245 ft", "35 ft", "70 ft"],
            ["40 mph", "265 ft", "295 ft", "320 ft", "40 ft", "80 ft"],
            ["45 mph", "450 ft", "495 ft", "540 ft", "45 ft", "90 ft"],
          ],
          note: "L = WS²/60 at 40 mph and below and L = WS at 45 mph and above, where W is the offset width in feet and S is the posted speed in mph. Spacings are suggested maximums for channelizing devices; taper lengths are rounded.",
        },
        { type: "p", text: "The jump at 45 mph matters on suburban arterials. Closing a 12-foot lane on a 45 mph road takes a 540-foot merging taper before the work space, which can be longer than the work itself, so sidewalk access, driveways and side streets inside that distance need to be part of the plan." },
      ],
      sources: [sources.tmutcdPart6],
    },
    {
      id: "work-duration",
      heading: "Work Duration Changes the Setup",
      blocks: [
        { type: "p", text: "Section 6N.01 sorts work into five durations, and the category drives which devices are used." },
        {
          type: "list",
          items: [
            "Long-term stationary: more than 3 days at a location. Retroreflective or illuminated devices are required because the zone stays up overnight.",
            "Intermediate-term stationary: more than one daylight period up to 3 days, or night work lasting more than an hour. Retroreflective or illuminated devices are required here too.",
            "Short-term stationary: daytime work at one location for more than an hour within a single daylight period. The manual notes that most maintenance and utility operations fall here.",
            "Short duration: work at a location for up to an hour.",
            "Mobile: work that moves continuously or stops for up to about 15 minutes.",
          ],
        },
        { type: "p", text: "A one-day service repair with a mini excavator is usually short-term stationary. A bore pit left overnight, or a trench that stays open for a week, moves into the longer categories, along with the devices, lighting and plates or fencing the city requires for open excavations." },
      ],
      sources: [sources.tmutcdPart6],
    },
    {
      id: "city-closure-windows",
      heading: "City Closure Windows",
      blocks: [
        { type: "p", text: "Most DFW cities keep closures out of the morning and evening peaks, and some add school-zone and Friday limits. Book deliveries and pickups inside the window, since a lowboy unloading in a live lane is part of the closure." },
        {
          type: "table",
          caption: "Lane closure windows in DFW right-of-way rules",
          columns: ["City", "Closure window", "Other limits"],
          rows: [
            ["[Sachse](/locations/texas/sachse)", "9 a.m. to 3:30 p.m. weekdays", "Not during school zone times; arrow boards for arterial closures into the night"],
            ["[University Park](/locations/texas/university-park)", "9 a.m. to 3:30 p.m. on major thoroughfares", "Arrow boards and 36-inch cones"],
            ["[Frisco](/locations/texas/frisco)", "9 a.m. to 3:30 p.m. weekdays", "Request 48 hours ahead; 24 hours' notice to police and fire"],
            ["[Richardson](/locations/texas/richardson)", "9 a.m. to 3:30 p.m.", "Detailed TMUTCD plan for lane or sidewalk closures"],
            ["[Coppell](/locations/texas/coppell)", "9:30 a.m. to 3:30 p.m.", "Flashing arrow board"],
            ["[Southlake](/locations/texas/southlake)", "9 a.m. to 3 p.m.", "At least two business days' notice"],
            ["[Plano](/locations/texas/plano)", "9 a.m. to 4 p.m.", "Contact Public Works 48 hours ahead"],
            ["[Weatherford](/locations/texas/weatherford)", "9 a.m. to 6 p.m. on major thoroughfares", "May need arrow boards"],
            ["[Bedford](/locations/texas/bedford)", "After 8:30 a.m., before 4 p.m. on major thoroughfares", "No longer than four hours unless the permit says otherwise"],
            ["[Mesquite](/locations/texas/mesquite)", "8:30 a.m. to 4 p.m. on major thoroughfares", "Unless the City approves otherwise"],
            ["[Garland](/locations/texas/garland)", "After 8 a.m., before 4 p.m. off residential streets", "None in school zones; closures end at noon Friday"],
            ["[Midlothian](/locations/texas/midlothian)", "Not 6:30 to 9 a.m. or 3:30 to 7 p.m. weekdays on thoroughfares", "Every roadway reopens by sunset"],
            ["[Greenville](/locations/texas/greenville) and [McKinney](/locations/texas/mckinney)", "Two hours per daylight period on major thoroughfares", "No interference near schools 6 to 9 a.m. and 3 to 6 p.m. on school days"],
          ],
          note: "Summarized from each city's rules as cited on its city page. Most windows can be changed only with the city's written approval.",
        },
      ],
      sources: [citySources.sachseConstructionDetails, citySources.upRowCode, citySources.friscoGeneralNotes, citySources.friscoRowOrdinance, citySources.richardsonRow, citySources.coppellRowPermit, citySources.southlakeRowPermit, citySources.planoTcp, citySources.weatherfordRow, citySources.bedfordRowOrdinance, citySources.mesquiteRow, citySources.garlandRowChecklist, citySources.midlothianRow, citySources.greenvilleRowPolicy, citySources.mckinneyRowManual],
    },
    {
      id: "pedestrians",
      heading: "Sidewalks and Pedestrians",
      blocks: [
        { type: "p", text: "Section 6C.02 requires adequate pedestrian access and walkways whenever a TTC zone affects pedestrian movement, and recommends advising users before a sidewalk closes. Pedestrians shouldn't be routed into conflicts with vehicles, equipment or the work itself, and the alternate path should replicate the existing sidewalk as closely as practical. For short work that crews attend, pedestrians may be held briefly while equipment moves out of the way." },
        { type: "p", text: "Cities add their own limits. Sachse requires developments within half a mile of a school to build temporary sidewalks connecting to the school site, Plano requires a plan for work within 12 inches of a sidewalk, and University Park bars construction fences from public walks." },
      ],
      sources: [sources.tmutcdPart6, citySources.sachseConstructionDetails, citySources.planoTcp, citySources.upJobSite],
    },
    {
      id: "staging",
      heading: "Equipment and Materials in the Street",
      blocks: [
        { type: "p", text: "Where the machine and its spoil sit is part of traffic control. Greenville can require equipment, materials and dirt to stay out of traffic lanes and excavations to be covered or filled during peak periods or at night. Sachse doesn't allow stockpiling or staging in the right-of-way without authorization, University Park bars deliveries that block lanes or alleys, and Duncanville keeps dirt and debris off traveled lanes and hauls excavated material away the same day." },
        { type: "p", text: "Plan the footprint of the rental itself. A [boom lift](/equipment/boom-lift-rental) with its outriggers or a [mini excavator](/equipment/mini-excavator-rental) with its tail swing needs room inside the activity area, and a [skid steer](/equipment/skid-steer-rental) moving spoil adds trips across the buffer." },
      ],
      sources: [citySources.greenvilleStreetClosings, citySources.sachseConstructionDetails, citySources.upJobSite, citySources.duncanvilleRowInspections],
    },
    {
      id: "apparel-and-flaggers",
      heading: "High-Visibility Apparel and Flaggers",
      blocks: [
        { type: "p", text: "Under Section 6C.05, all workers within the right-of-way who are inside the TTC zone wear high-visibility apparel meeting Performance Class 2 or 3 of ANSI/ISEA 107-2015, day or night, with the class chosen by a person the employer makes responsible for worker safety. For flaggers working at night, the manual recommends Class 3." },
        { type: "p", text: "Section 6D.01 recommends that flaggers be trained in traffic control and public contact, and be able to communicate clearly, move quickly out of danger, control paddles and flags, apply traffic control practices under stress, and warn workers of dangerous traffic in time. The STOP/SLOW paddle is the preferred hand-signaling device." },
      ],
      sources: [sources.tmutcdPart6, sources.osha201],
    },
    {
      id: "before-you-rent",
      heading: "Before You Rent",
      blocks: [
        {
          type: "list",
          items: [
            "Confirm the posted speed and lane width, then size the taper and device spacing from Table 6B-4A.",
            "Find out who must prepare the plan, how far ahead it is due, and whether it needs a professional engineer's seal.",
            "Schedule delivery, work and pickup inside the city's closure window, with school-zone and Friday limits in mind.",
            "Decide the work duration category and whether the zone stays up overnight.",
            "Plan the pedestrian route and where spoil and materials will sit off the traveled lanes.",
            "Line up arrow boards, cones, barricades and apparel, along with trained flaggers if the plan uses them.",
          ],
        },
        { type: "p", text: "For street crossings, our [boring vs open cut guide](/resources/boring-vs-open-cut) covers how the method changes the work zone." },
      ],
    },
  ],
  faqs: [
    { question: "How long is a taper for a lane closure on a 40 mph street?", answer: "Under TMUTCD Table 6B-4A, a merging taper on a 40 mph road is 265, 295 or 320 feet for a 10, 11 or 12-foot offset, with channelizing devices about 40 feet apart on the taper." },
    { question: "When can I close a lane in DFW?", answer: "It depends on the city. Sachse, University Park, Frisco and Richardson allow 9 a.m. to 3:30 p.m., Southlake 9 a.m. to 3 p.m. and Plano 9 a.m. to 4 p.m.; Greenville and McKinney cap major-thoroughfare closures at two hours." },
    { question: "Does a traffic control plan need an engineer's seal?", answer: "Some cities require it. Greenville, Sachse, Cedar Hill and DeSoto ask for plans sealed by a professional engineer, while others accept plans based on TMUTCD typical applications." },
    { question: "What vest class do street crews need in Texas?", answer: "TMUTCD Section 6C.05 requires Class 2 or 3 high-visibility apparel for workers in the right-of-way inside the work zone, and recommends Class 3 for flaggers at night." },
  ],
  relatedEquipment: [
    { slug: "mini-excavator-rental", reason: "Pits and service repairs that fit a single closure window." },
    { slug: "skid-steer-rental", reason: "Moving spoil and materials off the traveled lanes." },
    { slug: "concrete-equipment-rental", reason: "Street and curb repairs that need a lane closed while they cure." },
    { slug: "boom-lift-rental", reason: "Work at height over a sidewalk or travel lane." },
  ],
  relatedGuides: ["boring-vs-open-cut", "utility-locates-before-digging", "trench-safety-basics"],
};

export const skidSteerSizeGuide: Guide = {
  slug: "what-size-skid-steer-do-i-need",
  title: "What Size Skid Steer Do I Need? Capacity, Width, Lift Height and Flow",
  shortTitle: "What Size Skid Steer Do I Need?",
  metaTitle: "What Size Skid Steer Do I Need?",
  metaDescription:
    "How to size a skid steer or compact track loader for the job: rated operating capacity, machine width, hinge pin height, reach, hydraulic flow and hauling weight.",
  summary:
    "The five numbers that decide skid steer size, with published Bobcat figures from the small S510 to the T76 track loader.",
  intro: [
    "Rental counters usually sort skid steers into small, medium and large frames, but the size class only matters because of what comes with it: how much the machine can carry, how narrow a gap it fits through, how high it dumps, how much oil it sends to an attachment and how heavy it is to haul.",
    "This guide walks through those numbers using one manufacturer's published specs so the comparisons stay on the same basis. Bobcat is used as the example because it publishes all of the figures below for each model; other brands list similar numbers, and the machine your rental company has may differ. Prices and availability vary by provider and aren't covered here.",
  ],
  heroImage: {
    src: "/images/resources/what-size-skid-steer-do-i-need.webp",
    alt: "Wheeled skid steer with pallet forks next to a compact track loader with a bucket on a graded residential lot",
  },
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  keyTakeaways: [
    "Size to the heaviest load you'll carry: Bobcat's published rated operating capacity runs from 1,876 lb on the S510 to 3,350 lb on the S770.",
    "Width decides access. The S510 and S590 are 64.7 inches wide, and the S650 and S770 are 72.1 inches, before the bucket is counted.",
    "Hinge pin height and reach at full height decide whether a loader can dump into a truck or hopper; a vertical lift path adds reach at the top.",
    "Attachments set the hydraulic minimum. Of the models compared here, only the S510 has no high-flow option listed.",
  ],
  sections: [
    {
      id: "five-numbers",
      heading: "The Five Numbers That Decide Size",
      blocks: [
        { type: "p", text: "Every skid steer and compact track loader spec sheet lists the same handful of figures. Read them in this order and the size usually picks itself." },
        {
          type: "list",
          items: [
            "Rated operating capacity (ROC): the heaviest load the machine is rated to carry in normal work.",
            "Overall width, with and without the bucket: what fits through a gate, between houses or down a side yard.",
            "Height to hinge pin and reach at maximum height: whether it can dump over a truck side or into a hopper.",
            "Auxiliary hydraulic flow, standard and high flow: which attachments it can run at full speed.",
            "Operating weight: what the trailer and tow vehicle have to carry, and how hard the machine is on finished surfaces.",
          ],
        },
        { type: "p", text: "Horsepower and turning radius matter too, but they mostly follow frame size. A machine that is right on the five numbers above is usually right on the rest." },
      ],
      sources: [sources.bobcatS510, sources.bobcatS590, sources.bobcatS650, sources.bobcatS770, sources.bobcatT66, sources.bobcatT76],
    },
    {
      id: "published-specs",
      heading: "Published Specs Across the Size Range",
      blocks: [
        { type: "p", text: "The table lists Bobcat's published figures for four skid steers and two compact track loaders, small frame to large. Read across a row to see how one machine changes as you move up a size." },
        {
          type: "table",
          caption: "Bobcat loader specifications as published (checked December 2026)",
          columns: ["Model", "Rated operating capacity", "Operating weight", "Width (without / with bucket)", "Height to hinge pin", "Aux flow (standard / high)"],
          rows: [
            ["S510 skid steer", "1,876 lb", "6,208 lb", "64.7 in / 68 in", "114.5 in", "17.1 gpm / none listed"],
            ["S590 skid steer", "2,000 lb", "6,649 lb", "64.7 in / 68 in", "119 in", "17.1 / 26.7 gpm"],
            ["S650 skid steer", "2,690 lb", "7,901 lb", "72.1 in / 74 in", "124 in", "23 / 30.5 gpm"],
            ["S770 skid steer", "3,350 lb", "9,154 lb", "72.1 in / 74 in", "132 in", "23 / 36.6 gpm"],
            ["T66 track loader", "2,450 lb", "8,840 lb", "67 in", "120 in", "17.6 / 26.9 gpm"],
            ["T76 track loader", "2,900 lb", "9,592 lb", "73.5 in", "128.3 in", "23.3 / 30.3 gpm"],
          ],
          note: "Figures are Bobcat's published specifications for the standard configuration; options, tires, tracks and attachments change them. Confirm the exact machine with the rental company.",
        },
        { type: "p", text: "Moving from the S510 to the S770 adds about 79 percent more rated capacity and about 2,950 lb of machine weight, and the frame gets 7.4 inches wider. That trade between capacity, weight and width runs through the whole size decision." },
      ],
      sources: [sources.bobcatS510, sources.bobcatS590, sources.bobcatS650, sources.bobcatS770, sources.bobcatT66, sources.bobcatT76],
    },
    {
      id: "capacity",
      heading: "Sizing to the Load",
      blocks: [
        { type: "p", text: "Start with the heaviest thing the machine will carry: a pallet of sod or block, a full bucket of wet fill, a pipe section or an attachment that is itself heavy. Compare that weight with the rated operating capacity, not the tipping load." },
        { type: "p", text: "Check which basis the capacity is published on. For the S590, S650 and S770, Bobcat's rated capacity is exactly half the published tipping load. For the T66 track loader it is 35 percent: 2,450 lb against a 7,000 lb tipping load. A track loader can have a much higher tipping load than a skid steer and still carry a similar rated load. The [skid steer vs mini excavator guide](/resources/skid-steer-vs-mini-excavator) explains the two ratings in more detail." },
        { type: "p", text: "Counterweights can change the number. Bobcat lists the T76 at 2,900 lb of rated capacity, 3,025 lb with a 200 lb counterweight kit and 3,100 lb with a 300 lb kit, so ask how a rental machine is set up before you plan a lift close to its limit." },
        { type: "p", text: "Remember that the rating is for a load at the bucket or forks as specified. A long attachment, a load carried high or a load hanging off the front of the forks all work against it. The operator's manual spells out those limits for the configuration you have." },
      ],
      sources: [sources.bobcatS590, sources.bobcatS650, sources.bobcatS770, sources.bobcatT66, sources.bobcatT76],
    },
    {
      id: "width-and-access",
      heading: "Width and Access",
      blocks: [
        { type: "p", text: "On residential and infill work, the narrowest opening often decides the machine before capacity does. Measure the gate, side yard or gap between a fence and a house wall, and compare it with the width including the bucket or attachment, since the bucket is usually the widest part." },
        { type: "p", text: "In Bobcat's lineup the step is large: the S510 and S590 measure 64.7 inches without a bucket and 68 inches with one, while the S650 and S770 are 72.1 inches and 74 inches. The T66 track loader is 67 inches wide and the T76 73.5 inches. Leave room for the operator to steer, and remember that a fence post or downspout can be the real limit." },
        { type: "p", text: "Turning room matters on tight lots. Bobcat lists turning radii from 65.4 inches on the S590 to 85.3 inches on the T76. A skid steer turns by skidding, which tears turf and scuffs pavement, so plan mats or a turning area where the finished surface matters." },
      ],
      sources: [sources.bobcatS510, sources.bobcatS590, sources.bobcatS650, sources.bobcatS770, sources.bobcatT66, sources.bobcatT76],
    },
    {
      id: "lift-height",
      heading: "Lift Height and Reach: Loading Trucks and Hoppers",
      blocks: [
        { type: "p", text: "If the loader will fill dump trucks, roll-off containers or a hopper, compare the height to the hinge pin with the side height you need to clear, then check the reach at maximum height to see whether the load will land in the middle of the bed or on the near rail." },
        { type: "p", text: "Bobcat's hinge pin heights run from 114.5 inches on the S510 to 132 inches on the S770. Reach at full height varies more. The S510 lists 17 inches, while the S590, which Bobcat describes as having a vertical lift path that raises loads straight up for more reach at full height, lists 32.2 inches. The S650 and S770 list just over 33 inches, and the T66 and T76 a little over 36 inches." },
        { type: "p", text: "For grading, digging out footings and moving material along the ground, lift height matters much less. A smaller frame with less reach can be the better choice there because it is lighter and fits more places." },
      ],
      sources: [sources.bobcatS510, sources.bobcatS590, sources.bobcatS650, sources.bobcatS770, sources.bobcatT66, sources.bobcatT76],
    },
    {
      id: "hydraulic-flow",
      heading: "Hydraulic Flow for Attachments",
      blocks: [
        { type: "p", text: "Buckets and pallet forks need no hydraulic flow. Augers, breakers, trenchers, cold planers, brush cutters and similar attachments do, and each attachment maker publishes the flow range it needs. A machine below that range runs the tool slowly or not at all." },
        { type: "p", text: "Standard auxiliary flow on the models above runs from 17.1 gallons per minute on the S510 and S590 to 23.3 on the T76. High-flow options reach 26.7 gallons per minute on the S590 and 36.6 on the S770. No high-flow option is listed for the S510." },
        { type: "p", text: "Rent the machine and attachment together where you can, and ask the rental company to confirm that the pair matches. For dedicated trenching, compare the attachment with a walk-behind or ride-on machine in the [trencher guide](/resources/how-to-choose-a-trencher)." },
      ],
      sources: [sources.bobcatS510, sources.bobcatS590, sources.bobcatS650, sources.bobcatS770, sources.bobcatT66, sources.bobcatT76],
    },
    {
      id: "wheels-or-tracks",
      heading: "Wheels or Tracks",
      blocks: [
        { type: "p", text: "A compact track loader does the same work as a skid steer on rubber tracks. Bobcat lists ground pressure of 5.6 psi for the T66 and 5.8 psi for the T76 on standard tracks, figures that come from spreading the machine's weight over the track footprint." },
        { type: "p", text: "That matters on North Texas clay. Houston Black, the Texas state soil, is very hard when dry and sticky when wet, and a wheeled machine can bog or rut it after rain where a track loader keeps working. On pavement, finished concrete and dry pads, wheels are usually faster, cheaper to run and easier on the surface during turns." },
        { type: "p", text: "Several DFW cities write soil moisture into their earthwork rules. [Forney](/locations/texas/forney) compacts embankment at 2 percent or more above optimum moisture, and [Ennis](/locations/texas/ennis) keeps lime-treated subgrade moist for four days before it is remixed. A machine that has to work on ground kept wet on purpose is a good candidate for tracks." },
      ],
      sources: [sources.bobcatT66, sources.bobcatT76, shared.usdaHoustonBlack, citySources.forneyEds, citySources.ennisDesignStandards],
    },
    {
      id: "hauling",
      heading: "Weight and Hauling",
      blocks: [
        { type: "p", text: "Operating weight runs from about 6,200 lb for the S510 to almost 9,600 lb for the T76 in the table above, before attachments. Check that the trailer, hitch and tow vehicle are rated for the machine plus the attachment, or ask the rental company to deliver." },
        { type: "p", text: "Weight also matters where the machine drives. A heavier loader on a new driveway, sidewalk or curb can crack it, and city right-of-way rules usually make the contractor responsible for restoring damage. Plan mats or a path that avoids finished flatwork." },
      ],
      sources: [sources.bobcatS510, sources.bobcatT76, sources.txdmvSize],
    },
    {
      id: "matching-jobs",
      heading: "Matching Size to Common Jobs",
      blocks: [
        { type: "p", text: "The table pairs common rental jobs with the number that usually decides the size. Local rules can add to it." },
        {
          type: "table",
          caption: "Which spec decides the machine",
          columns: ["Job", "Number that usually decides", "Local example"],
          rows: [
            ["Backyard or side-yard work", "Width with bucket", "Utility easements behind fences, as in [Murphy](/locations/texas/murphy)"],
            ["Spreading topsoil and finish grading", "Width and ground pressure", "[Forney](/locations/texas/forney) requires topsoil spread back at least 6 inches deep on lots, parkways and medians"],
            ["Placing street base", "Capacity and tracks on wet ground", "[Ennis](/locations/texas/ennis) residential streets use at least 8 inches of flexible base"],
            ["Loading trucks with spoil or broken pavement", "Hinge pin height and reach", "[Seagoville](/locations/texas/seagoville) wants broken pavement off the street within one working day"],
            ["Augers, trenchers or planers", "Auxiliary and high flow", "Match the attachment maker's flow range"],
            ["Moving pallets of block or sod", "Rated operating capacity with forks", "Check the pallet weight against the rating"],
          ],
          note: "Local requirements are summarized from each city's page and its cited sources.",
        },
        { type: "p", text: "If the job is mostly digging rather than carrying, a loader may be the wrong machine. The [wheel loader vs skid steer guide](/resources/wheel-loader-vs-skid-steer) covers larger loading jobs, and the [skid steer vs mini excavator guide](/resources/skid-steer-vs-mini-excavator) covers digging." },
      ],
      sources: [citySources.forneyEds, citySources.ennisDesignStandards, citySources.seagovilleRowTechnical],
    },
    {
      id: "before-you-rent",
      heading: "Before You Rent",
      blocks: [
        {
          type: "list",
          items: [
            "Weigh or look up the heaviest load and compare it with the rated operating capacity for the configuration you'll get.",
            "Measure the narrowest opening on the route and compare it with the width including the bucket.",
            "Check the side height of the trucks or containers you'll load.",
            "List every attachment and its required flow, and ask whether the machine has high flow.",
            "Confirm the trailer and tow vehicle ratings, or arrange delivery.",
            "Decide wheels or tracks from the ground you'll be on during the rental, not on the day you call.",
          ],
        },
        { type: "p", text: "The [equipment rental checklist](/resources/equipment-rental-checklist) covers the rest of the rental: delivery, inspection on arrival, fuel and return condition." },
      ],
    },
  ],
  faqs: [
    { question: "What size skid steer do I need for a backyard?", answer: "Usually the smallest frame that carries your heaviest load, because width is often the limit. In Bobcat's lineup the S510 and S590 are 64.7 inches wide without a bucket and 68 inches with one. Measure the gate first." },
    { question: "Is a compact track loader bigger than a skid steer?", answer: "Not necessarily. They come in similar sizes, but a track loader runs on rubber tracks with lower ground pressure, such as 5.6 psi for Bobcat's T66, and its rated capacity may be published at 35 percent of tipping load instead of 50 percent." },
    { question: "Do I need a high-flow skid steer?", answer: "Only if the attachment calls for it. Check the attachment's required flow range. Bobcat's standard flow on the models compared here runs from 17.1 to 23.3 gallons per minute, and high flow from 26.7 to 36.6." },
    { question: "Can a skid steer load a dump truck?", answer: "Many can, but compare the hinge pin height and the reach at maximum height with the truck's side height. A vertical lift path, like the one on Bobcat's S590, gives more reach at full height than the smaller S510." },
  ],
  relatedEquipment: [
    { slug: "skid-steer-rental", reason: "Wheeled loaders for grading, carrying and loading on firm ground." },
    { slug: "wheel-loader-rental", reason: "Larger loading jobs that outgrow even a large-frame skid steer." },
    { slug: "mini-excavator-rental", reason: "Digging jobs where a loader isn't the right tool." },
  ],
  relatedGuides: ["wheel-loader-vs-skid-steer", "skid-steer-vs-mini-excavator", "equipment-rental-checklist"],
};

export const powerLinesGuide: Guide = {
  slug: "working-near-overhead-power-lines",
  title: "Working Near Overhead Power Lines: The Texas 6-Foot Rule and OSHA Clearances",
  shortTitle: "Working Near Overhead Power Lines",
  metaTitle: "Working Near Overhead Power Lines in Texas",
  metaDescription:
    "Texas Health and Safety Code ch. 752 and OSHA clearance rules for lifts, telehandlers, excavators and cranes near overhead lines, with who to call and what to plan.",
  summary:
    "What Texas law and OSHA require before a boom, mast, bed or load goes up near an overhead line, and how to plan the work zone.",
  intro: [
    "Overhead lines run along most streets, alleys and property edges in North Texas, and a lot of rental equipment reaches high enough to touch them: boom and scissor lifts, telehandlers, excavator booms, dump truck beds and anything carrying a long load. Contact doesn't have to be direct; under OSHA, the clearance distances apply to any part of the equipment and the load.",
    "Two sets of rules apply on most jobs. Texas law sets a 6-foot limit and a notice process for lines over 600 volts, and OSHA sets larger clearances for equipment, with added steps for cranes and other hoisting machines. This guide summarizes both and the planning that follows from them. It doesn't replace the regulations, the line owner's instructions or your site safety plan.",
  ],
  heroImage: {
    src: "/images/resources/working-near-overhead-power-lines.webp",
    alt: "Telehandler lifting a pallet onto a new commercial building, with wooden utility poles and overhead lines along the street beyond a flagged rope line",
  },
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  keyTakeaways: [
    "Texas law bars bringing any part of a tool, machine, equipment or material within 6 feet of a line carrying more than 600 volts unless the danger is guarded against as chapter 752 prescribes.",
    "Work closer than that starts with notice to the line operator at least 48 hours ahead and an agreed arrangement such as de-energizing and grounding, relocating or raising the line, or barriers.",
    "OSHA's general equipment rule calls for at least 10 feet from lines rated 50 kV or below, more for higher voltages, and a designated observer when the operator can't easily judge clearance.",
    "Cranes and hoisting machines, including a telehandler rigged with a winch or hook, follow OSHA's crane rules: a defined work zone, a 20-foot check and specific encroachment precautions.",
  ],
  sections: [
    {
      id: "which-equipment",
      heading: "Which Rental Equipment Is at Risk",
      blocks: [
        { type: "p", text: "Any machine that raises a boom, mast, bed, platform or load can reach a line. Ground-level machines can too when they carry something long, and when they travel under a line with an attachment raised." },
        {
          type: "list",
          items: [
            "[Boom lifts](/equipment/boom-lift-rental) and [scissor lifts](/equipment/scissor-lift-rental), where the platform and the worker in it are both close to the line.",
            "[Telehandlers](/equipment/telehandler-rental) placing loads on roofs and upper floors.",
            "[Excavators](/equipment/excavator-rental) swinging along a street or alley with the boom raised.",
            "Dump trucks raising their beds, and loaders dumping into them.",
            "Any machine carrying pipe, rebar, poles or lumber that sticks up or out.",
          ],
        },
        { type: "p", text: "Which rules apply depends on the machine and how it is used. The Texas 6-foot rule covers everyone. OSHA's equipment rule in 29 CFR 1926.600 covers construction equipment in general, and its crane rules in subpart CC cover machines that hoist suspended loads." },
      ],
      sources: [shared.texasHighVoltage, sources.osha600, sources.osha1400],
    },
    {
      id: "texas-six-foot-rule",
      heading: "The Texas 6-Foot Rule",
      blocks: [
        { type: "p", text: "Texas Health and Safety Code chapter 752 applies to overhead lines carrying more than 600 volts. A line that has been de-energized and grounded, or one enclosed in rigid metal conduit, isn't treated as a high voltage overhead line under the chapter." },
        { type: "p", text: "Unless the danger is guarded against as the chapter prescribes, no one may do work that could bring a person within 6 feet of such a line, or bring any part of a tool, machine, piece of equipment or material within 6 feet. The rule covers erecting, transporting and storing structures, and operating, moving or storing equipment, supplies and materials. An employer also can't require an employee to do any of it." },
        { type: "p", text: "Breaking the rule is a criminal offense, punishable by a fine of $100 to $1,000, up to a year in jail, or both. If a violation causes contact with a line, the person or business responsible is liable to the line's owner or operator for all resulting damage. Authorized utility workers and certain others listed in the chapter are exempt." },
      ],
      sources: [shared.texasHighVoltage],
    },
    {
      id: "getting-closer",
      heading: "Getting Closer: Notice and Arrangements",
      blocks: [
        { type: "p", text: "When work has to come closer than the chapter allows, the person or business responsible for it notifies the line's operator at least 48 hours before the work begins. Work can't start until the two sides have agreed on how the line will be made safe." },
        {
          type: "list",
          items: [
            "Temporarily de-energizing and grounding the line.",
            "Temporarily relocating or raising the line.",
            "Installing temporary mechanical barriers that separate the line from the work.",
          ],
        },
        { type: "p", text: "The responsible party pays the operator's actual cost for the arrangement. The operator can require payment in advance, and it refunds any amount paid beyond the actual cost. Build the 48 hours, and the time the operator needs to schedule a crew, into the rental: an outage or line cover arranged after the lift arrives can mean days of paid idle time." },
      ],
      sources: [shared.texasHighVoltage],
    },
    {
      id: "osha-equipment-clearances",
      heading: "OSHA Clearances for Construction Equipment",
      blocks: [
        { type: "p", text: "OSHA's general rule for equipment working or being moved near power lines is in 29 CFR 1926.600(a)(6). It applies unless the lines have been de-energized and visibly grounded at the point of work, or insulating barriers not attached to the equipment are in place." },
        {
          type: "table",
          caption: "Minimum clearances under 29 CFR 1926.600(a)(6)",
          columns: ["Situation", "Line voltage", "Minimum clearance"],
          rows: [
            ["Working", "50 kV or below", "10 ft"],
            ["Working", "Over 50 kV", "10 ft plus 0.4 in for each kV over 50, or twice the length of the line insulator, but never less than 10 ft"],
            ["In transit, no load, boom lowered", "Less than 50 kV", "4 ft"],
            ["In transit, no load, boom lowered", "Over 50 kV up to 345 kV", "10 ft"],
            ["In transit, no load, boom lowered", "Up to 750 kV", "16 ft"],
          ],
          note: "Summarized from the regulation; read the full text for the conditions that apply to your equipment.",
        },
        { type: "p", text: "The same rule requires a person designated to watch clearance and give timely warning whenever it is hard for the operator to keep the clearance by sight. It also says to assume every line is energized unless the owner, or the electric utility operating it, says otherwise and the line has been visibly grounded at the site." },
        { type: "p", text: "The 10-foot OSHA distance is larger than the Texas 6-foot distance, so a job that satisfies OSHA usually satisfies the state rule as well. The reverse isn't true." },
      ],
      sources: [sources.osha600, shared.texasHighVoltage],
    },
    {
      id: "crane-rules",
      heading: "When the Crane Rules Apply",
      blocks: [
        { type: "p", text: "OSHA's crane and derrick rules in subpart CC cover power-operated equipment that hoists, lowers and horizontally moves a suspended load. That includes multi-purpose machines when they are configured to hoist and lower by a winch or hook and move a suspended load horizontally, which is how a telehandler with a jib and hook can fall under the crane rules." },
        { type: "p", text: "The scope section also lists what is excluded. Power shovels, excavators, wheel loaders, backhoes, loader backhoes and track loaders are excluded, even when used with chains, slings or other rigging to lift suspended loads. Forklifts are excluded unless they are configured to hoist and lower a suspended load by winch or hook. Excluded machines still fall under the general equipment rule and the Texas 6-foot rule." },
        { type: "p", text: "For choosing a telehandler, including attachments that turn it into a hoisting machine, see the [telehandler size guide](/resources/what-size-telehandler-do-i-need)." },
      ],
      sources: [sources.osha1400],
    },
    {
      id: "work-zone",
      heading: "Planning the Work Zone Under the Crane Rules",
      blocks: [
        { type: "p", text: "Before work starts, 29 CFR 1926.1408 has the employer identify the work zone, either by marking boundaries the operator won't cross or by treating the whole 360 degrees around the machine, out to its maximum working radius, as the zone. Then check whether any part of the equipment, load line or load could get closer than 20 feet to a power line." },
        { type: "p", text: "If it could, choose one of three options: confirm with the utility that the line is de-energized and visibly grounded at the site; keep everything at least 20 feet away; or find the line's voltage and keep everything outside the minimum approach distance in Table A. When the third option is used, the utility has to provide the voltage within two working days of a request." },
        {
          type: "table",
          caption: "Table A minimum approach distances, lines up to 350 kV (29 CFR 1926.1408)",
          columns: ["Voltage (nominal, kV, alternating current)", "Minimum clearance"],
          rows: [
            ["Up to 50", "10 ft"],
            ["Over 50 to 200", "15 ft"],
            ["Over 200 to 350", "20 ft"],
          ],
          note: "For lines over 350 kV, 29 CFR 1926.1409 applies and the 20-foot distance becomes 50 feet for lines at or below 1,000 kV.",
        },
        { type: "p", text: "Keeping out of the 20-foot zone or the Table A distance isn't left to the operator's eye. The rule requires a planning meeting with the operator and nearby workers, non-conductive tag lines if tag lines are used, and an elevated warning line, barricade or line of signs with high-visibility markings at the 20-foot or Table A distance, in view of the operator. It also requires at least one more measure: a proximity alarm, a dedicated spotter in continuous contact with the operator, a range control warning device, a range limiting device or an insulating link." },
      ],
      sources: [sources.osha1408, sources.osha1409],
    },
    {
      id: "traveling",
      heading: "Traveling Under or Near Lines",
      blocks: [
        { type: "p", text: "Moving a machine under a line with no load is its own hazard. For cranes and other equipment under the crane rules, 29 CFR 1926.1411 requires the boom or mast to be lowered enough to keep the Table T clearances, and the effects of speed and terrain to be considered so that bouncing over rough ground doesn't close the gap." },
        {
          type: "table",
          caption: "Table T clearances while traveling with no load (29 CFR 1926.1411)",
          columns: ["Voltage (nominal, kV, alternating current)", "Clearance while traveling"],
          rows: [
            ["Up to 0.75", "4 ft"],
            ["Over 0.75 to 50", "6 ft"],
            ["Over 50 to 345", "10 ft"],
            ["Over 345 to 750", "16 ft"],
            ["Over 750 to 1,000", "20 ft"],
          ],
        },
        { type: "p", text: "If any part of the equipment will get closer than 20 feet to the line while traveling, a dedicated spotter in continuous contact with the operator is required. At night or in poor visibility, the lines must be lit or otherwise identified, and a safe path of travel identified and used." },
        { type: "p", text: "On an active site, mark the travel path under lines and keep it the same for every trip. Delivery drivers unloading lifts and telehandlers need the same information as the operators who will use them." },
      ],
      sources: [sources.osha1411],
    },
    {
      id: "who-owns-the-line",
      heading: "Finding Out Who Owns the Line",
      blocks: [
        { type: "p", text: "The 48-hour notice and any outage request go to the line's owner or operator, and in North Texas that isn't always the same company from one street to the next. [Corinth](/locations/texas/corinth)'s right-of-way application lists Oncor, Coserv and Denton Municipal Electric among the utility companies an applicant may be working for, and [Weatherford](/locations/texas/weatherford) notes that electric service there may come from Weatherford Electric, Oncor or Tri-County Electric Co-op." },
        { type: "p", text: "Texas811 is the notice system for digging, not for overhead lines, so a one-call ticket doesn't arrange anything with a line overhead. Call the electric provider directly, give it the address, the equipment and how high it reaches, and ask for the line's voltage if the crane rules apply." },
      ],
      sources: [citySources.corinthRowApplication, citySources.weatherfordUtilityEmergencies, shared.texas811],
    },
    {
      id: "before-work",
      heading: "Before the Boom Goes Up",
      blocks: [
        {
          type: "list",
          items: [
            "Walk the site and the delivery route, and note every overhead line, including service drops to buildings.",
            "Treat every line as energized until its owner says otherwise and it is visibly grounded at the site.",
            "Find the line owner and, if any work will come within the Texas 6-foot distance, give at least 48 hours' notice and agree on an arrangement before starting.",
            "Pick a machine whose reach lets you keep the OSHA clearance; a longer boom set farther away can be safer than a short one set close.",
            "Mark the work zone and the travel path, and assign an observer or spotter where clearance is hard to judge.",
            "If the machine is hoisting a suspended load, follow the crane rules: work zone, 20-foot check, one of the three options and the required precautions.",
          ],
        },
        { type: "p", text: "Ground conditions affect clearance as well: a lift set up on soft clay can lean as it settles. The [boom lift guide](/resources/how-to-choose-a-boom-lift) covers ground pressure and tilt limits, and the [equipment rental checklist](/resources/equipment-rental-checklist) covers what to confirm with the rental company before delivery." },
      ],
      sources: [shared.texasHighVoltage, sources.osha600, sources.osha1408],
    },
  ],
  faqs: [
    { question: "How close can equipment get to a power line in Texas?", answer: "Texas Health and Safety Code chapter 752 bars bringing any part of equipment or material within 6 feet of a line over 600 volts unless the danger is guarded against as the chapter prescribes. OSHA's equipment rule sets at least 10 feet for lines rated 50 kV or below." },
    { question: "Who do I call to work near an overhead line?", answer: "The line's owner or operator, usually the electric provider, at least 48 hours before the work. Texas811 handles notices for digging, not overhead lines." },
    { question: "Does a telehandler count as a crane under OSHA?", answer: "It can. OSHA's crane rules cover multi-purpose machines configured to hoist and lower a suspended load by winch or hook and move it horizontally. Used only with forks, it isn't covered by those rules, though the general OSHA equipment clearances and the Texas 6-foot rule still apply." },
    { question: "Who pays to de-energize or move a line?", answer: "Under chapter 752, the person or business responsible for the work pays the line operator's actual cost. The operator can require payment in advance and refunds anything paid beyond the actual cost." },
  ],
  relatedEquipment: [
    { slug: "boom-lift-rental", reason: "Lifts with the reach to keep the required distance from a line." },
    { slug: "telehandler-rental", reason: "Placing loads near lines, with the crane rules in mind when rigged to hoist." },
    { slug: "excavator-rental", reason: "Boom swing along streets and alleys under service lines." },
    { slug: "scissor-lift-rental", reason: "Platform work under building service drops and canopies." },
  ],
  relatedGuides: ["how-to-choose-a-boom-lift", "what-size-telehandler-do-i-need", "equipment-rental-checklist"],
};

export const erosionControlGuide: Guide = {
  slug: "erosion-and-sediment-control",
  title: "Erosion and Sediment Control on Texas Jobsites: TCEQ Permit Basics and the Equipment That Does the Work",
  shortTitle: "Erosion and Sediment Control",
  metaTitle: "Erosion and Sediment Control for Texas Construction Sites",
  metaDescription:
    "When the TCEQ construction stormwater permit applies, which controls it requires, how fast disturbed ground must be stabilized, and the rental equipment used to install and maintain controls.",
  summary:
    "The TCEQ construction general permit in plain terms: site size thresholds, SWP3s and site notices, perimeter controls, stabilization deadlines, inspections, and the machines that install and maintain controls.",
  intro: [
    "Bare soil moves every time it rains, and in North Texas clay it moves as a muddy slurry that ends up in streets, inlets and creeks. Texas regulates that runoff through the TCEQ construction general permit, TXR150000, and most cities add their own erosion control rules on top.",
    "This guide covers when the state permit applies, what it asks for on site, and how equipment rentals fit in: the loaders and mini excavators that set controls, the machines that grade and compact ground for final cover, and the cleanup that keeps a site in compliance. It summarizes the permit; it doesn't replace it, your SWP3 or a city's requirements.",
  ],
  heroImage: {
    src: "/images/resources/erosion-and-sediment-control.webp",
    alt: "Compact track loader on a rock pad near a curb inlet and fabric fencing on a new subdivision lot",
  },
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  keyTakeaways: [
    "TCEQ's construction general permit covers construction that disturbs 1 acre or more, or is part of a larger common plan of development that will, and discharges stormwater to surface water in the state.",
    "Small sites (1 to under 5 acres) prepare a SWP3 and post a signed Small Construction Site Notice; primary operators of large sites (5 acres or more) also submit a notice of intent.",
    "Silt fence, vegetative buffers or equivalent controls are required on all downslope boundaries, and drainage areas with 10 or more disturbed acres need a sediment basin where feasible.",
    "Where work stops for more than 14 days, stabilization starts no later than the end of the next workday; inspections run at least every 14 days and within 24 hours after a half-inch storm.",
  ],
  sections: [
    {
      id: "when-the-permit-applies",
      heading: "When the TCEQ Permit Applies",
      blocks: [
        { type: "p", text: "TCEQ's current construction general permit, TXR150000, took effect March 5, 2023 and expires March 5, 2028. It applies to construction activities that disturb 1 acre or more, including smaller projects that are part of a larger common plan of development, when stormwater from the site reaches surface water in the state, including through a storm sewer." },
        { type: "p", text: "The permit sorts sites by the area disturbed. Small construction activity is 1 acre to less than 5 acres. Large construction activity is 5 acres or more, or part of a common plan that will disturb 5 acres or more. TCEQ held a stakeholder meeting in June 2026 on renewing the permit, so check the agency's page for the current version before a project starts." },
        { type: "p", text: "A utility line, a pad site or a single home can fall under the permit when it's part of a larger subdivision or development. The common plan, not the individual lot, sets the size." },
      ],
      sources: [shared.tceq, sources.tceqCgp],
    },
    {
      id: "small-and-large-sites",
      heading: "What Small and Large Sites Need",
      blocks: [
        {
          type: "table",
          caption: "Paperwork under TXR150000 by site size",
          columns: ["Site", "Stormwater plan", "Notice to TCEQ", "Posted on site"],
          rows: [
            ["Small, low erosion potential (1 to under 5 acres, qualifying)", "Not required if every condition is met", "None; copy of notice to the MS4 2 days ahead", "Small Construction Site Notice for low erosion potential (TCEQ-20964)"],
            ["Small (1 to under 5 acres)", "SWP3 in place before construction", "No NOI; copy of notice to the MS4 2 days ahead", "Small Construction Site Notice (TCEQ-20963), posted 2 days before work"],
            ["Large, primary operator (5 acres or more)", "SWP3 in place before construction", "NOI through TCEQ's STEERS system before work starts", "Large Construction Site Notice (TCEQ-20961)"],
            ["Large, secondary operator", "Own SWP3 or a shared one", "No NOI when a primary operator has filed", "Large Construction Site Notice for Secondary Operators (TCEQ-20962)"],
          ],
          note: "Summary only. Low erosion potential coverage and the Low Rainfall Erosivity Waiver have conditions listed in the permit.",
        },
        { type: "p", text: "The primary operator is generally whoever controls day-to-day activities needed to comply with the SWP3, often the general contractor. The secondary operator is often the owner who controls the plans and specifications. Under the permit, an operator who submits an electronic NOI is authorized once TCEQ confirms receipt; paper NOIs, allowed only with a waiver, go in at least seven days before work." },
        { type: "p", text: "The site notice goes where the public and inspectors can read it, and stays up until the site reaches final stabilization. On a linear project such as a pipeline, it moves along with the active work." },
      ],
      sources: [sources.tceqCgp, shared.tceq],
    },
    {
      id: "required-controls",
      heading: "Controls the Permit Requires",
      blocks: [
        { type: "p", text: "The SWP3 describes the controls, and the permit sets a floor for them:" },
        {
          type: "list",
          items: [
            "Silt fence, vegetative buffer strips or equivalent sediment controls on all downslope boundaries of the construction area, and on side slopes where site conditions call for them.",
            "A sediment basin or similar impoundment, where feasible, for a common drainage location serving 10 or more disturbed acres. It holds the runoff from a 2-year, 24-hour storm per disturbed acre, or 3,600 cubic feet per acre drained where that can't be calculated.",
            "Measures that minimize off-site vehicle tracking of sediment and dust.",
            "Velocity dissipation devices at discharge points and along outfall channels so flow leaving the site doesn't erode.",
            "Controls on any pumped or channeled water so dewatering doesn't carry sediment off site.",
          ],
        },
        { type: "p", text: "Concrete truck washout has its own rule. Washout water can't be discharged to surface water or a storm sewer; it goes to an area on site with structural controls such as berms, shallow pits or tanks, or to a minimally sloped area where it can soak in and filter." },
      ],
      sources: [sources.tceqCgp],
    },
    {
      id: "equipment-for-controls",
      heading: "Rental Equipment for Installing and Maintaining Controls",
      blocks: [
        { type: "p", text: "Erosion control is mostly small-machine work done early and repeated after every storm. The right rentals depend on site size and how much ground is open at once." },
        {
          type: "columns",
          columns: [
            { title: "Installing controls", items: ["[Mini excavators](/equipment/mini-excavator-rental) for sediment traps, check dams, inlet protection and trenching in silt fence where the detail calls for it", "[Skid steers and track loaders](/equipment/skid-steer-rental) for placing rock at construction entrances and spreading topsoil", "[Trenchers](/equipment/trencher-rental) for long, straight runs of trenched perimeter control", "Larger [excavators](/equipment/excavator-rental) for sediment basins on bigger sites"] },
            { title: "Maintaining and finishing", items: ["Skid steers with buckets or sweepers for removing sediment and cleaning tracked mud off streets", "[Compactors](/equipment/compactor-rental) for embankments and berms built from site soil", "Skid steers for final grading ahead of seed, sod or matting", "Pumps with filter bags or settling for dewatering, as the SWP3 specifies"] },
          ],
        },
        { type: "p", text: "Plan travel routes so equipment doesn't run over silt fence; the permit requires any control that's been run over or disabled to be replaced or corrected immediately on discovery." },
      ],
      sources: [sources.tceqCgp],
    },
    {
      id: "stabilization",
      heading: "Stabilization Deadlines",
      blocks: [
        { type: "p", text: "Where construction has temporarily stopped and won't resume for more than 14 calendar days, erosion control and stabilization have to begin immediately, which the permit defines as no later than the end of the next workday. The same applies where work has permanently stopped. Stabilization is then completed as soon as practicable and within 14 calendar days of starting, with exceptions in the permit for frozen ground, drought and similar conditions." },
        { type: "p", text: "Stabilization can be vegetative, such as seed or sod, or non-vegetative, such as mulch, matting or rock. The SWP3 records when major grading happened, when work stopped on each part of the site and when stabilization began, so keep those dates current." },
        { type: "p", text: "Cities often set the finished cover. [Terrell](/locations/texas/terrell), for example, requires erosion control matting on street rights-of-way, finished slopes steeper than 6:1 and ditch flow lines, and solid-block Bermuda sod on roadside ditch slopes steeper than 6:1." },
      ],
      sources: [sources.tceqCgp, citySources.terrellTcss],
    },
    {
      id: "inspections-and-maintenance",
      heading: "Inspections and Maintenance",
      blocks: [
        { type: "p", text: "Sites are inspected at least once every 14 calendar days and within 24 hours after the end of a storm that drops 0.5 inch of rain or more, including smaller storms that add up to half an inch in 24 hours. Inspections cover disturbed areas, the controls themselves and the places where vehicles enter and leave the site, where tracking shows up first. Stabilized areas can drop to monthly inspections." },
        { type: "p", text: "Maintenance thresholds are simple to check in the field. Sediment comes out of traps and basins before their design capacity is cut by half, and out from behind silt fence and berms before it reaches half the above-ground height. Sediment that escapes the site is removed before the next rain where feasible." },
        { type: "p", text: "After a big storm, plan on a loader and an operator for cleanup. Keeping a skid steer on site through the wet months is often simpler than scheduling one after each event, though rental terms vary by provider." },
      ],
      sources: [sources.tceqCgp],
    },
    {
      id: "city-rules",
      heading: "City Rules Layered on Top",
      blocks: [
        { type: "p", text: "Most DFW cities require erosion controls in their right-of-way and construction codes even on work too small for the state permit. A few examples from city pages on this site:" },
        {
          type: "list",
          items: [
            "[Saginaw](/locations/texas/saginaw) requires erosion controls in place before right-of-way work starts, silt fence around excavations left open overnight and backed silt fence in high-erosion areas.",
            "[Seagoville](/locations/texas/seagoville) calls for silt fence until vegetation is back and wire-backed silt fence in high-erosion areas, and right-of-way work can't start until erosion control is in place.",
            "[Anna](/locations/texas/anna) asks franchise utility contractors for a copy of the SW3P and notice of intent, and boring slurry is vacuumed rather than allowed into the storm system.",
            "[Red Oak](/locations/texas/red-oak) requires permit holders to show that a stormwater pollution prevention plan was filed with the state, or that one isn't required.",
            "[Highland Village](/locations/texas/highland-village) holds owners and contractors to the erosion control measures in their site plans and can withhold permits on sites that don't comply.",
          ],
        },
      ],
      sources: [citySources.saginawRowOrdinance, citySources.seagovilleRowTechnical, citySources.annaRowPermit, citySources.redOakRowCode, citySources.highlandVillageSiteCode],
    },
    {
      id: "planning-checklist",
      heading: "Planning Checklist",
      blocks: [
        {
          type: "list",
          items: [
            "Measure the disturbed area, including the larger common plan, and confirm which permit category applies.",
            "Have the SWP3 in place and the right site notice posted before the first machine breaks ground.",
            "Install perimeter controls and the construction entrance first, then grade.",
            "Book the equipment for installing controls before mass grading, and keep a loader available for storm cleanup.",
            "Set up a concrete washout area before the first pour.",
            "Log inspections every 14 days and after half-inch storms, and fix damaged controls right away.",
            "Track where work has stopped and start stabilization by the end of the next workday when a pause will exceed 14 days.",
            "Check the city's right-of-way and construction rules, which often apply below the 1-acre threshold.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { question: "Does a project under 1 acre need TCEQ stormwater coverage?", answer: "Not on its own, unless it's part of a larger common plan of development that will disturb 1 acre or more. City erosion control rules can still apply to smaller sites." },
    { question: "Do small construction sites file a notice of intent with TCEQ?", answer: "No. Small sites prepare a SWP3, post a signed Small Construction Site Notice at least two days before work and give a copy to the operator of the storm sewer system receiving the discharge. Primary operators of large sites submit an NOI." },
    { question: "How often do erosion controls have to be inspected?", answer: "At least every 14 calendar days and within 24 hours after the end of a storm of half an inch or more, under TXR150000. Stabilized areas can move to monthly inspections." },
    { question: "When does silt fence need to be cleaned out?", answer: "Before trapped sediment reaches half of the fence's above-ground height, according to the permit. Sediment traps and basins are cleaned out before their design capacity is reduced by half." },
  ],
  relatedEquipment: [
    { slug: "skid-steer-rental", reason: "Rock entrances, sediment cleanup and final grading ahead of seed or sod." },
    { slug: "mini-excavator-rental", reason: "Sediment traps, check dams and trenched-in silt fence." },
    { slug: "trencher-rental", reason: "Long, straight runs of trenched perimeter control." },
    { slug: "compactor-rental", reason: "Compacting berms and embankments built from site soil." },
  ],
  relatedGuides: ["site-preparation-equipment", "choosing-compaction-equipment", "what-size-skid-steer-do-i-need"],
};

export const haulingGuide: Guide = {
  slug: "hauling-rental-equipment",
  title: "Hauling Rental Equipment in Texas: Trailers, Brakes, Licenses and Tie-Downs",
  shortTitle: "Hauling Rental Equipment",
  metaTitle: "Hauling Rental Equipment in Texas: Trailers and Tie-Downs",
  metaDescription:
    "What Texas law and federal securement rules say about towing a mini excavator, skid steer or lift: trailer brakes, license classes, tie-downs, size and weight limits, and when delivery makes more sense.",
  summary:
    "Machine weights, Texas trailer brake and license thresholds, federal tie-down rules, size and weight limits, and how to decide between towing a rental and booking delivery.",
  intro: [
    "Picking up a rental yourself can save a delivery charge and a wait, but only if the truck, trailer and tie-downs are right for the machine. A compact excavator or track loader is a dense, heavy load, and the numbers add up quickly once the attachments, the trailer and the truck are counted.",
    "This guide walks through the weights involved, Texas rules on trailer brakes and driver's licenses, federal rules for securing equipment, and the size limits that push larger machines onto a provider's lowboy. It doesn't replace the statutes, your vehicle and trailer ratings, or the rental provider's own requirements, which vary.",
  ],
  heroImage: {
    src: "/images/resources/hauling-rental-equipment.webp",
    alt: "Compact track loader chained to a tandem-axle trailer behind a pickup on a gravel lot in a subdivision",
  },
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  keyTakeaways: [
    "Add machine, attachments and trailer together. Many common rentals weigh 3,000 to 10,000 lb before the trailer, and larger excavators and loaders are far beyond pickup range.",
    "In Texas, trailers over 4,500 lb gross need brakes, and trailers over 4,500 lb need a breakaway system that applies the brakes automatically and holds for at least 15 minutes.",
    "A combination over 26,000 lb GCWR towing a trailer rated over 10,000 lb calls for a Class A license, and a commercial Class A CDL when the vehicle is operated commercially.",
    "Federal securement rules call for at least four tiedowns on wheeled or tracked equipment of 10,000 lb or more, with the bucket or boom lowered and secured.",
  ],
  sections: [
    {
      id: "machine-weights",
      heading: "Start With the Weight",
      blocks: [
        { type: "p", text: "Published operating weights for some common rentals show how wide the range is. These are base weights for the listed configuration; buckets, thumbs, breakers, forks and fuel add more." },
        {
          type: "table",
          caption: "Manufacturer operating weights for common rentals",
          columns: ["Machine", "Type", "Operating weight"],
          rows: [
            ["Toro TRX-16", "Walk-behind trencher", "1,114 lb"],
            ["Genie GS-1930", "Electric scissor lift", "3,209 lb"],
            ["Kubota U17-5", "Mini excavator", "3,902 lb"],
            ["Bobcat S510", "Skid steer", "6,208 lb"],
            ["John Deere 35 P-Tier", "Compact excavator", "8,135 lb"],
            ["Bobcat T76", "Compact track loader", "9,592 lb"],
            ["Genie GTH-5519", "Compact telehandler", "10,360 lb"],
            ["John Deere 60 P-Tier", "Compact excavator", "13,620 lb"],
          ],
          note: "Figures from the manufacturers' spec pages cited below. Check the exact model and attachments on your rental.",
        },
        { type: "p", text: "The trailer weighs something too, so the gross trailer weight is the machine plus attachments plus the trailer itself. Compare that total with the trailer's GVWR, the hitch and ball ratings, and the tow vehicle's towing capacity and GCWR in its owner's manual. If any one is short, the load isn't legal or safe." },
      ],
      sources: [sources.toroTrx16, sources.genieGs1930, sources.kubotaU175Brochure, sources.bobcatS510, sources.deere35p, sources.bobcatT76, sources.genieGth5519, sources.deere60p],
    },
    {
      id: "trailer-brakes",
      heading: "Texas Trailer Brake Rules",
      blocks: [
        { type: "p", text: "Texas Transportation Code chapter 547 sets brake requirements by gross weight. A trailer with a gross weight of 4,500 lb or less doesn't need its own brakes. Above 4,500 lb, the trailer needs brakes, with a narrow exception for trailers up to 15,000 lb drawn at no more than 30 miles per hour." },
        { type: "p", text: "Trailers of 15,000 lb or less can use surge or inertia brakes. A trailer over 4,500 lb also needs a breakaway system that applies its brakes automatically if it separates from the tow vehicle and holds them for at least 15 minutes. The tow vehicle itself has to be able to stop on its service brakes if the trailer breaks away." },
        { type: "p", text: "In practice, nearly every trailer carrying a mini excavator, skid steer or lift is over 4,500 lb loaded, so plan on a braked trailer with a working breakaway switch and, for electric brakes, a brake controller in the truck." },
      ],
      sources: [sources.txTransp547],
    },
    {
      id: "license-classes",
      heading: "Driver's License Classes",
      blocks: [
        { type: "p", text: "Texas license classes depend on the combination's gross combination weight rating (GCWR) and the towed unit's rating. A Class A license covers a combination with a GCWR of 26,001 lb or more when the towed vehicle's gross weight rating is more than 10,000 lb. Below those thresholds, a standard Class C license generally covers a pickup and trailer." },
        { type: "p", text: "Federal rules use the same thresholds for commercial driving. A combination of 26,001 lb or more GCWR towing a unit rated over 10,000 lb is a Group A commercial motor vehicle, which requires a Class A CDL when operated in commerce. A contractor hauling its own rental to a job can fall under commercial rules, so check before hooking a heavy trailer to a one-ton truck." },
        { type: "p", text: "A 14,000 lb GVWR equipment trailer behind a heavy-duty pickup can cross both thresholds. Look at the ratings on the trailer's VIN plate and the truck's door sticker, not the weight of the load on a given day." },
      ],
      sources: [sources.txTransp521, sources.cfr383_91],
    },
    {
      id: "tie-downs",
      heading: "Securing the Machine",
      blocks: [
        { type: "p", text: "The federal cargo securement rules for commercial motor vehicles, in 49 CFR part 393, include a section written for heavy equipment. It applies to wheeled or tracked machines that weigh 10,000 lb or more, and lighter machines may be secured under the same section or under the general cargo rules." },
        {
          type: "list",
          items: [
            "Lower accessory equipment, such as buckets, booms, blades and forks, completely and secure it to the trailer.",
            "Restrain articulated machines so they can't articulate in transit.",
            "Use at least four tiedowns to restrain the machine against lateral, forward, rearward and vertical movement.",
            "Attach the tiedowns as close as practicable to the front and rear of the machine, or to tie-down points the manufacturer designed for the purpose.",
            "Size the chains or straps so their aggregate working load limit is at least half the weight of the machine, counted the way section 393.106 describes.",
          ],
        },
        { type: "p", text: "Most machines have marked tie-down points; the operator's manual shows them. Center the load slightly ahead of the trailer axles so the hitch carries some tongue weight, and recheck the chains after the first few miles." },
      ],
      sources: [sources.cfr393_130, sources.cfr393_106],
    },
    {
      id: "size-and-weight",
      heading: "Size and Weight Limits",
      blocks: [
        { type: "p", text: "TxDMV lists Texas legal limits without a permit: 8 ft 6 in wide for most vehicles and loads (8 ft for passenger vehicles), 14 ft high, and 80,000 lb gross, with axle limits of 20,000 lb on a single axle and 34,000 lb on a tandem. Loads beyond those limits need an oversize or overweight permit." },
        { type: "p", text: "Width is usually what moves a rental from the customer's trailer to the provider's. Deere's 210 P-Tier excavator, for example, measures 10 ft 5 in over the undercarriage and weighs roughly 49,000 to 51,000 lb, so it travels on a permitted lowboy. Most compact machines fit within legal width, but a mini excavator with a wide blade or a loader with a wide bucket can come close to 8 ft 6 in." },
      ],
      sources: [sources.txdmvSize, sources.deere210p],
    },
    {
      id: "loading-and-unloading",
      heading: "Loading and Unloading on Site",
      blocks: [
        { type: "p", text: "Loading is where many hauling problems start. Pick level, firm ground with room to line the machine up straight with the ramps, and keep people clear of the sides and the path. Follow the loading steps in the machine's operator's manual, and don't turn or steer sharply on the ramps." },
        { type: "p", text: "City rules can limit when and where a trailer unloads. [Highland Village](/locations/texas/highland-village) allows material deliveries only from 7 a.m. to 7 p.m. Monday through Friday. In [Arlington](/locations/texas/arlington), right-of-way work on thoroughfares can't interfere with traffic during weekday rush hours, so plan any delivery that needs a travel lane outside those windows. [Saginaw](/locations/texas/saginaw)'s right-of-way permit guidance requires street pads under all outriggers, which applies to trucks that set up in the street to unload." },
        { type: "p", text: "If the street or alley can't take a truck and trailer, ask the provider about smaller delivery vehicles, or whether the machine can walk in from a nearby staging area. Plan the route for overhead lines, tree limbs and low clearances, too; see [working near overhead power lines](/resources/working-near-overhead-power-lines)." },
      ],
      sources: [citySources.highlandVillageSiteCode, citySources.arlingtonRowManual, citySources.saginawRowPermit],
    },
    {
      id: "tow-or-deliver",
      heading: "Tow It or Book Delivery?",
      blocks: [
        {
          type: "columns",
          columns: [
            { title: "Towing can work when", items: ["The machine is a compact model and the loaded trailer stays within every rating", "Your truck, hitch, brake controller and trailer are rated and in good condition", "The driver's license class covers the combination", "You have chains or straps with enough working load limit and know the tie-down points", "The provider allows customer pickup for that machine"] },
            { title: "Delivery makes more sense when", items: ["The machine plus trailer approaches or exceeds your truck's ratings", "A Class A license or CDL would be needed and the driver doesn't have one", "The machine is wide or heavy enough to need a permit", "The site has tight access and needs an experienced driver to unload", "You'd need to rent a trailer as well and haul more than once"] },
          ],
        },
        { type: "p", text: "Providers set their own policies on customer pickup, trailer rental and delivery zones, and they differ by location and machine. Ask what the provider requires for pickup, such as proof of insurance or a specific hitch, before planning to tow." },
      ],
    },
  ],
  faqs: [
    { question: "Can I tow a mini excavator with a pickup?", answer: "Sometimes. The smallest mini excavators, such as the 3,902 lb Kubota U17-5, are light enough to consider, but the machine, attachments and trailer combined has to fit the truck, hitch and trailer ratings, and Texas requires trailer brakes over 4,500 lb gross." },
    { question: "Do I need a CDL to haul a skid steer in Texas?", answer: "Not usually for a pickup and a light trailer. A Class A license applies when the combination's GCWR is 26,001 lb or more and the trailer is rated over 10,000 lb, and a Class A CDL when that combination is operated commercially." },
    { question: "How many chains does it take to tie down a track loader?", answer: "Federal securement rules call for at least four tiedowns on wheeled or tracked equipment of 10,000 lb or more, placed near the front and rear or at the designed tie-down points, with buckets and booms lowered. Lighter machines may be secured the same way." },
    { question: "How wide can a load be in Texas without a permit?", answer: "TxDMV lists 8 feet 6 inches for most vehicles and loads. Wider loads, such as many full-size excavators, need an oversize permit." },
  ],
  relatedEquipment: [
    { slug: "mini-excavator-rental", reason: "The most common machine people tow themselves, from about 4,000 lb up." },
    { slug: "skid-steer-rental", reason: "Skid steers and track loaders in the 6,000 to 10,000 lb range." },
    { slug: "excavator-rental", reason: "Full-size excavators that usually travel on a provider's permitted lowboy." },
    { slug: "telehandler-rental", reason: "Compact telehandlers that cross the 10,000 lb securement threshold." },
  ],
  relatedGuides: ["equipment-rental-checklist", "what-size-excavator-do-i-need", "what-size-skid-steer-do-i-need"],
};

export const forkliftSizeGuide: Guide = {
  slug: "what-size-forklift-do-i-need",
  title: "What Size Forklift Do You Need? Capacity, Load Center and Tires",
  shortTitle: "What Size Forklift",
  metaTitle: "What Size Forklift Do I Need?",
  metaDescription:
    "Size a rental forklift by the heaviest load and its load center, read the data plate, account for attachments, and match tires to the ground.",
  summary:
    "Start with the heaviest load and how far its center sits from the forks, then check the data plate, attachments, lift height and tires.",
  intro: [
    "Forklifts are sold and rented by rated capacity, but the rating only holds for a load of a certain size. A 5,000 lb forklift is rated with the load's center of gravity 24 inches from the face of the forks, and a longer or heavier-fronted load reduces what it can safely lift.",
    "This guide uses Toyota's published figures for its core pneumatic-tire forklifts to show common capacity classes, then covers the data plate, attachments, lift height and ground conditions that change the choice. It doesn't publish prices.",
  ],
  heroImage: {
    src: "/images/resources/what-size-forklift-do-i-need.webp",
    alt: "Rough-terrain forklift carrying a pallet of concrete blocks across a gravel yard beside a steel building frame",
  },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  keyTakeaways: [
    "Toyota lists its core IC pneumatic forklifts from 3,000 to 6,500 lb, at a 24-inch load center.",
    "A load longer than 48 inches, or one with an offset center of gravity, moves the load center out and lowers the capacity you can use.",
    "Attachments that weren't factory installed change capacity, and OSHA says the truck must be marked to show the combination.",
    "Toyota fits its core IC pneumatic forklifts with pneumatic tires for grip on uneven surfaces.",
  ],
  sections: [
    {
      id: "capacity-classes",
      heading: "Common Capacity Classes",
      blocks: [
        { type: "p", text: "Toyota describes its core internal combustion pneumatic forklift line as 3,000 to 6,500 lb of lifting capacity, aimed at typical material handling loads outdoors. The table shows the published classes." },
        {
          type: "table",
          caption: "Toyota core IC pneumatic forklifts, published load capacity",
          columns: ["Model", "Load capacity", "Basic right angle stack"],
          rows: [
            ["8FGU15", "3,000 lb", "92.1 in"],
            ["8FGU18", "3,500 lb", "93.9 in"],
            ["8FGU20", "4,000 lb", "103.2 in"],
            ["8FGU25", "5,000 lb", "105.9 in"],
            ["8FGU30", "6,000 lb", "111.6 in"],
            ["8FGU32", "6,500 lb", "112.4 in"],
          ],
          note: "Capacities are based on a 24-inch load center. Right angle stack figures add load length and clearance. Toyota notes that specifications may not reflect the most current details and should be verified with a dealer.",
        },
        { type: "p", text: "Right angle stack is a planning figure for aisles: the space the truck needs to turn and place a load at a right angle. It grows with capacity, from about 92 inches on the 3,000 lb model to about 112 inches on the 6,500 lb model, before load length and clearance are added." },
      ],
      sources: [sources.toyotaCorePneumatic],
    },
    {
      id: "load-center",
      heading: "Load Center Changes Capacity",
      blocks: [
        { type: "p", text: "The load center is the distance from the front face of the forks to the load's center of gravity. A standard pallet puts that center about 24 inches out, which is the basis for the ratings above." },
        { type: "p", text: "OSHA's stability guidance for powered industrial trucks explains that when a load is larger than 48 inches long, so its center of gravity is more than 24 inches out, or has an offset center of gravity, a maximum allowable load moment should be calculated to decide if the load can be handled safely. In practice, check the data plate for the maximum allowable weight at the rated load center, and ask the rental provider about long loads such as trusses, pipe bundles or long crates." },
      ],
      sources: [sources.osha1910178, sources.toyotaCorePneumatic],
    },
    {
      id: "data-plate",
      heading: "Read the Data Plate",
      blocks: [
        { type: "p", text: "Toyota notes that a forklift data plate is installed on every truck to show what it can do. OSHA requires the user to see that all nameplates and markings are in place and kept legible." },
        {
          type: "list",
          items: [
            "Find the rated capacity and the load center it applies to.",
            "Check that the plate lists any attachment fitted to the truck.",
            "Compare the heaviest load you plan to lift, at its actual load center, with the rating.",
            "If the plate is missing or unreadable, ask the provider for a truck with a legible plate.",
          ],
        },
      ],
      sources: [sources.osha1910178, sources.toyotaCorePneumatic],
    },
    {
      id: "attachments",
      heading: "Attachments and Modifications",
      blocks: [
        { type: "p", text: "Side shifters, fork extensions, clamps and jibs change how a load sits and how much the truck can lift. OSHA says modifications and additions that affect capacity and safe operation can't be made by the customer or user without the manufacturer's prior written approval, and that capacity plates, tags or decals are changed to match." },
        { type: "p", text: "If the truck has front-end attachments other than factory-installed ones, the user requests that the truck be marked to identify the attachments and show the approximate weight of the truck and attachment combination at maximum elevation with the load laterally centered." },
      ],
      sources: [sources.osha1910178],
    },
    {
      id: "tires-and-ground",
      heading: "Tires, Ground and Lift Height",
      blocks: [
        { type: "p", text: "Toyota equips its core IC pneumatic forklifts with pneumatic tires for grip on uneven surfaces, and describes the line as suited to most outdoor applications. For rough or soft ground, ask the provider about a rough-terrain forklift." },
        { type: "p", text: "Lift height matters as well as capacity. If you need to place loads on upper floors or over obstacles, a telehandler may fit better; the [telehandler size guide](/resources/what-size-telehandler-do-i-need) and [telehandler vs forklift](/resources/telehandler-vs-forklift) cover that choice." },
        { type: "p", text: "Ground conditions on Texas sites vary. Compacted gravel yards and new concrete suit most pneumatic forklifts, while soft clay after rain may call for a rough-terrain machine." },
      ],
      sources: [sources.toyotaCorePneumatic],
    },
    {
      id: "operators",
      heading: "Operators and Training",
      blocks: [
        { type: "p", text: "OSHA's construction rule for powered industrial truck operator training, 29 CFR 1926.602(d), is identical to the general industry rule at 1910.178(l). Renting a forklift doesn't change that requirement." },
      ],
      sources: [citySources.oshaMaterialHandling, sources.osha1910178],
    },
    {
      id: "before-you-rent",
      heading: "Before You Rent",
      blocks: [
        {
          type: "list",
          items: [
            "List the heaviest load and its length, so you know the load center.",
            "Note any attachment you need, and confirm the truck is marked for it.",
            "Measure doorways, aisles and overhead clearance, and the height you need to reach.",
            "Describe the ground: smooth floor, gravel yard or rough site.",
            "Confirm who will operate the truck and that they are trained and certified.",
            "Plan delivery or transport; see [hauling rental equipment](/resources/hauling-rental-equipment).",
          ],
        },
      ],
    },
  ],
  faqs: [
    { question: "What does a 5,000 lb forklift rating mean?", answer: "It means the truck is rated to lift 5,000 lb with the load's center of gravity 24 inches from the face of the forks. Longer loads or attachments can reduce the usable capacity." },
    { question: "How do I know a rental forklift's capacity?", answer: "Check the data plate on the truck. OSHA requires nameplates and markings to be in place and legible, and the plate shows the rated capacity and load center." },
    { question: "Do attachments change forklift capacity?", answer: "Yes. OSHA says modifications and additions that affect capacity need the manufacturer's prior written approval, and trucks with non-factory attachments must be marked to show the attachment and the combined capacity." },
    { question: "Do I need training to operate a rented forklift?", answer: "Operators need training under OSHA's powered industrial truck rules. The construction rule, 29 CFR 1926.602(d), is identical to 1910.178(l)." },
  ],
  relatedEquipment: [
    { slug: "forklift-rental", reason: "Warehouse and rough-terrain forklifts by capacity and tire type." },
    { slug: "telehandler-rental", reason: "When loads need to go higher or farther forward than a forklift can reach." },
    { slug: "skid-steer-rental", reason: "Pallet forks on a skid steer for lighter material moves on rough ground." },
  ],
  relatedGuides: ["telehandler-vs-forklift", "what-size-telehandler-do-i-need", "hauling-rental-equipment"],
};

export const dustControlGuide: Guide = {
  slug: "construction-dust-control",
  title: "Construction Dust Control: Texas Rules, Watering, Sweeping and Silica",
  shortTitle: "Construction Dust Control",
  metaTitle: "Construction Dust Control in Texas",
  metaDescription:
    "What Texas rules require for dust on construction and demolition sites over an acre, how water trucks and sweeping help, and OSHA silica controls for cutting and grinding.",
  summary:
    "Texas dust precautions for larger sites, practical watering and housekeeping, city requirements, and OSHA silica controls.",
  intro: [
    "Dust from grading, haul roads, demolition and cutting concrete is a nuisance for neighbors and, when it contains respirable crystalline silica, a health hazard for workers. Controlling it is part of planning equipment for a site, alongside erosion and sediment control.",
    "This guide covers the Texas rule on dust from construction and demolition, practical ways to keep dust down, local requirements that go further, and OSHA's silica standard. It doesn't replace the rules themselves or a site's stormwater plan.",
  ],
  heroImage: {
    src: "/images/resources/construction-dust-control.webp",
    alt: "Water truck spraying a dry dirt haul road on a construction site with a motor grader behind it",
  },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  keyTakeaways: [
    "Texas rule 30 TAC 111.145 applies where the land affected is more than one acre, and requires precautions such as water, or suitable oil or chemicals, to control dust.",
    "Melissa's design manual says temporary controls must include ways to reduce dust, such as wetting haul roads or excavation areas before work.",
    "Cutting, grinding and drilling concrete and masonry create silica dust, and OSHA's Table 1 lists controls such as water delivery for common tools.",
    "OSHA says not to dry sweep or dry brush silica dust where wet sweeping or HEPA vacuuming is feasible.",
  ],
  sections: [
    {
      id: "texas-rule",
      heading: "The Texas Dust Rule",
      blocks: [
        { type: "p", text: "Texas Commission on Environmental Quality rule 30 TAC 111.145 covers construction and demolition. Its restrictions apply if the area of land affected is more than one acre, except in the City of El Paso, where they apply regardless of size." },
        { type: "p", text: "Under the rule, no person may allow a structure, road, street, alley or parking area to be constructed, altered, repaired or demolished, or land to be cleared, without taking at least these precautions: using water or suitable oil or chemicals to control dust, and using methods such as wet sandblasting and enclosure to prevent airborne particles during sandblasting." },
      ],
      sources: [sources.tac111145],
    },
    {
      id: "watering",
      heading: "Watering Haul Roads and Work Areas",
      blocks: [
        { type: "p", text: "A water truck or trailer can wet haul roads and excavation areas before and during work, and repeat as the surface dries. Wind, heat and traffic all speed drying, so the schedule depends on conditions." },
        { type: "p", text: "Some cities spell this out. Melissa's design manual says temporary stormwater controls must include methods to reduce dust from the construction site, which may include wetting haul roads or areas of excavation before beginning work." },
      ],
      sources: [sources.tac111145, sources.melissaDesignManual],
    },
    {
      id: "tracking-and-sweeping",
      heading: "Tracking, Sweeping and Housekeeping",
      blocks: [
        { type: "p", text: "Mud tracked onto streets dries into dust. The TCEQ construction stormwater permit calls for measures that minimize off-site tracking of sediment, and stabilized construction exits help keep soil on site. See [erosion and sediment control](/resources/erosion-and-sediment-control)." },
        { type: "p", text: "Where dust is silica, OSHA says not to dry sweep or dry brush where wet sweeping or HEPA vacuuming is feasible, and not to use compressed air to clean clothing or surfaces unless it's paired with a ventilation system that captures the dust, or no alternative is feasible." },
      ],
      sources: [shared.tceq, sources.osha1153],
    },
    {
      id: "silica",
      heading: "Silica Dust From Cutting and Grinding",
      blocks: [
        { type: "p", text: "Cutting, grinding and drilling concrete, masonry and stone release respirable crystalline silica. OSHA's construction silica standard, 29 CFR 1926.1153, includes Table 1, which lists engineering controls and respirators for common tools." },
        {
          type: "list",
          items: [
            "Handheld and walk-behind saws use integrated water delivery that feeds the blade continuously.",
            "Tools are operated and maintained to the manufacturer's instructions to minimize dust.",
            "Employers need a written exposure control plan for tasks that create silica exposure.",
          ],
        },
        { type: "p", text: "The [concrete equipment guide](/resources/choosing-concrete-equipment) has the Table 1 details for concrete saws." },
      ],
      sources: [sources.osha1153],
    },
    {
      id: "equipment",
      heading: "Equipment for Dust Control",
      blocks: [
        {
          type: "columns",
          columns: [
            { title: "Watering", items: ["Water trucks and trailers for haul roads and graded areas", "Hoses and sprinklers for small sites"] },
            { title: "Cleanup", items: ["Skid steers and loaders with sweeper attachments for streets and slabs", "HEPA vacuums for silica dust indoors"] },
            { title: "Site controls", items: ["Stabilized construction exits to reduce tracking", "Covered stockpiles and phased grading to limit exposed soil"] },
          ],
        },
      ],
    },
    {
      id: "local-rules",
      heading: "Local Requirements",
      blocks: [
        { type: "p", text: "Cities can add their own requirements through stormwater and construction rules. [Melissa](/locations/texas/melissa) requires dust reduction as part of temporary controls,  Check the city page and the site's stormwater plan before work starts." },
      ],
      sources: [sources.melissaDesignManual],
    },
  ],
  faqs: [
    { question: "When does the Texas dust rule apply to a construction site?", answer: "When the area of land affected is more than one acre, except in El Paso, where it applies regardless of size. The rule requires precautions such as water or suitable oil or chemicals to control dust." },
    { question: "What equipment helps control dust on a jobsite?", answer: "Water trucks or trailers for haul roads and graded areas, sweepers for streets and slabs, and stabilized construction exits to reduce tracking." },
    { question: "Can I dry sweep concrete dust?", answer: "Not where the dust contains silica and wet sweeping or HEPA vacuuming is feasible. OSHA says not to dry sweep or dry brush silica dust in that case." },
    { question: "Does Melissa require dust control?", answer: "Yes. Melissa's design manual says temporary controls must include methods to reduce dust, such as wetting haul roads or excavation areas before beginning work." },
  ],
  relatedEquipment: [
    { slug: "skid-steer-rental", reason: "Sweeper attachments and cleanup of tracked mud and dust." },
    { slug: "wheel-loader-rental", reason: "Moving soil and cleaning up stockpiles on larger sites." },
    { slug: "concrete-equipment-rental", reason: "Saws and grinders that need water or dust collection for silica control." },
    { slug: "generator-rental", reason: "Power for pumps, vacuums and dust collection where there's no site power." },
  ],
  relatedGuides: ["erosion-and-sediment-control", "choosing-concrete-equipment", "site-preparation-equipment"],
};
