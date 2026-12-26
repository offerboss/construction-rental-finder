import type { CategorySlug } from "./categories";
import {
  allen,
  arlington,
  carrollton,
  denton,
  desoto,
  grapevine,
  bedford,
  cedarHill,
  burleson,
  rockwall,
  euless,
  flowerMound,
  frisco,
  garland,
  grandPrairie,
  irving,
  lewisville,
  mansfield,
  mckinney,
  mesquite,
  northRichlandHills,
  plano,
  richardson,
  rowlett,
  wylie,
  littleElm,
  haltomCity,
  keller,
  theColony,
  coppell,
  lancaster,
  waxahachie,
  duncanville,
  hurst,
  farmersBranch,
  midlothian,
  cleburne,
  southlake,
  weatherford,
  prosper,
  greenville,
  sachse,
  colleyville,
  universityPark,
  benbrook,
  forney,
  corinth,
  murphy,
  ennis,
  seagoville,
  saginaw,
  terrell,
  anna,
  highlandVillage,
  redOak,
  forestHill,
  melissa,
  royseCity,
  fairview,
  roanoke,
  mesa,
  tempe,
  fortCollins,
  sanAntonio,
  austin,
  houston,
} from "./city-content";
import type { Faq } from "./seo";

export type SourceLink = { label: string; url: string };

export type FeaturedEquipment = {
  slug: CategorySlug;
  /** Why this category fits work in this city */
  reason: string;
};

export type SiteConsideration = {
  title: string;
  text: string;
  /** Official or primary sources that verify the text */
  sources: SourceLink[];
};

export type CityGuideLink = {
  /** Resource slug. Renders only once the guide is published (see lib/resources.ts). */
  slug: string;
  reason: string;
};

export type City = {
  name: string;
  slug: string;
  stateSlug: string;
  /** Area label used in copy, e.g. "the Denver metro area" */
  region: string;
  shortDescription: string;

  // Optional rich-page fields. A city with `localIntro` renders the rich layout;
  // every other city keeps the shared template.
  /** Unique meta description for rich pages */
  metaDescription?: string;
  /** Header intro paragraphs */
  localIntro?: string[];
  /** Local work and site-context paragraphs */
  useCaseContext?: string[];
  /** Six categories with a local reason each */
  featuredEquipment?: FeaturedEquipment[];
  /** Verified local rules and conditions, each with sources */
  siteConsiderations?: SiteConsideration[];
  /** City-specific FAQs (rich pages only) */
  faqs?: Faq[];
  /** Same-state city slugs for the nearby block. Without it, the page lists every other city in the state. */
  nearbyCities?: string[];
  /** Out-of-state area worth checking, shown with the nearby cities. Inline [label](/path) links allowed. */
  nearbyArea?: string;
  /** 3:2 hero (1080x720 WebP) shown beside the H1 and used as the share image */
  heroImage?: { src: string; alt: string };
  /** Planned or published guides to link from this city */
  guides?: CityGuideLink[];
};

export type State = {
  name: string;
  abbreviation: string;
  slug: string;
  image: string;
  imageAlt: string;
  /** Card description (hub + homepage) */
  description: string;
  /** Page header intro */
  intro: string;
  /** State overview paragraphs. Text may contain inline [label](/path) links to published pages. */
  overview: string[];
  /** Site-condition tip reused on city pages */
  terrainTip: string;
  /** Scheduling tip reused on city pages */
  seasonTip: string;
  /** City pages. Empty for states organized by region pages (see lib/region-pages.ts). */
  cities: City[];
  /** Places named on state cards and in metadata when the state has no city pages */
  featuredPlaces?: string[];
  /** ISO date the state page's copy or listings last changed meaningfully. Set by hand; it feeds the sitemap's lastmod. */
  contentUpdated?: string;
  faqs: Faq[];
};

function cities(stateSlug: string, list: Omit<City, "stateSlug">[]): City[] {
  return list.map((city) => ({ ...city, stateSlug }));
}

export const states: State[] = [
  {
    name: "Colorado",
    abbreviation: "CO",
    slug: "colorado",
    image: "/images/colorado-construction-equipment-rental.png",
    imageAlt: "Construction equipment rental in Colorado",
    description:
      "From Denver and the Front Range to the Western Slope, find equipment for residential, commercial and site work.",
    intro:
      "Find construction equipment rentals across Colorado, from Denver and the Front Range to the Western Slope. Browse equipment, explore launch cities and connect with local providers.",
    overview: [
      "Colorado projects range from residential and commercial building along the Front Range to road, utility and site work in the mountains and on the Western Slope. That mix means renters often need everything from compact equipment for tight urban lots to larger earthmoving machines for open sites.",
      "Elevation, rocky soils, steep grades and freeze-thaw cycles can all affect equipment choice and scheduling. When you request a rental, share your site conditions and access so providers can recommend the right machine and attachments.",
    ],
    terrainTip:
      "Colorado sites can include rocky soils, slopes and fast-changing weather. Ask about tracked machines, rock buckets and cold-weather readiness when conditions call for them.",
    seasonTip:
      "Winter weather affects many Colorado schedules, so it helps to reserve early for spring through fall work.",
    cities: cities("colorado", [
      { name: "Denver", slug: "denver", region: "the Denver metro area", shortDescription: "Denver is Colorado's capital and largest city, at the center of the Front Range." },
      { name: "Colorado Springs", slug: "colorado-springs", region: "the Pikes Peak region", shortDescription: "Colorado Springs sits at the base of Pikes Peak along the southern Front Range." },
      fortCollins,
      { name: "Greeley", slug: "greeley", nearbyArea: "US-85 runs north from Greeley to Cheyenne. For work in northern Weld County, [Cheyenne-area companies](/locations/wyoming/southeast-wyoming) may be worth a call too.", region: "Northern Colorado", shortDescription: "Greeley is the Weld County seat, east of the Front Range in Northern Colorado." },
      { name: "Grand Junction", slug: "grand-junction", region: "the Western Slope", shortDescription: "Grand Junction is the largest city on Colorado's Western Slope." },
    ]),
    faqs: [
      { question: "What construction equipment is commonly rented in Colorado?", answer: "Excavators, skid steers, telehandlers, aerial lifts and forklifts are common for residential and commercial building. Compaction equipment, trenchers and generators are frequent choices for site, utility and road work." },
      { question: "Does elevation affect rental equipment in Colorado?", answer: "Engine performance can drop at higher elevations, which may matter for demanding work or heavy loads. Tell providers your site's location so they can recommend suitable machines." },
      { question: "Can I rent equipment for projects in the mountains?", answer: "Many providers deliver outside metro areas, but delivery range, fees and access vary. Share your site location, road access and any grade or weather concerns when you request a quote." },
      { question: "How does winter weather affect equipment rentals in Colorado?", answer: "Cold weather can affect starting, hydraulics and ground conditions. Ask providers about cold-weather preparation, and plan concrete and earthwork around freezing temperatures." },
    ],
  },
  {
    name: "Arizona",
    abbreviation: "AZ",
    slug: "arizona",
    image: "/images/arizona-construction-equipment-rental.png",
    imageAlt: "Construction equipment rental in Arizona",
    description:
      "From the Phoenix metro to Tucson, find equipment for desert jobsites, commercial projects and residential building.",
    intro:
      "Find construction equipment rentals across Arizona, from Phoenix and the East Valley to Tucson. Browse equipment, explore launch cities and connect with local providers.",
    overview: [
      "Arizona construction spans residential communities, commercial and industrial projects, and infrastructure across the Phoenix metro and Southern Arizona. Renters commonly need earthmoving equipment for site prep alongside aerial lifts and material handlers for vertical construction.",
      "Desert conditions shape how equipment is used. Summer heat, dust and hard or caliche soils can affect machine selection, attachments and work schedules, so tell providers about your site when you request a rental.",
    ],
    terrainTip:
      "Arizona sites often have hard, rocky or caliche soils and dusty conditions. Ask about rock buckets, breakers and air filter maintenance for the machines you rent.",
    seasonTip:
      "Summer heat often moves work into early-morning hours, so confirm delivery and pickup windows that fit your schedule.",
    cities: cities("arizona", [
      { name: "Phoenix", slug: "phoenix", region: "the Phoenix metro area", shortDescription: "Phoenix is Arizona's capital and largest city, at the center of the Valley of the Sun." },
      { name: "Tucson", slug: "tucson", region: "Southern Arizona", shortDescription: "Tucson is Southern Arizona's largest city and home to the University of Arizona." },
      mesa,
      { name: "Scottsdale", slug: "scottsdale", region: "the Phoenix metro area", shortDescription: "Scottsdale stretches from Old Town into the desert on the Phoenix metro's northeast side." },
      tempe,
    ]),
    faqs: [
      { question: "What construction equipment is commonly rented in Arizona?", answer: "Excavators, skid steers and compaction equipment are common for site prep, while telehandlers, scissor lifts, boom lifts and forklifts support vertical construction and material handling." },
      { question: "How does summer heat affect equipment rentals in Arizona?", answer: "High temperatures can affect engines, hydraulics, tires and batteries, as well as crews. Ask providers about machine maintenance and cab air conditioning, and schedule delivery for cooler hours when possible." },
      { question: "What is caliche and does it affect equipment choice?", answer: "Caliche is a hardened, cemented soil layer found in many parts of the Southwest. It can be difficult to dig, so excavators with rock buckets or hydraulic breakers are commonly used." },
      { question: "Do rental providers deliver to jobsites across Arizona?", answer: "Many providers deliver within their service areas, but range and fees vary. Share your site address and access details when requesting a quote." },
    ],
  },
  {
    name: "Texas",
    abbreviation: "TX",
    slug: "texas",
    image: "/images/texas-construction-equipment-rental.png",
    imageAlt: "Construction equipment rental in Texas",
    description:
      "From Dallas–Fort Worth to Houston, Austin and San Antonio, find equipment for projects of every size.",
    intro:
      "Find construction equipment rentals across Texas, from Dallas–Fort Worth to Houston, Austin and San Antonio. Browse equipment, explore launch cities and connect with local providers.",
    overview: [
      "Texas construction covers a wide range of work, from residential subdivisions and commercial buildings to industrial and infrastructure projects. Across its major metros, renters rely on earthmoving equipment, aerial lifts, material handlers and jobsite power.",
      "Conditions vary across the state. Expansive clay soils, heavy rain, Gulf Coast humidity and summer heat can all affect equipment choice and scheduling, so share your site details with providers when you request a rental.",
    ],
    terrainTip:
      "Many Texas sites have clay soils that turn slick when wet and hard when dry. Ask about tracked machines, padfoot rollers and ground protection.",
    seasonTip:
      "Rain and summer heat can shift schedules, so it helps to confirm flexible delivery and pickup windows.",
    cities: cities("texas", [
      { name: "Dallas", slug: "dallas", region: "the Dallas–Fort Worth area", shortDescription: "Dallas is a major North Texas city at the heart of the Dallas–Fort Worth metroplex.", nearbyCities: ["arlington", "irving", "plano", "frisco", "mckinney", "garland", "grand-prairie", "mesquite", "carrollton", "richardson", "denton", "lewisville", "allen", "flower-mound", "mansfield", "north-richland-hills", "rowlett", "euless", "wylie", "desoto", "grapevine", "bedford", "cedar-hill", "burleson", "rockwall", "fort-worth", "little-elm", "haltom-city", "keller", "the-colony", "coppell", "lancaster", "waxahachie", "duncanville", "hurst", "farmers-branch", "midlothian", "cleburne", "southlake", "weatherford", "prosper", "greenville", "sachse", "colleyville", "university-park", "benbrook", "forney", "corinth", "murphy", "ennis", "seagoville", "saginaw", "terrell", "anna", "highland-village", "red-oak", "forest-hill", "melissa", "royse-city", "fairview", "roanoke"] },
      houston,
      austin,
      sanAntonio,
      { name: "Fort Worth", slug: "fort-worth", region: "the Dallas–Fort Worth area", shortDescription: "Fort Worth anchors the western side of the Dallas–Fort Worth metroplex.", nearbyCities: ["arlington", "irving", "mansfield", "north-richland-hills", "bedford", "burleson", "forest-hill", "roanoke", "dallas", "haltom-city", "keller", "hurst", "cleburne", "southlake", "weatherford", "colleyville", "benbrook", "saginaw"] },
      arlington,
      irving,
      plano,
      frisco,
      mckinney,
      garland,
      grandPrairie,
      mesquite,
      carrollton,
      richardson,
      denton,
      lewisville,
      allen,
      flowerMound,
      mansfield,
      northRichlandHills,
      rowlett,
      euless,
      wylie,
      desoto,
      grapevine,
      bedford,
      cedarHill,
      burleson,
      rockwall,
      littleElm,
      haltomCity,
      keller,
      theColony,
      coppell,
      lancaster,
      waxahachie,
      duncanville,
      hurst,
      farmersBranch,
      midlothian,
      cleburne,
      southlake,
      weatherford,
      prosper,
      greenville,
      sachse,
      colleyville,
      universityPark,
      benbrook,
      forney,
      corinth,
      murphy,
      ennis,
      seagoville,
      saginaw,
      terrell,
      anna,
      highlandVillage,
      redOak,
      forestHill,
      melissa,
      royseCity,
      fairview,
      roanoke,
    ]),
    faqs: [
      { question: "What construction equipment is commonly rented in Texas?", answer: "Excavators, skid steers, telehandlers, aerial lifts and forklifts are common across residential, commercial and industrial projects. Compaction equipment and generators are frequent choices for site work." },
      { question: "How do clay soils affect equipment choice in Texas?", answer: "Clay can be hard to work when dry and slick when wet. Tracked machines offer better traction in wet conditions, and padfoot rollers are commonly used to compact clay soils." },
      { question: "How does rain affect an equipment rental?", answer: "Wet ground can limit site access and traction. Ask providers about tracked equipment, ground mats and how weather delays affect your rental period." },
      { question: "Can providers deliver between Texas metro areas?", answer: "Delivery ranges vary by provider. For sites outside a provider's usual area, ask about delivery fees and lead time when requesting a quote." },
    ],
  },
  {
    name: "Wyoming",
    abbreviation: "WY",
    slug: "wyoming",
    contentUpdated: "2026-12-26",
    // Neutral brand photo until a Wyoming state image is supplied.
    image: "/images/construction rental finder hero image.png",
    imageAlt: "Yellow wheel loader on a construction site at sunset",
    description:
      "From Cheyenne and Casper to Gillette and Rock Springs, find rental companies across a state where the closest yard matters.",
    intro:
      "Find construction equipment rentals across Wyoming, from Cheyenne and Laramie to Casper, Gillette, Rock Springs and Jackson. Compare local companies by region and the equipment they rent.",
    overview: [
      "Wyoming's rental companies are spread across a large state with long distances between towns. Cheyenne has the most options in our directory, while many other towns have one or two companies, so it pays to check what each one rents before you plan around a machine.",
      "Delivery is often a bigger part of the decision here than in a large metro. Share your exact site address, road access and dates when you call, and ask about nearby companies in the same region if the first one doesn't have what you need.",
      "The machine you need can point you to a region. [Southeast Wyoming](/locations/wyoming/southeast-wyoming) has the most companies for most equipment types. Along I-80 in [the southwest](/locations/wyoming/southwest-wyoming), excavators, skid steers and compactors are the most common listings, and every listed company in [the Casper, Douglas, Riverton and Lander area](/locations/wyoming/central-wyoming) rents skid steers and mini excavators. [Gillette, Buffalo and Sheridan](/locations/wyoming/northeast-wyoming) have shorter equipment lists, and the Jackson, Cody and Worland listings don't include trenchers, boom lifts, forklifts or generators, so ask about those early.",
    ],
    terrainTip:
      "Wyoming sites can include rocky or frozen ground, steep grades and strong wind. Ask about tracked machines, frost or rock attachments and wind limits for aerial lifts.",
    seasonTip:
      "Winter weather can close highways and delay deliveries, so build in extra time and reserve early for the warmer building months.",
    cities: [],
    featuredPlaces: ["Cheyenne", "Casper", "Gillette"],
    faqs: [
      { question: "Where in Wyoming can I rent construction equipment?", answer: "Our directory lists companies in the southeast, southwest, central, northeast and northwest parts of the state. Cheyenne has the most listings. Expand a region on this page to see each company's town, phone number and equipment categories." },
      { question: "Do Wyoming rental companies deliver to remote jobsites?", answer: "Some do, but delivery areas and fees vary by company. Give the exact address or location, describe the road and ask how delivery, pickup and service calls are priced for that distance." },
      { question: "How does wind affect a boom lift or scissor lift rental?", answer: "Manufacturers set a maximum wind speed for each lift, and some models are rated for indoor use only. Ask for the rating before you book, check the forecast and stop work when wind exceeds the limit." },
      { question: "Can I dig in frozen ground with a rental excavator?", answer: "It depends on the frost depth and machine size. A larger excavator or a ripper, frost tooth or breaker may be needed. Describe the conditions to the rental company, and call 811 before you dig in any season." },
    ],
  },
  {
    name: "Utah",
    abbreviation: "UT",
    slug: "utah",
    contentUpdated: "2026-12-26",
    // Neutral brand photo until a Utah state image is supplied.
    image: "/images/resources/short-term-vs-long-term-rentals.webp",
    imageAlt: "Telehandler, boom lift and mini excavator beside a steel building frame at sunset",
    description:
      "From Logan and Ogden through Salt Lake City to Provo, compare rental companies along the Wasatch Front and in the valleys beside it.",
    intro:
      "Find construction equipment rentals in northern Utah, from Logan and Ogden to Salt Lake City, Provo, Park City and Heber City. Compare local companies by region and the equipment they rent.",
    overview: [
      "Most of the Utah rental companies in our directory sit along I-15 on the Wasatch Front. The Salt Lake City area has the largest group, with smaller groups around Ogden and in Utah County. Logan, Park City and Heber City are separate markets reached through canyons.",
      "That layout makes the yard's location worth checking. A company 20 miles away on I-15 may be easier to work with than one on the far side of a canyon, so share your exact site address and ask how delivery is priced before you compare daily rates.",
      "What you need can also decide where to look. The [Salt Lake City metro](/locations/utah/salt-lake-city-metro) has the most companies for every equipment type. [Utah County](/locations/utah/provo-utah-county) is well covered for skid steers, forklifts and telehandlers, while [the Ogden area](/locations/utah/ogden-metro) has excavators and skid steers but few lifts. In [Cache Valley](/locations/utah/logan-cache-valley), compact machines and lifts are easier to find than full-size excavators.",
    ],
    terrainTip:
      "Utah sites range from soft lakebed clay on the valley floors to rocky, steep benches near the mountains. Ask about tracked machines, rock buckets or breakers and the slope limits for each machine.",
    seasonTip:
      "Snow can slow canyon deliveries in winter, and machines book up during the warmer building months, so reserve early.",
    cities: [],
    featuredPlaces: ["Salt Lake City", "Ogden", "Provo"],
    faqs: [
      { question: "Where in Utah can I rent construction equipment?", answer: "Our directory lists companies in the Salt Lake City and Ogden areas, Cache Valley, Utah County, Park City and Heber City. The Salt Lake City area has the most listings. Expand a region on this page to see each company's town, contact details and equipment categories." },
      { question: "Do you list rental companies in St. George, Cedar City or Moab?", answer: "Not yet. Our Utah listings currently cover the northern part of the state. For a job in southern or eastern Utah, ask a listed company whether it has a branch near your site or can deliver there, and what the haul adds to the cost." },
      { question: "What should I ask about delivery to a canyon or mountain site?", answer: "Describe the road grade, turnaround space and surface, and ask what truck the company will send. In winter, also ask how a road closure or chain requirement affects the delivery date and your rental charges." },
      { question: "Who do I call before digging in Utah?", answer: "Call 811 or submit a request through Blue Stakes of Utah before you dig, and wait for utilities to be marked. This applies to small rental machines such as trenchers and mini excavators too." },
    ],
  },
  {
    name: "Oklahoma",
    abbreviation: "OK",
    slug: "oklahoma",
    contentUpdated: "2026-12-26",
    // Neutral brand photo until an Oklahoma state image is supplied.
    image: "/images/resources/what-size-excavator-do-i-need.webp",
    imageAlt: "Three excavators, from mini to full-size, lined up on a graded dirt site with homes in the distance",
    description:
      "From Oklahoma City and Tulsa to Lawton, Durant and Idabel, compare rental companies by region and the equipment they list.",
    intro:
      "Find construction equipment rentals in Oklahoma, from Oklahoma City and Tulsa to Lawton, Durant and the southeast corner of the state. Compare local companies by region and the equipment they rent.",
    overview: [
      "Most of the Oklahoma rental companies in our directory are around Oklahoma City and Tulsa, where you can compare national branches, equipment dealers and local yards for the same machine. Smaller cities such as Muskogee, Tahlequah, Lawton and Durant usually have one listed company each.",
      "If your job is outside the two big metros, start with the closest yard and check what it carries. When you need a machine it doesn't list, ask a metro company whether it delivers to your address and what the haul adds to the total.",
      "Equipment lists vary by region too. Both [the Oklahoma City metro](/locations/oklahoma/oklahoma-city-metro) and [Tulsa and the northeast](/locations/oklahoma/tulsa-northeast-oklahoma) have listings for every equipment type in our directory. [The south](/locations/oklahoma/southern-oklahoma) is thinner: skid steers and excavators are common, but scissor lifts and forklifts are listed only in Altus and Idabel, and wheel loaders only in Durant.",
    ],
    terrainTip:
      "Red clay is common in much of Oklahoma. It can be hard when dry and slick after rain, so ask about tracked machines, ground mats and padfoot rollers for clay.",
    seasonTip:
      "Spring brings severe storms, and wind can stop lift work in any season. Check the forecast and ask how weather delays affect your rental charges.",
    cities: [],
    featuredPlaces: ["Oklahoma City", "Tulsa", "Lawton"],
    faqs: [
      { question: "Where in Oklahoma can I rent construction equipment?", answer: "Our directory lists companies in the Oklahoma City metro, Tulsa and northeast Oklahoma, and southern Oklahoma. The Oklahoma City area has the most listings. Expand a region on this page to see each company's town, contact details and equipment categories." },
      { question: "Do you list rental companies in Enid, Stillwater or western Oklahoma?", answer: "Not yet. Our Oklahoma listings currently cover the Oklahoma City area, the northeast and the south. For a job in Enid, Stillwater, Woodward or Elk City, ask a listed company whether it has a branch near your site or can deliver there." },
      { question: "How does red clay affect equipment choice?", answer: "Wet clay can be slick and soft, so tracked machines often get better traction than wheeled ones. Padfoot rollers are commonly used to compact clay. Describe the soil and recent weather to the rental company before you choose a machine." },
      { question: "Who do I call before digging in Oklahoma?", answer: "Contact OKIE811 by calling 811 before you dig, and wait for utilities to be marked. This applies to small rental machines such as trenchers and mini excavators too." },
    ],
  },
];

/** Place names for state cards and metadata. */
export function getFeaturedPlaces(state: State) {
  return state.featuredPlaces ?? state.cities.slice(0, 3).map((city) => city.name);
}

export const statePopularEquipment: CategorySlug[] = [
  "excavator-rental",
  "skid-steer-rental",
  "telehandler-rental",
  "scissor-lift-rental",
  "boom-lift-rental",
  "forklift-rental",
];

export const cityPopularEquipment: CategorySlug[] = [
  "excavator-rental",
  "mini-excavator-rental",
  "skid-steer-rental",
  "telehandler-rental",
  "scissor-lift-rental",
  "boom-lift-rental",
];

export function getState(slug: string) {
  return states.find((state) => state.slug === slug);
}

export function getCity(stateSlug: string, citySlug: string) {
  return getState(stateSlug)?.cities.find((city) => city.slug === citySlug);
}

export const allCities = states.flatMap((state) => state.cities);
