import { getCategory, type CategorySlug } from "./categories";
import { filterProviders, providers } from "./provider-directory";
import { getRegion, type RegionSlug, type StateSlug } from "./regions";
import type { Faq } from "./seo";

/**
 * Regional landing pages at /locations/<state>/<region-slug>. They suit states
 * where listings are spread across many towns with one or two companies each,
 * so a page per town would be thin. Copy here is hand-written; every count,
 * company and town on the page comes from the provider data.
 */
export type RegionPage = {
  slug: RegionSlug;
  stateSlug: StateSlug;
  /** Card text on the state page */
  shortDescription: string;
  metaDescription: string;
  intro: string[];
  context: string[];
  considerations: { title: string; text: string }[];
  /** Category answered in the region's equipment FAQ */
  spotlight: CategorySlug;
  /** One question specific to the region */
  localFaq: Faq;
};

/** A region page is published only while its region has at least this many listings. */
const MIN_PROVIDERS = 4;

const regionPageContent: RegionPage[] = [
  {
    slug: "southeast-wyoming",
    stateSlug: "wyoming",
    shortDescription: "Cheyenne, Laramie, Wheatland and Torrington, where I-80 and I-25 meet.",
    metaDescription:
      "Compare construction equipment rental companies in Southeast Wyoming, including Cheyenne, Laramie, Wheatland and Torrington, by town and equipment type.",
    intro: [
      "Southeast Wyoming has the state's largest group of rental companies in our directory, most of them in Cheyenne at the junction of I-80 and I-25.",
      "Laramie, Wheatland and Torrington have local options too. Compare what each company rents below, then call to confirm availability and delivery.",
    ],
    context: [
      "Cheyenne is the place to start when a job needs several machine types at once. National branches, equipment dealers and regional rental companies all have locations there, so you can compare more than one source for the same machine.",
      "Outside Cheyenne, each town has far fewer listed companies. For a job in Laramie, Wheatland or Torrington, check the local company first, then ask Cheyenne branches whether they deliver to your site and what the haul adds to the cost.",
    ],
    considerations: [
      { title: "Hauls over the summit", text: "I-80 climbs over the Laramie Range between Cheyenne and Laramie. Wind and winter closures can delay a delivery, so leave slack before a crew or concrete truck depends on the machine." },
      { title: "Wind and aerial lifts", text: "Boom and scissor lifts have a maximum wind speed set by the manufacturer. Ask for the rating when you book, and plan lift work around the forecast." },
      { title: "Comparing Cheyenne quotes", text: "With several companies in one city, ask each for the same machine class, rental period, delivery address and attachments. That makes the totals comparable." },
    ],
    spotlight: "telehandler-rental",
    localFaq: {
      question: "Should I rent in Cheyenne for a job in Laramie or Wheatland?",
      answer: "Check the local company first, because a shorter haul usually costs less. If it doesn't rent the machine you need, ask Cheyenne companies whether they deliver to your address, what they charge and how winter road closures are handled.",
    },
  },
  {
    slug: "southwest-wyoming",
    stateSlug: "wyoming",
    shortDescription: "The I-80 corridor through Rawlins, Rock Springs and Evanston.",
    metaDescription:
      "Find construction equipment rentals along I-80 in Southwest Wyoming. Compare companies in Rock Springs, Evanston and Rawlins and the equipment each one lists.",
    intro: [
      "Rental companies in Southwest Wyoming are strung along I-80, from Rawlins through Rock Springs to Evanston near the Utah line.",
      "The towns are far apart, so the closest yard matters. Use the listings below to see what each town's companies rent.",
    ],
    context: [
      "Rawlins and Rock Springs are roughly 100 miles apart, and Evanston is about the same distance again to the west. A machine from the next town over can mean a long round trip for the delivery truck.",
      "It helps to plan the whole equipment list before you call. Getting an excavator, a compactor and a generator from one yard can avoid paying for several long hauls.",
    ],
    considerations: [
      { title: "Distance between yards", text: "Ask how delivery and pickup are priced for your address, and whether the rental clock starts at delivery or when the machine leaves the yard." },
      { title: "Service calls", text: "On a remote site, ask who responds to a breakdown, how far away they are and whether a replacement machine is available." },
      { title: "I-80 closures", text: "Winter wind and snow can close I-80. Confirm how the company bills if a closure delays delivery or pickup." },
    ],
    spotlight: "excavator-rental",
    localFaq: {
      question: "Is Rawlins really in Southwest Wyoming?",
      answer: "Rawlins is closer to south-central Wyoming. We group it here because it sits on the same I-80 corridor as Rock Springs and Evanston, which is how equipment usually travels in this part of the state.",
    },
  },
  {
    slug: "central-wyoming",
    stateSlug: "wyoming",
    shortDescription: "Casper and Douglas on I-25, plus Riverton and Lander to the west.",
    metaDescription:
      "Compare construction equipment rentals in Central Wyoming. See companies in Casper, Douglas, Riverton and Lander with phone numbers and equipment categories.",
    intro: [
      "Central Wyoming covers two groups of towns: Casper and Douglas on I-25, and Riverton and Lander in the Wind River country to the west.",
      "Listings range from heavy equipment dealers to small local rental yards. Compare them by town and equipment type below.",
    ],
    context: [
      "Casper is the region's main city and its companies lean toward larger earthmoving equipment. Douglas, about 50 miles east on I-25, has a local option for compact machines.",
      "Riverton and Lander are only about 25 miles apart but well over 100 miles from Casper. For work in Fremont County, compare those two towns first before pricing a machine from Casper.",
    ],
    considerations: [
      { title: "Two separate markets", text: "Casper and Fremont County are a long haul apart. Tell the company your exact site address so delivery is quoted for the right side of the region." },
      { title: "Compact or full size", text: "Local yards often focus on compact machines. If the job needs a full-size excavator or a wheel loader, confirm the operating weight and bucket size before you book." },
      { title: "Frozen ground", text: "Frost can stop a small machine from digging. For winter excavation, ask about rippers, frost teeth or breakers and the machine size needed to run them." },
    ],
    spotlight: "mini-excavator-rental",
    localFaq: {
      question: "Where should I rent equipment for a job between Casper and Riverton?",
      answer: "Get quotes from both directions. The two cities are roughly 120 miles apart on US 20/26, so the better option depends on which yard has the machine and what each charges to deliver to your site.",
    },
  },
  {
    slug: "northeast-wyoming",
    stateSlug: "wyoming",
    shortDescription: "Gillette, Buffalo and Sheridan along I-90.",
    metaDescription:
      "Find construction equipment rental companies in Northeast Wyoming. Compare local listings in Gillette, Buffalo and Sheridan along I-90 by equipment type.",
    intro: [
      "Northeast Wyoming's listed rental companies are in Gillette, Buffalo and Sheridan, all on I-90.",
      "This is a small group of local companies, and what they rent varies a lot. Check the equipment list before you call.",
    ],
    context: [
      "Gillette has the widest choice of equipment in the region. Buffalo and Sheridan each have a local company with a narrower list, which may be all you need for digging, grading or loader work.",
      "Buffalo is about 70 miles west of Gillette, and Sheridan is about 35 miles beyond Buffalo. If a closer yard doesn't rent the machine you need, ask Gillette companies about delivery along I-90.",
    ],
    considerations: [
      { title: "Narrow local fleets", text: "A small yard may have only one or two of a given machine. Reserve early, and ask what happens if the unit isn't back from its previous rental." },
      { title: "Hauling it yourself", text: "For compact machines, picking up may be cheaper than delivery. Check your truck and trailer ratings against the machine's weight with attachments." },
      { title: "Mountain and foothill sites", text: "Slopes near the Bighorns affect machine choice. Share the grade and surface, and ask about tracked machines and the manufacturer's slope limits." },
    ],
    spotlight: "boom-lift-rental",
    localFaq: {
      question: "Can I rent a machine in Gillette for a job in Buffalo or Sheridan?",
      answer: "Possibly. Gillette companies list more equipment types, but delivery areas vary. Ask whether they serve your address on the I-90 corridor and compare the total with the local company's price.",
    },
  },
  {
    slug: "salt-lake-city-metro",
    stateSlug: "utah",
    shortDescription: "Salt Lake City, West Valley City, Murray, Sandy and neighboring cities.",
    metaDescription:
      "Compare construction equipment rental companies in the Salt Lake City metro, including West Valley City, Murray, Midvale and Sandy, by equipment type.",
    intro: [
      "The Salt Lake City area has more than half of the Utah rental companies in our directory, from national branches and equipment dealers to local rental yards.",
      "With this many options, start with the machine you need. Some companies below rent a full range, while others focus on forklifts, trenchers or concrete equipment.",
    ],
    context: [
      "Many of the listed companies are in Salt Lake City and West Valley City. Murray, Midvale and Sandy have options farther south in the valley, and South Salt Lake and North Salt Lake each have national branches.",
      "The companies fall into three broad groups. National and Cat rental branches list nearly every category, brand dealers rent the machines they sell, and local yards tend to concentrate on compact equipment. If one job needs several machine types, compare a single supplier against two specialists.",
    ],
    considerations: [
      { title: "Soft valley ground", text: "Much of the valley floor is old lakebed, and clay or a high water table can leave a site soft. Ask about tracked machines or ground mats, and check lift setup with the rental company." },
      { title: "Bench and foothill lots", text: "Sites on the east and west benches can be steep and rocky. Share the grade and ask about slope limits, rock buckets and breakers before you choose a machine." },
      { title: "Tight city sites", text: "Downtown and infill jobs may have little room to unload. Agree on a delivery window and a drop location, and check whether the city requires a permit to use the street." },
    ],
    spotlight: "trencher-rental",
    localFaq: {
      question: "Should I rent from a national branch, a dealer or a local yard in Salt Lake City?",
      answer: "It depends on the job. A national branch may cover more machine types, a dealer knows its own brand well, and a local yard may suit a short compact-equipment rental. Get quotes for the same machine class, dates and delivery address, then compare the totals.",
    },
  },
  {
    slug: "ogden-metro",
    stateSlug: "utah",
    shortDescription: "Ogden, Farr West, West Haven, Clearfield and Morgan.",
    metaDescription:
      "Find construction equipment rentals in the Ogden metro. Compare companies in Ogden, Clearfield, Farr West, West Haven and Morgan and what each one rents.",
    intro: [
      "Rental companies in the Ogden area are spread across several cities, with one listed in each of Ogden, Farr West, West Haven, Clearfield and Morgan.",
      "Their equipment lists vary, so check which company rents your machine first and then compare the distance to your site.",
    ],
    context: [
      "Ogden, Farr West, West Haven and Clearfield are all close to I-15, so a yard in a neighboring city may still be a short haul. The company in Clearfield lists the widest range of equipment in this group.",
      "Morgan is different. It sits in a mountain valley east of Ogden, reached by I-84 through Weber Canyon. For work there, check the local company first, then ask yards on the Ogden side what they charge to deliver through the canyon.",
    ],
    considerations: [
      { title: "Canyon wind", text: "Strong east winds can blow out of the canyons onto the valley. Boom and scissor lifts have a maximum wind speed, so ask for the rating and check the forecast before lift work." },
      { title: "Between two markets", text: "Southern Davis County sites are between Ogden and Salt Lake City. Get a quote from each side, because the closer yard may not be the cheaper one once delivery is included." },
      { title: "Self-hauling", text: "If you plan to pick up a compact machine, confirm the weight with attachments and trailer included, and check it against your truck's towing limit." },
    ],
    spotlight: "excavator-rental",
    localFaq: {
      question: "Can I rent in Ogden for a job in Brigham City?",
      answer: "Ask the companies in Ogden and Farr West whether they deliver to your address. A company based in Hyde Park, near Logan, also lists service in Brigham City, so compare delivery from both directions.",
    },
  },
  {
    slug: "logan-cache-valley",
    stateSlug: "utah",
    shortDescription: "Logan, Hyde Park and Hyrum in the valley northeast of Brigham City.",
    metaDescription:
      "Compare construction equipment rental companies in Logan and Cache Valley, including Hyde Park and Hyrum, with contact details and equipment categories.",
    intro: [
      "Cache Valley has its own small group of rental companies in Logan, Hyde Park and Hyrum.",
      "All of them list compact equipment. Larger excavators, wheel loaders and telehandlers are harder to find here, so check those early.",
    ],
    context: [
      "Logan, Hyde Park and Hyrum are a short drive apart, so most jobs in the valley can be quoted by every company on this page. Compare the machine and the total cost before you worry about which town the yard is in.",
      "The valley is separated from the Wasatch Front by mountains, with US-89/91 through Sardine Canyon as the main route from Brigham City. A machine brought in from Ogden or Salt Lake City adds that trip to the bill, so ask for the delivery price up front.",
    ],
    considerations: [
      { title: "Large machines", text: "Only one company here lists full-size excavators, wheel loaders and telehandlers. Reserve early, and have a second option on the Wasatch Front in mind." },
      { title: "Cold winters", text: "Cache Valley can get very cold. Ask about cold-weather starting, fuel and block heaters, and expect frozen ground to slow small digging machines." },
      { title: "Sardine Canyon", text: "Snow can slow or close the canyon route. If your machine is coming from outside the valley, leave extra time and ask how weather delays are billed." },
    ],
    spotlight: "boom-lift-rental",
    localFaq: {
      question: "Should I rent in Logan or bring equipment from Ogden?",
      answer: "Start in Cache Valley for compact machines, since several local companies list them. For a larger machine that isn't available locally, ask Ogden-area companies whether they deliver to the valley and compare the full cost, including the haul through Sardine Canyon.",
    },
  },
  {
    slug: "provo-utah-county",
    stateSlug: "utah",
    shortDescription: "Lehi, American Fork, Lindon, Provo and Springville along I-15.",
    metaDescription:
      "Compare construction equipment rental companies in Provo and Utah County. See listings in Lehi, American Fork, Lindon and Springville by equipment type.",
    intro: [
      "Utah County's listed rental companies follow I-15 from Lehi in the north through American Fork, Lindon and Provo to Springville in the south.",
      "All seven rent skid steers, and most also rent compact excavators and lifts. Use the listings below to see what each one carries.",
    ],
    context: [
      "Because the yards are spread along one highway corridor, location is a useful tie-breaker. Lehi and American Fork are closer to jobs at the north end of the county, and Springville is better placed for the south end.",
      "Several companies here list both earthmoving equipment and lifts. If your project moves from site work to framing, ask one yard to quote the whole sequence, then compare it with renting each machine separately.",
    ],
    considerations: [
      { title: "Fast-growing areas", text: "New subdivisions may not show up correctly on maps. Send the delivery driver a pin and a contact number, and confirm the access road can take a loaded truck." },
      { title: "Ground near Utah Lake", text: "Low-lying sites near the lake can have soft soil and shallow groundwater. Ask about tracked machines and plan for dewatering before you trench." },
      { title: "I-15 traffic", text: "Deliveries share a busy commuter corridor. Ask for a morning drop the day before you need the machine if a crew will be waiting on it." },
    ],
    spotlight: "telehandler-rental",
    localFaq: {
      question: "Can I use a Salt Lake City company for a job in Utah County?",
      answer: "Often, but ask first. The two areas meet at the Point of the Mountain on I-15, so jobs in Lehi may be in range for both. Compare the delivery charge and response time for repairs with a Utah County yard.",
    },
  },
];

export function getRegionPages(stateSlug: string) {
  return regionPageContent.filter(
    (page) => page.stateSlug === stateSlug && filterProviders({ region: page.slug }).length >= MIN_PROVIDERS,
  );
}

export function getRegionPage(stateSlug: string, slug: string) {
  return getRegionPages(stateSlug).find((page) => page.slug === slug);
}

export const allRegionPages = [...new Set(regionPageContent.map((page) => page.stateSlug))].flatMap(getRegionPages);

const joinList = (items: string[]) =>
  items.length < 3 ? items.join(" and ") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/** Yard towns in a region with their providers, largest group first. */
export function getRegionTowns(regionSlug: RegionSlug) {
  const towns = new Map<string, typeof providers>();
  for (const provider of filterProviders({ region: regionSlug })) {
    towns.set(provider.city, [...(towns.get(provider.city) ?? []), provider]);
  }
  return [...towns]
    .map(([town, list]) => ({ town, providers: list }))
    .sort((a, b) => b.providers.length - a.providers.length || a.town.localeCompare(b.town));
}

/** Providers based in another region with documented service in a town of this one. */
export function getVisitingProviders(regionSlug: RegionSlug) {
  return providers.flatMap((provider) => {
    if (provider.regionSlug === regionSlug) return [];
    const towns = (provider.serviceTowns ?? []).filter((service) => service.regionSlug === regionSlug).map((service) => service.town);
    return towns.length ? [{ provider, towns: joinList(towns) }] : [];
  });
}

/** Region FAQs. Company and town facts are computed so they can't drift from the listings. */
export function getRegionFaqs(page: RegionPage): Faq[] {
  const name = getRegion(page.slug)!.name;
  const towns = getRegionTowns(page.slug);
  const category = getCategory(page.spotlight)!;
  const equipment = category.name.toLowerCase();
  const matches = filterProviders({ region: page.slug, category: page.spotlight });
  return [
    {
      question: `Which ${name} towns have a listed equipment rental company?`,
      answer: `Our directory lists companies in ${joinList(towns.map(({ town, providers: list }) => `${town} (${list.length})`))}. If your town isn't listed, contact the nearest companies and ask whether they deliver to your site.`,
    },
    {
      question: `Who rents ${equipment} in ${name}?`,
      answer: matches.length
        ? `${matches.length === 1 ? "One company" : `${matches.length} companies`} in our ${name} listings ${matches.length === 1 ? "rents" : "rent"} ${equipment}: ${joinList(matches.map((provider) => `${provider.name.includes(provider.city) ? provider.name : `${provider.name} in ${provider.city}`}`))}. Call to confirm the size you need is available.`
        : `None of our ${name} listings include ${equipment}. Check the full provider directory for companies elsewhere in the state and ask about delivery.`,
    },
    page.localFaq,
  ];
}
