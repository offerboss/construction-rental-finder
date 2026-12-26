#!/usr/bin/env node
// Oklahoma research export -> CRF provider directory import.
//
// Oklahoma arrived as a package in its own schema, so it has its own importer
// and its own generated file. Running this never touches another state's data.
//
// Reads (never modifies) the package CSVs plus region-map.json,
// display-names.json, provider-ids.json and overrides.json, and writes:
//   - app/lib/provider-data-oklahoma.generated.ts   public-facing fields only
//   - <export>/reports/import-eligibility.csv    internal, gitignored
//
// The approved file governs. The proposed additions and supporting evidence must
// list the same record_ids and agree with it. Holds, duplicates, rejected and
// unverified records are read only to prove that none of them is staged.
//
// The package and overrides.json are local-only: this can't run in a fresh clone.
//
// Usage: node scripts/import-oklahoma-providers.mjs

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const exportDir = join(repoRoot, "data/atlas-import/oklahoma-2026-12");
const packageDir = join(repoRoot, "data/atlas-import/CRF_Oklahoma_Launch_2026-12-26");
const outFile = join(repoRoot, "app/lib/provider-data-oklahoma.generated.ts");
const reportDir = join(exportDir, "reports");

const errors = [];
const fail = (msg) => errors.push(msg);
const json = (name) => JSON.parse(readFileSync(join(exportDir, name), "utf8"));

/** RFC 4180 CSV: quoted fields with embedded commas, quotes and newlines. */
function readCsv(path) {
  const s = readFileSync(join(packageDir, `crf_oklahoma_${path}.csv`), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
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

const approved = readCsv("approved_providers");
const proposed = readCsv("proposed_additions");
const evidence = readCsv("supporting_evidence");
const excluded = ["holds", "duplicates", "rejected", "unverified"].flatMap(readCsv);
const regionMap = json("region-map.json").OK;
const displayNames = json("display-names.json").names;
const providerIds = json("provider-ids.json").ids;
const { records: overrides, ownerDecision } = json("overrides.json");

const categorySlugs = new Set(
  [...readFileSync(join(repoRoot, "app/lib/categories.ts"), "utf8").matchAll(/\{ name: "[^"]+", singular: "[^"]+", slug: "([a-z-]+)"/g)].map((m) => m[1]),
);
const regionOrder = [...readFileSync(join(repoRoot, "app/lib/regions.ts"), "utf8").matchAll(/\{ slug: "([a-z-]+)", name: "[^"]+", stateSlug: "oklahoma" \}/g)].map((m) => m[1]);
if (categorySlugs.size !== 12) fail(`Expected 12 categories, found ${categorySlugs.size}`);
for (const [town, slug] of Object.entries(regionMap)) if (!regionOrder.includes(slug)) fail(`region-map: ${town} -> unknown Oklahoma region "${slug}"`);

const sourceIds = new Set(approved.map((r) => r.record_id));
for (const [label, keys] of Object.entries({ "overrides.json": overrides, "display-names.json": displayNames, "provider-ids.json": providerIds })) {
  for (const id of Object.keys(keys)) if (!sourceIds.has(id)) fail(`${label}: ${id} is not in the export`);
}
if (new Set(Object.values(providerIds)).size !== Object.keys(providerIds).length) fail("provider-ids.json: duplicate CRF id");
const byId = (rows) => new Map(rows.map((r) => [r.record_id, r]));
const proposedById = byId(proposed);
const evidenceById = byId(evidence);
for (const [label, rows, map] of [["approved", approved, sourceIds], ["proposed", proposed, proposedById], ["evidence", evidence, evidenceById]]) {
  if (rows.length !== map.size) fail(`${label}: repeats a record_id`);
  if (rows.length !== approved.length) fail(`${label}: ${rows.length} rows, approved has ${approved.length}`);
}
const excludedIds = new Set(excluded.map((r) => r.record_id).filter(Boolean));
const excludedPhones = new Set(excluded.map((r) => digits(r.phone)).filter(Boolean));
const livePhones = new Set(
  ["provider-data.generated.ts", "provider-data-wyoming.generated.ts", "provider-data-utah.generated.ts"]
    .flatMap((file) => [...readFileSync(join(repoRoot, "app/lib", file), "utf8").matchAll(/"phone": "([^"]+)"/g)])
    .map((m) => digits(m[1])),
);
const seenPhones = new Map();

const records = approved.flatMap((row) => {
  const id = row.record_id;
  const change = proposedById.get(id);
  const proof = evidenceById.get(id);
  if (!change || !proof) {
    fail(`${id}: missing from the proposed additions or supporting evidence`);
    return [];
  }
  if (row.verification_status !== "APPROVED") fail(`${id}: status is ${row.verification_status}`);
  if (change.change_type !== "add_listing" || change.existing_listing_id || row.existing_listing_id) fail(`${id}: not a plain new listing`);
  if (change.name !== row.name || proof.name !== row.name) fail(`${id}: name differs between files`);
  if (change.proposed_value !== `${row.city} | ${row.categories}`) fail(`${id}: proposed value differs from the approved file`);
  if (proof.verification_basis !== row.verification_basis) fail(`${id}: verification basis differs between files`);
  if (excludedIds.has(id) || excludedPhones.has(digits(row.phone))) fail(`${id}: also listed in holds, duplicates, rejected or unverified`);
  if (row.state !== "OK") fail(`${id}: state is ${row.state}`);
  if (!providerIds[id]) fail(`${id}: no CRF id in provider-ids.json`);
  const rename = displayNames[id];
  if (rename && rename.from !== row.name) fail(`${id}: source name changed; re-review display-names.json`);

  const phone = digits(row.phone);
  if (phone.length !== 10) fail(`${id}: invalid phone "${row.phone}"`);
  if (livePhones.has(phone)) fail(`${id}: phone already belongs to a live listing`);
  if (seenPhones.has(phone)) fail(`${id}: shares a phone with ${seenPhones.get(phone)}`);
  seenPhones.set(phone, id);

  const override = overrides[id] ?? {};
  if (row.website && !(override.allowHttp ? /^https?:\/\// : /^https:\/\//).test(row.website)) fail(`${id}: website is not https`);
  const withheld = override.withhold ?? [];
  for (const field of withheld) if (!["phone", "website", "street"].includes(field) || !row[field]) fail(`${id}: nothing to withhold for "${field}"`);
  const publicPhone = withheld.includes("phone") ? "" : row.phone;
  const website = withheld.includes("website") ? "" : row.website;
  if (!publicPhone && !website) fail(`${id}: no public contact detail left`);

  // The export lists categories in taxonomy order, so the first is not a
  // researched "primary". The site does not display primaryCategory.
  const categories = list(row.categories);
  if (!categories.length) fail(`${id}: no categories`);
  for (const c of categories) if (!categorySlugs.has(c)) fail(`${id}: unknown category "${c}"`);

  // Most metro records repeat one list of towns, so service areas are published
  // only where the company's own site documents them.
  const claimedTowns = list(row.service_area).map((area) => area.replace(/, OK$/, "")).filter((town) => town !== row.city);
  if (override.publishServiceArea && !claimedTowns.length) fail(`${id}: no service area to publish`);
  const serviceTowns = override.publishServiceArea ? claimedTowns : [];
  for (const town of [row.city, ...serviceTowns]) if (!regionMap[town]) fail(`${id}: town "${town}" missing from region-map.json`);

  const provider = {
    id: providerIds[id],
    name: rename?.to ?? row.name,
    ...(publicPhone && { phone: publicPhone }),
    ...(website && { website }),
    ...(row.street && !withheld.includes("street") && { street: row.street }),
    city: row.city,
    stateSlug: "oklahoma",
    stateCode: "OK",
    ...(row.zip && { zip: row.zip }),
    primaryCategory: categories[0],
    categories,
    regionSlug: regionMap[row.city],
    cityPages: [],
    ...(serviceTowns.length && { serviceTowns: serviceTowns.map((town) => ({ town, regionSlug: regionMap[town] })) }),
  };
  // verified_on is also filled for some rows Radar did not review; use the basis.
  const basis = row.verification_basis === "RADAR_REVIEWED" ? "radar_reviewed" : "atlas_only";
  const flags = [
    ...withheld.map((field) => `${field} withheld`),
    ...(!row.website ? ["no website"] : []),
    ...(claimedTowns.length && !serviceTowns.length ? ["service area not published"] : []),
  ];
  return [{ id, provider, basis, flags, note: override.reason ?? "", ownerDecision: ownerDecision?.decision || change.owner_decision }];
});

if (errors.length) {
  console.error(errors.map((e) => `ERROR ${e}`).join("\n"));
  console.error(`\nImport aborted: ${errors.length} error(s). Nothing written.`);
  process.exit(1);
}

const included = [...records];
included.sort((a, b) =>
  regionOrder.indexOf(a.provider.regionSlug) - regionOrder.indexOf(b.provider.regionSlug) ||
  a.provider.name.localeCompare(b.provider.name),
);

writeFileSync(outFile, `// GENERATED FILE — do not edit by hand.
// Source: ${relative(repoRoot, exportDir)}
// Regenerate: node scripts/import-oklahoma-providers.mjs
import type { Provider } from "./provider-directory";

export const oklahomaProviderData: Provider[] = ${JSON.stringify(included.map((r) => r.provider), null, 2)};
`);

mkdirSync(reportDir, { recursive: true });
writeFileSync(
  join(reportDir, "import-eligibility.csv"),
  [
    ["record_id", "crf_id", "display_name", "city", "region", "verification_basis", "owner_decision", "flags", "note"],
    ...records.map((r) => [
      r.id, r.provider.id, r.provider.name, r.provider.city, r.provider.regionSlug, 
      r.basis, r.ownerDecision, r.flags.join("; "), r.note,
    ]),
  ].map((cells) => cells.map(csvCell).join(",")).join("\n") + "\n",
);

const tally = (items) => Object.entries(items.reduce((m, k) => ({ ...m, [k]: (m[k] ?? 0) + 1 }), {})).map(([k, n]) => `${k} ${n}`).join(", ");
console.log(`Staged ${included.length} of ${approved.length} approved Oklahoma providers.`);
console.log(`Regions: ${tally(included.map((r) => r.provider.regionSlug))}`);
console.log(`Verification: ${tally(included.map((r) => r.basis))}`);
console.log(`Owner decision: ${tally(included.map((r) => r.ownerDecision))}`);
console.log(`Excluded: ${tally(excluded.map((r) => r.verification_status || r.package_disposition))}`);
console.log(`Flags: ${tally(included.flatMap((r) => r.flags))}`);
