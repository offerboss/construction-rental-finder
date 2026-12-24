#!/usr/bin/env node
// Utah research export -> CRF provider directory import.
//
// Utah arrived as three flat CSVs in its own schema, so it has its own importer
// and its own generated file. Running this never touches the AZ/CO/TX or
// Wyoming data.
//
// Reads (never modifies) the CSVs plus region-map.json, display-names.json,
// provider-ids.json and overrides.json, and writes:
//   - app/lib/provider-data-utah.generated.ts   public-facing fields only
//   - <export>/reports/import-eligibility.csv    internal, gitignored
//
// The approved file governs. It has no record_id, so rows join to the proposed
// changes by name, and both files must agree. Holds, duplicates and rejected
// records are read only to prove that none of them is staged.
//
// The CSVs and overrides.json are local-only: this can't run in a fresh clone.
//
// Usage: node scripts/import-utah-providers.mjs

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const exportDir = join(repoRoot, "data/atlas-import/utah-2026-12");
const outFile = join(repoRoot, "app/lib/provider-data-utah.generated.ts");
const reportDir = join(exportDir, "reports");

const errors = [];
const fail = (msg) => errors.push(msg);
const json = (name) => JSON.parse(readFileSync(join(exportDir, name), "utf8"));

/** RFC 4180 CSV: quoted fields with embedded commas, quotes and newlines. */
function readCsv(path) {
  const s = readFileSync(join(exportDir, path), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inQuotes) {
      if (c === '"' && s[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  const [header, ...body] = rows.filter((r) => r.length > 1 || r[0] !== "");
  return body.map((r, i) => {
    if (r.length !== header.length) fail(`${path} row ${i + 2}: ${r.length} columns, expected ${header.length}`);
    return Object.fromEntries(header.map((h, j) => [h, (r[j] ?? "").trim()]));
  });
}

const csvCell = (value) => (/[",\n]/.test(String(value)) ? `"${String(value).replace(/"/g, '""')}"` : String(value));
const list = (value) => value.split(";").map((v) => v.trim()).filter(Boolean);
const digits = (phone) => phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");

const approved = readCsv("CRF_UT_approved_2026-12-23.csv");
const proposed = readCsv("CRF_UT_proposed_changes_2026-12-23.csv");
const held = readCsv("CRF_UT_holds_exceptions_2026-12-23.csv");
const regionMap = json("region-map.json").UT;
const displayNames = json("display-names.json").names;
const providerIds = json("provider-ids.json").ids;
const { records: overrides, ownerDecision } = json("overrides.json");

const categorySlugs = new Set(
  [...readFileSync(join(repoRoot, "app/lib/categories.ts"), "utf8").matchAll(/\{ name: "[^"]+", singular: "[^"]+", slug: "([a-z-]+)"/g)].map((m) => m[1]),
);
const regionOrder = [...readFileSync(join(repoRoot, "app/lib/regions.ts"), "utf8").matchAll(/\{ slug: "([a-z-]+)", name: "[^"]+", stateSlug: "utah" \}/g)].map((m) => m[1]);
if (categorySlugs.size !== 12) fail(`Expected 12 categories, found ${categorySlugs.size}`);
for (const [town, slug] of Object.entries(regionMap)) if (!regionOrder.includes(slug)) fail(`region-map: ${town} -> unknown Utah region "${slug}"`);

const sourceIds = new Set(proposed.map((r) => r.record_id));
for (const [label, keys] of Object.entries({ "overrides.json": overrides, "display-names.json": displayNames, "provider-ids.json": providerIds })) {
  for (const id of Object.keys(keys)) if (!sourceIds.has(id)) fail(`${label}: ${id} is not in the export`);
}
if (new Set(Object.values(providerIds)).size !== Object.keys(providerIds).length) fail("provider-ids.json: duplicate CRF id");
if (approved.length !== proposed.length) fail(`approved has ${approved.length} rows, proposed has ${proposed.length}`);

const approvedByName = new Map(approved.map((r) => [r.name, r]));
if (approvedByName.size !== approved.length) fail("approved file repeats a company name");
const heldIds = new Set(held.map((r) => r.record_id));
const heldNames = new Set(held.map((r) => r.name));
const livePhones = new Set(
  ["provider-data.generated.ts", "provider-data-wyoming.generated.ts"]
    .flatMap((file) => [...readFileSync(join(repoRoot, "app/lib", file), "utf8").matchAll(/"phone": "([^"]+)"/g)])
    .map((m) => digits(m[1])),
);
const seenPhones = new Map();

const records = proposed.flatMap((change) => {
  const id = change.record_id;
  const row = approvedByName.get(change.name);
  if (!row) {
    fail(`${id}: "${change.name}" is not in the approved file`);
    return [];
  }
  if (row.verification_status !== "APPROVED") fail(`${id}: status is ${row.verification_status}`);
  if (change.change_type !== "add_listing" || change.existing_listing_id) fail(`${id}: not a plain new listing`);
  if (change.proposed_value !== `${row.city} | ${row.categories}`) fail(`${id}: proposed value differs from the approved file`);
  if (heldIds.has(id) || heldNames.has(row.name)) fail(`${id}: also listed in holds/exceptions`);
  if (row.state !== "UT") fail(`${id}: state is ${row.state}`);
  if (!providerIds[id]) fail(`${id}: no CRF id in provider-ids.json`);
  const rename = displayNames[id];
  if (rename && rename.from !== row.name) fail(`${id}: source name changed; re-review display-names.json`);

  const phone = digits(row.phone);
  if (phone.length !== 10) fail(`${id}: invalid phone "${row.phone}"`);
  if (livePhones.has(phone)) fail(`${id}: phone already belongs to a live listing`);
  if (seenPhones.has(phone)) fail(`${id}: shares a phone with ${seenPhones.get(phone)}`);
  seenPhones.set(phone, id);
  if (row.website && !/^https:\/\//.test(row.website)) fail(`${id}: website is not https`);

  const override = overrides[id] ?? {};
  const withheld = override.withhold ?? [];
  for (const field of withheld) if (!["phone", "website"].includes(field) || !row[field]) fail(`${id}: nothing to withhold for "${field}"`);
  const publicPhone = withheld.includes("phone") ? "" : row.phone;
  // An owner-approved replacement is allowed only for a withheld or missing website.
  if (override.website && row.website && !withheld.includes("website")) fail(`${id}: website override would replace an approved website`);
  if (override.website && !/^https:\/\//.test(override.website)) fail(`${id}: override website must be https`);
  const website = override.website || (withheld.includes("website") ? "" : row.website);
  if (!publicPhone && !website) fail(`${id}: no public contact detail left`);

  // The export lists categories in taxonomy order, so the first is not a
  // researched "primary". The site does not display primaryCategory.
  const categories = list(row.categories);
  if (!categories.length) fail(`${id}: no categories`);
  for (const c of categories) if (!categorySlugs.has(c)) fail(`${id}: unknown category "${c}"`);

  // Every Salt Lake record repeats one county-wide town list, so service areas
  // are published only where the company's own site documents the towns.
  const claimedTowns = list(row.service_area).map((area) => area.replace(/, UT$/, "")).filter((town) => town !== row.city);
  if (override.publishServiceArea && !claimedTowns.length) fail(`${id}: no service area to publish`);
  const serviceTowns = override.publishServiceArea ? claimedTowns : [];
  for (const town of [row.city, ...serviceTowns]) if (!regionMap[town]) fail(`${id}: town "${town}" missing from region-map.json`);

  const provider = {
    id: providerIds[id],
    name: rename?.to ?? row.name,
    ...(publicPhone && { phone: publicPhone }),
    ...(website && { website }),
    city: row.city,
    stateSlug: "utah",
    stateCode: "UT",
    primaryCategory: categories[0],
    categories,
    regionSlug: regionMap[row.city],
    cityPages: [],
    ...(serviceTowns.length && { serviceTowns: serviceTowns.map((town) => ({ town, regionSlug: regionMap[town] })) }),
  };
  // verified_on is also filled for rows Radar did not review, so the review
  // note is the only reliable signal.
  const basis = change.reason.startsWith("Not reviewed") ? "atlas_only" : "radar_reviewed";
  const flags = [
    ...withheld.map((field) => `${field} ${override[field] ? "replaced" : "withheld"}`),
    ...(!row.website && !website ? ["no website"] : []),
    ...(claimedTowns.length && !serviceTowns.length ? ["service area not published"] : []),
    ...(basis === "atlas_only" && row.verified_on ? ["verified_on set without Radar review"] : []),
  ];
  return [{ id, provider, basis, hold: override.hold ?? "", flags, note: override.reason ?? "", ownerDecision: ownerDecision?.decision || change.owner_decision }];
});

if (errors.length) {
  console.error(errors.map((e) => `ERROR ${e}`).join("\n"));
  console.error(`\nImport aborted: ${errors.length} error(s). Nothing written.`);
  process.exit(1);
}

const included = records.filter((r) => !r.hold);
included.sort((a, b) =>
  regionOrder.indexOf(a.provider.regionSlug) - regionOrder.indexOf(b.provider.regionSlug) ||
  a.provider.name.localeCompare(b.provider.name),
);

writeFileSync(outFile, `// GENERATED FILE — do not edit by hand.
// Source: ${relative(repoRoot, exportDir)}
// Regenerate: node scripts/import-utah-providers.mjs
import type { Provider } from "./provider-directory";

export const utahProviderData: Provider[] = ${JSON.stringify(included.map((r) => r.provider), null, 2)};
`);

mkdirSync(reportDir, { recursive: true });
writeFileSync(
  join(reportDir, "import-eligibility.csv"),
  [
    ["record_id", "crf_id", "display_name", "city", "region", "status", "hold_reason", "verification_basis", "owner_decision", "flags", "note"],
    ...records.map((r) => [
      r.id, r.provider.id, r.provider.name, r.provider.city, r.provider.regionSlug, r.hold ? "withheld" : "staged", r.hold,
      r.basis, r.ownerDecision, r.flags.join("; "), r.note,
    ]),
  ].map((cells) => cells.map(csvCell).join(",")).join("\n") + "\n",
);

const tally = (items) => Object.entries(items.reduce((m, k) => ({ ...m, [k]: (m[k] ?? 0) + 1 }), {})).map(([k, n]) => `${k} ${n}`).join(", ");
console.log(`Staged ${included.length} of ${records.length} Utah providers (${records.length - included.length} withheld).`);
console.log(`Regions: ${tally(included.map((r) => r.provider.regionSlug))}`);
console.log(`Verification: ${tally(included.map((r) => r.basis))}`);
console.log(`Owner decision: ${tally(included.map((r) => r.ownerDecision))}`);
console.log(`Excluded in holds/exceptions: ${tally(held.map((r) => r.verification_status))}`);
console.log(`Flags: ${tally(included.flatMap((r) => r.flags))}`);
