#!/usr/bin/env node
// Wyoming research package -> CRF provider directory import.
//
// Wyoming arrived in a different schema from the AZ/CO/TX exports, so it has
// its own importer and its own generated file. Running this never touches
// provider-data.generated.ts, and scripts/import-providers.mjs never touches
// Wyoming.
//
// Reads (never modifies) the package CSVs plus region-map.json,
// display-names.json, provider-ids.json and overrides.json, and writes:
//   - app/lib/provider-data-wyoming.generated.ts   public-facing fields only
//   - <export>/reports/import-eligibility.csv       internal, gitignored
//
// The official approved file governs. The derived file only supplies the
// business_id, street, ZIP and verification basis, and must agree with it.
//
// Usage: node scripts/import-wyoming-providers.mjs

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const exportDir = join(repoRoot, "data/atlas-import/wyoming-2026-12");
const packageDir = join(exportDir, "pkg_CRF_Wyoming");
const outFile = join(repoRoot, "app/lib/provider-data-wyoming.generated.ts");
const reportDir = join(exportDir, "reports");

const errors = [];
const fail = (msg) => errors.push(msg);
const json = (name) => JSON.parse(readFileSync(join(exportDir, name), "utf8"));

/** RFC 4180 CSV: quoted fields with embedded commas, quotes and newlines. */
function readCsv(path) {
  const s = readFileSync(join(packageDir, path), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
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

// Package integrity
for (const line of readFileSync(join(packageDir, "MANIFEST_SHA256.txt"), "utf8").trim().split("\n")) {
  const [hash, file] = line.split(/\s+/);
  const actual = createHash("sha256").update(readFileSync(join(packageDir, file))).digest("hex");
  if (hash !== actual) fail(`checksum mismatch: ${file}`);
}

const approved = readCsv("01_approved/CRF_WY_approved_2026-12-21.csv");
const proposed = readCsv("02_proposed_changes/CRF_WY_proposed_changes_2026-12-21.csv");
const held = readCsv("03_holds_exceptions/CRF_WY_holds_exceptions_2026-12-21.csv");
const derived = readCsv("derived/CRF_WY_publication_ready_with_address_2026-12-22.csv");
const regionMap = json("region-map.json").WY;
const displayNames = json("display-names.json").names;
const providerIds = json("provider-ids.json").ids;
// Gitignored, so it may be absent in a fresh clone.
const overrideFile = existsSync(join(exportDir, "overrides.json")) ? json("overrides.json") : { records: {} };
const overrides = overrideFile.records;

const categorySlugs = new Set(
  [...readFileSync(join(repoRoot, "app/lib/categories.ts"), "utf8").matchAll(/\{ name: "[^"]+", singular: "[^"]+", slug: "([a-z-]+)"/g)].map((m) => m[1]),
);
const regionOrder = [...readFileSync(join(repoRoot, "app/lib/regions.ts"), "utf8").matchAll(/\{ slug: "([a-z-]+)", name: "[^"]+", stateSlug: "wyoming" \}/g)].map((m) => m[1]);
if (categorySlugs.size !== 12) fail(`Expected 12 categories, found ${categorySlugs.size}`);
for (const [town, slug] of Object.entries(regionMap)) if (!regionOrder.includes(slug)) fail(`region-map: ${town} -> unknown Wyoming region "${slug}"`);

const sourceIds = new Set(derived.map((r) => r.business_id));
for (const [label, keys] of Object.entries({ "overrides.json": overrides, "display-names.json": displayNames, "provider-ids.json": providerIds })) {
  for (const id of Object.keys(keys)) if (!sourceIds.has(id)) fail(`${label}: ${id} is not in the package`);
}
if (new Set(Object.values(providerIds)).size !== Object.keys(providerIds).length) fail("provider-ids.json: duplicate CRF id");
if (approved.length !== derived.length) fail(`approved has ${approved.length} rows, derived has ${derived.length}`);

const approvedByName = new Map(approved.map((r) => [r.name, r]));
const proposedById = new Map(proposed.map((r) => [r.record_id, r]));
const heldIds = new Set(held.map((r) => r.record_id));
const liveData = readFileSync(join(repoRoot, "app/lib/provider-data.generated.ts"), "utf8");
const livePhones = new Set([...liveData.matchAll(/"phone": "([^"]+)"/g)].map((m) => digits(m[1])));
const seenPhones = new Map();

const records = derived.map((row) => {
  const id = row.business_id;
  const source = approvedByName.get(row.business_name);
  if (!source) fail(`${id}: "${row.business_name}" is not in the approved file`);
  else {
    if (source.verification_status !== "APPROVED") fail(`${id}: status is ${source.verification_status}`);
    for (const [a, b] of [["phone", "phone"], ["website", "website"], ["city", "city"], ["state", "state"], ["categories", "categories"], ["service_area", "service_areas"]]) {
      if (source[a] !== row[b]) fail(`${id}: ${b} differs from the approved file`);
    }
  }
  if (heldIds.has(id)) fail(`${id}: also listed in holds/exceptions`);
  if (row.state !== "WY") fail(`${id}: state is ${row.state}`);
  if (!proposedById.has(id)) fail(`${id}: missing from proposed changes`);
  if (!providerIds[id]) fail(`${id}: no CRF id in provider-ids.json`);
  const rename = displayNames[id];
  if (rename && rename.from !== row.business_name) fail(`${id}: source name changed; re-review display-names.json`);

  const phone = digits(row.phone);
  if (phone.length !== 10) fail(`${id}: invalid phone "${row.phone}"`);
  if (livePhones.has(phone)) fail(`${id}: phone already belongs to a live AZ/CO/TX listing`);
  if (seenPhones.has(phone)) fail(`${id}: shares a phone with ${seenPhones.get(phone)}`);
  seenPhones.set(phone, id);
  if (row.website && !/^https?:\/\//.test(row.website)) fail(`${id}: website is not http(s)`);

  const websiteOverride = overrides[id]?.website;
  if (websiteOverride && row.website) fail(`${id}: website override would replace an approved website`);
  if (websiteOverride && !/^https:\/\//.test(websiteOverride)) fail(`${id}: override website must be https`);
  const website = row.website || websiteOverride;

  // The export lists categories in taxonomy order, so the first is not a
  // researched "primary". The site does not display primaryCategory.
  const categories = list(row.categories);
  if (!categories.length) fail(`${id}: no categories`);
  for (const c of categories) if (!categorySlugs.has(c)) fail(`${id}: unknown category "${c}"`);

  // Documented service towns beyond the yard town. These are service claims,
  // never evidence of another branch.
  const serviceTowns = list(row.service_areas).map((area) => area.replace(/, WY$/, "")).filter((town) => town !== row.city);
  for (const town of [row.city, ...serviceTowns]) if (!regionMap[town]) fail(`${id}: town "${town}" missing from region-map.json`);

  const provider = {
    id: providerIds[id],
    name: rename?.to ?? row.business_name,
    phone: row.phone,
    ...(website && { website }),
    ...(row.street && { street: row.street }),
    city: row.city,
    stateSlug: "wyoming",
    stateCode: "WY",
    ...(row.zip && { zip: row.zip }),
    primaryCategory: categories[0],
    categories,
    regionSlug: regionMap[row.city],
    cityPages: [],
    ...(serviceTowns.length && { serviceTowns: serviceTowns.map((town) => ({ town, regionSlug: regionMap[town] })) }),
  };
  return { id, row, provider, hold: overrides[id]?.hold ?? "", ownerDecision: overrideFile.ownerDecision?.decision ?? proposedById.get(id)?.owner_decision ?? "" };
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
// Regenerate: node scripts/import-wyoming-providers.mjs
import type { Provider } from "./provider-directory";

export const wyomingProviderData: Provider[] = ${JSON.stringify(included.map((r) => r.provider), null, 2)};
`);

mkdirSync(reportDir, { recursive: true });
writeFileSync(
  join(reportDir, "import-eligibility.csv"),
  [
    ["business_id", "crf_id", "display_name", "city", "region", "status", "hold_reason", "verification_basis", "radar_checked_on", "owner_decision", "flags"],
    ...records.map((r) => [
      r.id, r.provider.id, r.provider.name, r.provider.city, r.provider.regionSlug, r.hold ? "withheld" : "staged", r.hold,
      r.row.verification_basis, r.row.radar_checked_on, r.ownerDecision, r.provider.website ? "" : "no website",
    ]),
  ].map((cells) => cells.map(csvCell).join(",")).join("\n") + "\n",
);

const tally = (fn) => Object.entries(included.reduce((m, r) => ({ ...m, [fn(r)]: (m[fn(r)] ?? 0) + 1 }), {})).map(([k, n]) => `${k} ${n}`).join(", ");
console.log(`Staged ${included.length} of ${records.length} Wyoming providers (${records.length - included.length} withheld).`);
console.log(`Regions: ${tally((r) => r.provider.regionSlug)}`);
console.log(`Verification: ${tally((r) => r.row.verification_basis)}`);
console.log(`Owner decision: ${tally((r) => r.ownerDecision)}`);
