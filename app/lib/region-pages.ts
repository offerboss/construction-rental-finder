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
  /** Text may contain inline [label](/path) links; see components/RichText.tsx */
  considerations: { title: string; text: string }[];
  /** Neighboring areas worth checking, tied to a road or border. Inline links allowed; link published pages only. */
  nearby: string[];
  /** Category answered in the region's equipment FAQ */
  spotlight: CategorySlug;
  /** One question specific to the region */
  localFaq: Faq;
  /** ISO date this page's copy or listings last changed meaningfully. Set by hand; it feeds the sitemap's lastmod. */
  contentUpdated?: string;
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
      { title: "Wind and aerial lifts", text: "Boom and scissor lifts have a maximum wind speed set by the manufacturer. Ask for the rating when you book, and plan lift work around the forecast. Our guide to [choosing a boom lift](/resources/how-to-choose-a-boom-lift) explains the ratings." },
      { title: "Comparing Cheyenne quotes", text: "With several companies in one city, ask each for the same machine class, rental period, delivery address and attachments. That makes the totals comparable. The [rental checklist](/resources/equipment-rental-checklist) covers what else to confirm." },
    ],
    nearby: [
      "Cheyenne is about 45 miles north of [Fort Collins](/locations/colorado/fort-collins) on I-25, and US-85 runs south to [Greeley](/locations/colorado/greeley). For a job near the state line, ask Colorado yards whether they deliver into Wyoming.",
      "North of Wheatland, I-25 continues to Douglas and Casper. Compare the companies in [Central Wyoming](/locations/wyoming/central-wyoming) for sites between the two.",
    ],
    spotlight: "telehandler-rental",
    localFaq: {
      question: "Should I rent in Cheyenne for a job in Laramie or Wheatland?",
      answer: "Check the local company first, because a shorter haul usually costs less. If it doesn't rent the machine you need, ask Cheyenne companies whether they deliver to your address, what they charge and how winter road closures are handled.",
    },
    contentUpdated: "2026-12-26",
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
      { title: "Distance between yards", text: "Ask how delivery and pickup are priced for your address, and whether the rental clock starts at delivery or when the machine leaves the yard. On long hauls, compare [weekly and monthly terms](/resources/short-term-vs-long-term-rentals) too." },
      { title: "Service calls", text: "On a remote site, ask who responds to a breakdown, how far away they are and whether a replacement machine is available." },
      { title: "I-80 closures", text: "Winter wind and snow can close I-80. Confirm how the company bills if a closure delays delivery or pickup." },
    ],
    nearby: [
      "Evanston is close to the Utah line. I-80 leads west to the [Salt Lake City metro](/locations/utah/salt-lake-city-metro), and I-84 branches off toward [Ogden and Morgan](/locations/utah/ogden-metro), so a Utah company may be worth a call for work around Evanston.",
      "East of Rawlins, I-80 runs to Laramie. For sites on that side, check [the Laramie and Cheyenne listings](/locations/wyoming/southeast-wyoming).",
    ],
    spotlight: "excavator-rental",
    localFaq: {
      question: "Is Rawlins really in Southwest Wyoming?",
      answer: "Rawlins is closer to south-central Wyoming. We group it here because it sits on the same I-80 corridor as Rock Springs and Evanston, which is how equipment usually travels in this part of the state.",
    },
    contentUpdated: "2026-12-26",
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
      { title: "Compact or full size", text: "Local yards often focus on compact machines. If the job needs a full-size excavator or a wheel loader, confirm the operating weight and bucket size before you book. See [what size excavator you need](/resources/what-size-excavator-do-i-need) first." },
      { title: "Frozen ground", text: "Frost can stop a small machine from digging. For winter excavation, ask about rippers, frost teeth or breakers and the machine size needed to run them." },
    ],
    nearby: [
      "Douglas and Wheatland are about 60 miles apart on I-25. For a job between them, get a second price from [Southeast Wyoming](/locations/wyoming/southeast-wyoming).",
      "I-25 also runs north from Casper to Buffalo, more than 100 miles away. For work along that stretch, see [who rents in Buffalo, Sheridan and Gillette](/locations/wyoming/northeast-wyoming).",
    ],
    spotlight: "mini-excavator-rental",
    localFaq: {
      question: "Where should I rent equipment for a job between Casper and Riverton?",
      answer: "Get quotes from both directions. The two cities are roughly 120 miles apart on US 20/26, so the better option depends on which yard has the machine and what each charges to deliver to your site.",
    },
    contentUpdated: "2026-12-26",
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
      { title: "Hauling it yourself", text: "For compact machines, picking up may be cheaper than delivery. Check your truck and trailer ratings against the machine's weight with attachments. Read [how to haul rental equipment](/resources/hauling-rental-equipment) before you load." },
      { title: "Mountain and foothill sites", text: "Slopes near the Bighorns affect machine choice. Share the grade and surface, and ask about tracked machines and the manufacturer's slope limits." },
    ],
    nearby: [
      "Buffalo is where I-90 meets I-25. The next listed companies to the south are in Casper, more than 100 miles away, so treat [Central Wyoming](/locations/wyoming/central-wyoming) as a backup for machines you can't find locally.",
    ],
    spotlight: "boom-lift-rental",
    localFaq: {
      question: "Can I rent a machine in Gillette for a job in Buffalo or Sheridan?",
      answer: "Possibly. Gillette companies list more equipment types, but delivery areas vary. Ask whether they serve your address on the I-90 corridor and compare the total with the local company's price.",
    },
    contentUpdated: "2026-12-26",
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
      { title: "Tight city sites", text: "Downtown and infill jobs may have little room to unload. Agree on a delivery window and a drop location, and check whether the city requires a permit to use the street. Work in the road may also need [traffic control](/resources/lane-closures-and-traffic-control)." },
    ],
    nearby: [
      "South of Sandy, I-15 crosses the Point of the Mountain into [Utah County](/locations/utah/provo-utah-county). Lehi and American Fork yards may be closer for jobs in Draper or Bluffdale.",
      "To the north, Davis County sits between Salt Lake City and [the Ogden-area yards](/locations/utah/ogden-metro), so sites there can be quoted from both sides.",
    ],
    spotlight: "trencher-rental",
    localFaq: {
      question: "Should I rent from a national branch, a dealer or a local yard in Salt Lake City?",
      answer: "It depends on the job. A national branch may cover more machine types, a dealer knows its own brand well, and a local yard may suit a short compact-equipment rental. Get quotes for the same machine class, dates and delivery address, then compare the totals.",
    },
    contentUpdated: "2026-12-26",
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
      { title: "Self-hauling", text: "If you plan to pick up a compact machine, confirm the weight with attachments and trailer included, and check it against your truck's towing limit. Our [hauling guide](/resources/hauling-rental-equipment) walks through the numbers." },
    ],
    nearby: [
      "US-89/91 connects Brigham City to [Logan and Cache Valley](/locations/utah/logan-cache-valley) through Sardine Canyon. Check both sides for work in Box Elder County.",
      "I-84 runs east past Morgan to I-80, which continues to Evanston. For a job toward the state line, compare [companies in Southwest Wyoming](/locations/wyoming/southwest-wyoming).",
    ],
    spotlight: "excavator-rental",
    localFaq: {
      question: "Can I rent in Ogden for a job in Brigham City?",
      answer: "Ask the companies in Ogden and Farr West whether they deliver to your address. A company based in Hyde Park, near Logan, also lists service in Brigham City, so compare delivery from both directions.",
    },
    contentUpdated: "2026-12-26",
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
      { title: "Large machines", text: "Only one company here lists full-size excavators, wheel loaders and telehandlers. Reserve early, and have a second option on the Wasatch Front in mind. For loading work, [a skid steer may do the job](/resources/wheel-loader-vs-skid-steer) instead of a wheel loader." },
      { title: "Cold winters", text: "Cache Valley can get very cold. Ask about cold-weather starting, fuel and block heaters, and expect frozen ground to slow small digging machines." },
      { title: "Sardine Canyon", text: "Snow can slow or close the canyon route. If your machine is coming from outside the valley, leave extra time and ask how weather delays are billed." },
    ],
    nearby: [
      "The [Ogden area](/locations/utah/ogden-metro) is the closest larger market, south through Sardine Canyon and Brigham City. Use it for machines that aren't listed in the valley.",
    ],
    spotlight: "boom-lift-rental",
    localFaq: {
      question: "Should I rent in Logan or bring equipment from Ogden?",
      answer: "Start in Cache Valley for compact machines, since several local companies list them. For a larger machine that isn't available locally, ask Ogden-area companies whether they deliver to the valley and compare the full cost, including the haul through Sardine Canyon.",
    },
    contentUpdated: "2026-12-26",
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
      { title: "Ground near Utah Lake", text: "Low-lying sites near the lake can have soft soil and shallow groundwater. Ask about tracked machines and plan for dewatering before you trench. Review [trench safety basics](/resources/trench-safety-basics) as well." },
      { title: "I-15 traffic", text: "Deliveries share a busy commuter corridor. Ask for a morning drop the day before you need the machine if a crew will be waiting on it." },
    ],
    nearby: [
      "For machines with few local listings, such as wheel loaders, look north over the Point of the Mountain to the [Salt Lake City metro](/locations/utah/salt-lake-city-metro), which has the state's longest list of companies.",
    ],
    spotlight: "telehandler-rental",
    localFaq: {
      question: "Can I use a Salt Lake City company for a job in Utah County?",
      answer: "Often, but ask first. The two areas meet at the Point of the Mountain on I-15, so jobs in Lehi may be in range for both. Compare the delivery charge and response time for repairs with a Utah County yard.",
    },
    contentUpdated: "2026-12-26",
  },
  {
    slug: "oklahoma-city-metro",
    stateSlug: "oklahoma",
    shortDescription: "Oklahoma City, Edmond, Norman, Guthrie and the east side of the metro.",
    metaDescription:
      "Compare construction equipment rental companies in the Oklahoma City metro, including Edmond, Norman, Guthrie and Nicoma Park, by town and equipment type.",
    intro: [
      "The Oklahoma City metro has the largest group of Oklahoma rental companies in our directory, and most of them are in Oklahoma City itself.",
      "The mix runs from national branches to dealers and family-owned yards. Use the equipment lists below to narrow it down before you call.",
    ],
    context: [
      "Several Oklahoma City branches list every category in our directory, which helps when one job needs earthmoving, lifts and power. Other companies focus on one line, such as forklifts and lifts, trenchers or compact machines.",
      "Outside the city, Edmond, Norman, Guthrie, Nicoma Park and Newalla have local options. If your site is at the edge of the metro, get a price from the nearest yard and from a larger Oklahoma City branch, with delivery included in both.",
    ],
    considerations: [
      { title: "Clay after rain", text: "Red clay sites can turn slick quickly. Ask about tracked machines and ground mats, and plan where a delivery truck can turn around without sinking. For compaction, see [rollers and plate compactors compared](/resources/choosing-compaction-equipment)." },
      { title: "Wind and lifts", text: "Open sites here can be windy. Every boom and scissor lift has a maximum wind speed, and some are rated for indoor use only, so ask for the rating when you book. Our [scissor lift guide](/resources/how-to-choose-a-scissor-lift) covers indoor and outdoor models." },
      { title: "A spread-out metro", text: "Guthrie and Norman are about 50 miles apart, with Oklahoma City between them. Give the exact site address so delivery is quoted correctly." },
    ],
    nearby: [
      "I-44 runs southwest from Oklahoma City through Chickasha to Lawton. For jobs south of Chickasha, compare [the Lawton and Duncan companies](/locations/oklahoma/southern-oklahoma).",
      "Tulsa is roughly 100 miles northeast on the Turner Turnpike. For a site near the midpoint, get a price from [the Tulsa side](/locations/oklahoma/tulsa-northeast-oklahoma) as well.",
    ],
    spotlight: "wheel-loader-rental",
    localFaq: {
      question: "Should I rent in Oklahoma City for a job in Norman, Edmond or Guthrie?",
      answer: "Compare both. Each of those cities has at least one listed company, and a shorter haul can cost less. Oklahoma City has more companies and more machine types, so it may be the better source for large equipment or a multi-machine order.",
    },
    contentUpdated: "2026-12-26",
  },
  {
    slug: "tulsa-northeast-oklahoma",
    stateSlug: "oklahoma",
    shortDescription: "Tulsa and its suburbs, plus Muskogee, Tahlequah, Claremore and Grove.",
    metaDescription:
      "Find construction equipment rentals in Tulsa and Northeast Oklahoma. Compare companies in Owasso, Broken Arrow, Muskogee, Tahlequah and Grove by equipment.",
    intro: [
      "Tulsa and the cities around it have most of this region's listed rental companies. Muskogee, Tahlequah and Grove each have a local option farther out.",
      "Many of these are independent rental yards, and their equipment lists differ. Check the categories below before you call.",
    ],
    context: [
      "Around Tulsa, companies in Broken Arrow, Bixby, Owasso, Catoosa, Claremore, Sand Springs and Sapulpa are close enough to compare for most metro jobs. Let the machine and total price decide, then use distance as the tie-breaker.",
      "Muskogee, Tahlequah and Grove are separate markets. The listed company in each one carries a broad range of equipment, so start there for local work and look to Tulsa when you need a larger machine or a second quote.",
    ],
    considerations: [
      { title: "Rock near the surface", text: "Some sites in this part of the state have shallow rock. If you plan to trench or dig footings, ask about rock teeth, a breaker or a larger machine. Our [trencher guide](/resources/how-to-choose-a-trencher) covers matching the machine to the ground." },
      { title: "Hills and lake lots", text: "Sloped and wooded lots are common toward Tahlequah and Grand Lake. Share the grade and access width, and ask for the machine's slope limits. Start with [what size skid steer fits the site](/resources/what-size-skid-steer-do-i-need)." },
      { title: "Delivery limits", text: "Some independent yards rent only within a set distance. Confirm that your address is covered before you plan around a machine." },
    ],
    nearby: [
      "The Turner Turnpike links Tulsa and Oklahoma City, roughly 100 miles apart. For work between them, or for a large machine that's booked locally, check [the Oklahoma City listings](/locations/oklahoma/oklahoma-city-metro).",
    ],
    spotlight: "forklift-rental",
    localFaq: {
      question: "Can I rent from a Tulsa company for a job in Muskogee, Tahlequah or Grove?",
      answer: "Possibly, but check the local company first. Each of those cities has a listed rental company with a wide equipment list. If you also want a Tulsa quote, ask whether the company delivers to your address and include that charge in the comparison.",
    },
    contentUpdated: "2026-12-26",
  },
  {
    slug: "southern-oklahoma",
    stateSlug: "oklahoma",
    shortDescription: "Three separate markets: Lawton, Duncan and Altus; Durant; and Idabel and Broken Bow.",
    metaDescription:
      "Compare construction equipment rental companies in Southern Oklahoma. See who rents what in Lawton, Duncan, Altus, Durant, Idabel and Broken Bow.",
    intro: [
      "Southern Oklahoma is three separate rental markets: Lawton, Duncan and Altus in the southwest, Durant near the Texas line, and Idabel and Broken Bow in the southeast corner.",
      "Each town has one listed company. Start with the group nearest your site, because the far ends of this region are more than 200 miles apart.",
    ],
    context: [
      "In the southwest, Lawton, Duncan and Altus give you three companies to compare. Their lists differ: the Lawton and Altus companies rent earthmoving equipment, while the Duncan company lists generators, telehandlers and boom lifts.",
      "Durant has one listed company, focused on earthmoving and trenching. Idabel and Broken Bow are close together, so compare both for work in McCurtain County. The Idabel company lists the wider range, including lifts and forklifts.",
    ],
    considerations: [
      { title: "One yard per town", text: "With a single listed company in each town, a machine may already be out. Reserve early and ask what happens if it comes back late from another job." },
      { title: "Timber and hills", text: "Sites around Broken Bow can be steep, wooded and wet. Ask about tracked machines, and check that a delivery truck can reach the site and turn around. For clearing and grading, see [site preparation equipment](/resources/site-preparation-equipment)." },
      { title: "Across the state line", text: "Durant is close to North Texas, so a Texas branch may be within reach. Ask whether it delivers into Oklahoma and what the trip adds to the price." },
    ],
    nearby: [
      "From Lawton, I-44 leads northeast to the [Oklahoma City metro](/locations/oklahoma/oklahoma-city-metro), the nearest large market for the southwest part of this region.",
      "From Durant, US-75 crosses into Texas and reaches [Anna](/locations/texas/anna) and [McKinney](/locations/texas/mckinney). Confirm that a Texas company delivers across the Red River before you compare prices.",
    ],
    spotlight: "boom-lift-rental",
    localFaq: {
      question: "Where can I rent equipment for a job in Ardmore, Ada or McAlester?",
      answer: "We don't list a company in those cities yet. Ask the companies in Duncan, Durant or the Oklahoma City metro whether they deliver to your address, and compare the full cost with delivery included.",
    },
    contentUpdated: "2026-12-26",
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
