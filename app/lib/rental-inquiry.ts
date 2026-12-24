/**
 * The renter inquiry path: every "Find Rentals" style CTA leads to one page
 * holding one GoHighLevel survey. A CTA records the page and placement it was
 * clicked from (see RentalInquiryLink), and the survey page passes both into
 * the survey's hidden fields (see RentalSurvey). Page URLs stay clean, so no
 * parameterized copies of /find-rentals get crawled.
 *
 * Only a site path and a placement name are stored: never search text, query
 * strings or anything the visitor typed.
 */
export const RENTAL_INQUIRY_PATH = "/find-rentals";

export const RENTAL_SURVEY_ID = "BcIFZCuapxVdYzAFSU2o";

/** Saved to GHL as "CRF CTA Placement". Renaming one splits its history in GHL. */
export type InquiryPlacement =
  | "homepage_primary_cta"
  | "homepage_section_cta"
  | "header_cta"
  | "footer_cta"
  | "state_page_cta"
  | "region_page_cta"
  | "city_page_cta"
  | "equipment_page_cta"
  | "resource_article_cta"
  /** Next to provider listings, on any page that shows them */
  | "directory_general_cta"
  | "locations_hub_cta"
  | "equipment_hub_cta"
  | "resources_hub_cta"
  | "search_page_cta"
  | "contact_page_cta";

const STORAGE_KEY = "crf-inquiry-source";

type InquirySource = { page: string; placement: string };

/** A same-site path without its query string or hash, or null if it isn't one. */
function cleanPath(path: string) {
  const pathname = path.split(/[?#]/)[0];
  return /^\/[a-z0-9/_-]{0,200}$/i.test(pathname) ? pathname : null;
}

function read(storage: Storage): InquirySource | null {
  const value = JSON.parse(storage.getItem(STORAGE_KEY) ?? "null");
  return typeof value?.page === "string" && typeof value?.placement === "string" ? value : null;
}

/** Call when a CTA is used. localStorage covers CTAs opened in a new tab. */
export function recordInquirySource(page: string, placement: InquiryPlacement) {
  const cleaned = cleanPath(page);
  // On the survey page itself, keep the CTA that brought the visitor here.
  if (!cleaned || cleaned === RENTAL_INQUIRY_PATH) return;
  try {
    const value = JSON.stringify({ page: cleaned, placement });
    sessionStorage.setItem(STORAGE_KEY, value);
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage can be blocked; the survey page then falls back to the referrer.
  }
}

function referrerPath() {
  try {
    const url = new URL(document.referrer);
    const path = url.origin === location.origin ? cleanPath(url.pathname) : null;
    return path === RENTAL_INQUIRY_PATH ? null : path;
  } catch {
    return null;
  }
}

function getInquirySource(): InquirySource {
  const from = referrerPath();
  try {
    const sameTab = read(sessionStorage);
    if (sameTab) return sameTab;
    // Only trust another tab's click if this tab was opened from that page.
    const otherTab = read(localStorage);
    if (otherTab && otherTab.page === from) return otherTab;
  } catch {
    // Fall through to the referrer.
  }
  return from ? { page: from, placement: "unknown" } : { page: RENTAL_INQUIRY_PATH, placement: "direct" };
}

const SURVEY_URL = `https://api.leadconnectorhq.com/widget/survey/${RENTAL_SURVEY_ID}`;

/**
 * Survey URL carrying the attribution. The parameter names are the query keys
 * set on the survey's two hidden fields in GHL; if they change there, change
 * them here.
 */
export function getSurveyUrl() {
  const { page, placement } = getInquirySource();
  return `${SURVEY_URL}?${new URLSearchParams({ crf_source_page: page, crf_cta_placement: placement })}`;
}
