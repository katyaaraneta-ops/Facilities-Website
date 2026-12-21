/**
 * Derives published unit size ranges and per-unit inventory rows from Supabase
 * (contract_length !== 0) and writes content/inventory-facts.generated.ts for SEO
 * copy, FAQs, JSON-LD, and the Mandaluyong units table.
 */
import { createClient } from '@supabase/supabase-js';
import { writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, '..', 'content', 'inventory-facts.generated.ts');

const SUPABASE_URL = 'https://qriujbcdkawzziemyykd.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFyaXVqYmNka2F3enppZW15eWtkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA5MjE2MzksImV4cCI6MjA4NjQ5NzYzOX0.MQTr8BgM4nzXF6YtYFszA091jk5r3FVx9yw_TA8N3Mo';

const BUILDING_NAMES = {
  'summit-one': 'Summit One Tower',
  'facilities-centre': 'Facilities Centre',
};

function roundSqm(n) {
  return Math.round(Number(n));
}

function formatRange(min, max) {
  if (min === max) return `about ${min} sqm`;
  return `${min}–${max} sqm`;
}

function slugifyUnitSegment(raw) {
  const s = String(raw ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return s || 'unit';
}

function formatAreaSqm(netArea) {
  const n = Number(netArea);
  if (!Number.isFinite(n)) return '—';
  const s = n.toFixed(2).replace(/\.?0+$/, '');
  return `${s} sqm`;
}

function sortUnits(a, b) {
  const bk = String(a.building_key).localeCompare(String(b.building_key));
  if (bk !== 0) return bk;
  const fs = (a.floor_sort ?? 99) - (b.floor_sort ?? 99);
  if (fs !== 0) return fs;
  const fl = String(a.floor_label || '').localeCompare(String(b.floor_label || ''));
  if (fl !== 0) return fl;
  const us = (a.unit_sort ?? 0) - (b.unit_sort ?? 0);
  if (us !== 0) return us;
  const un = String(a.unit_number).localeCompare(String(b.unit_number), undefined, { numeric: true });
  if (un !== 0) return un;
  return String(a.id).localeCompare(String(b.id));
}

function summarizeBuilding(units, buildingKey) {
  const rows = units.filter((u) => u.building_key === buildingKey);
  const areas = rows.map((u) => Number(u.net_area)).filter(Number.isFinite);
  const available = rows.filter((u) => String(u.status).toLowerCase() === 'available');
  const rented = rows.filter((u) => String(u.status).toLowerCase() === 'rented');
  const minSqm = roundSqm(Math.min(...areas));
  const maxSqm = roundSqm(Math.max(...areas));
  return {
    buildingKey,
    buildingName: BUILDING_NAMES[buildingKey] || buildingKey,
    unitCount: rows.length,
    minSqm,
    maxSqm,
    rangeLabel: formatRange(minSqm, maxSqm),
    availableCount: available.length,
    rentedCount: rented.length,
    summaryLine: `${rows.length} units, ${formatRange(minSqm, maxSqm)}, ${available.length} available, ${rented.length} rented`,
  };
}

async function main() {
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  const selectWithSlug =
    'id, url_slug, unit_number, net_area, status, floor_label, floor_sort, unit_sort, contract_length, buildings(building_key)';
  let { data, error } = await supabase.from('units').select(selectWithSlug);

  let useDbSlug = true;
  if (error && error.code === '42703' && String(error.message || '').includes('url_slug')) {
    useDbSlug = false;
    ({ data, error } = await supabase
      .from('units')
      .select(
        'id, unit_number, net_area, status, floor_label, floor_sort, unit_sort, contract_length, buildings(building_key)'
      ));
  }
  if (error) {
    console.error('generate-inventory-facts:', error);
    process.exit(1);
  }

  const publicRows = (data || [])
    .filter((row) => row.contract_length !== 0)
    .map((row) => {
      const building_key = row.buildings?.building_key || '';
      const url_slug =
        useDbSlug && row.url_slug && String(row.url_slug).trim()
          ? String(row.url_slug).trim()
          : slugifyUnitSegment(row.unit_number);
      return {
        id: row.id,
        building_key,
        unit_number: String(row.unit_number ?? ''),
        net_area: row.net_area,
        status: row.status ?? '',
        floor_label: row.floor_label ?? null,
        floor_sort: row.floor_sort,
        unit_sort: row.unit_sort,
        url_slug,
      };
    })
    .sort(sortUnits);

  const byBuilding = {};
  for (const row of publicRows) {
    const key = row.building_key;
    if (!key) continue;
    if (!byBuilding[key]) byBuilding[key] = [];
    byBuilding[key].push(Number(row.net_area));
  }

  const summitAreas = byBuilding['summit-one'] || [];
  const fcAreas = byBuilding['facilities-centre'] || [];

  if (summitAreas.length === 0 || fcAreas.length === 0) {
    console.error('generate-inventory-facts: missing public units for one or both buildings');
    process.exit(1);
  }

  const summitMin = roundSqm(Math.min(...summitAreas));
  const summitMax = roundSqm(Math.max(...summitAreas));
  const fcMin = roundSqm(Math.min(...fcAreas));
  const fcMax = roundSqm(Math.max(...fcAreas));

  const summitRange = formatRange(summitMin, summitMax);
  const fcRange = formatRange(fcMin, fcMax);
  const generatedAt = new Date().toISOString();
  const inventoryDateLabel = new Date(generatedAt).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Manila',
  });

  const availableRows = publicRows.filter((u) => String(u.status).toLowerCase() === 'available');
  const availableAreas = availableRows.map((u) => Number(u.net_area)).filter(Number.isFinite);
  const availMin = roundSqm(Math.min(...availableAreas));
  const availMax = roundSqm(Math.max(...availableAreas));
  const availableRangeLabel = formatRange(availMin, availMax);

  const allAreas = publicRows.map((u) => Number(u.net_area)).filter(Number.isFinite);
  const allMin = roundSqm(Math.min(...allAreas));
  const allMax = roundSqm(Math.max(...allAreas));
  const allPublishedRangeLabel = formatRange(allMin, allMax);

  const mandaluyongUnits = publicRows.map((row) => ({
    buildingKey: row.building_key,
    buildingName: BUILDING_NAMES[row.building_key] || row.building_key,
    unitNumber: row.unit_number,
    floorLabel: row.floor_label,
    netAreaSqm: Number(row.net_area),
    netAreaDisplay: formatAreaSqm(row.net_area),
    status: row.status,
    unitPagePath: `/units/${row.building_key}/${row.url_slug}`,
  }));

  const summitSummary = summarizeBuilding(publicRows, 'summit-one');
  const fcSummary = summarizeBuilding(publicRows, 'facilities-centre');

  const sizesFaqAnswer = `Published inventory on this site lists Summit One Tower units from approximately ${summitRange} and Facilities Centre units from approximately ${fcRange}, including rented units marked as Rented (based on current public unit listings). Confirm live availability and exact areas on each building page.`;

  const file = `/** Auto-generated by scripts/generate-inventory-facts.mjs — do not edit. */
export const INVENTORY_FACTS_GENERATED_AT = ${JSON.stringify(generatedAt)};

export const MANDALUYONG_INVENTORY_DATE_LABEL = ${JSON.stringify(inventoryDateLabel)};

export const SUMMIT_ONE_SIZE_RANGE = ${JSON.stringify({ minSqm: summitMin, maxSqm: summitMax, rangeLabel: summitRange, unitCount: summitAreas.length })};
export const FACILITIES_CENTRE_SIZE_RANGE = ${JSON.stringify({ minSqm: fcMin, maxSqm: fcMax, rangeLabel: fcRange, unitCount: fcAreas.length })};

export const MANDALUYONG_ALL_PUBLISHED_SIZE_RANGE = ${JSON.stringify({ minSqm: allMin, maxSqm: allMax, rangeLabel: allPublishedRangeLabel })};

export const MANDALUYONG_AVAILABLE_SIZE_RANGE = ${JSON.stringify({ minSqm: availMin, maxSqm: availMax, rangeLabel: availableRangeLabel })};

export type MandaluyongInventoryUnitRow = {
  buildingKey: string;
  buildingName: string;
  unitNumber: string;
  floorLabel: string | null;
  netAreaSqm: number;
  netAreaDisplay: string;
  status: string;
  unitPagePath: string;
};

export const MANDALUYONG_INVENTORY_UNITS: MandaluyongInventoryUnitRow[] = ${JSON.stringify(mandaluyongUnits, null, 2)};

export type BuildingInventorySummary = {
  buildingKey: string;
  buildingName: string;
  unitCount: number;
  minSqm: number;
  maxSqm: number;
  rangeLabel: string;
  availableCount: number;
  rentedCount: number;
  summaryLine: string;
};

export const SUMMIT_ONE_INVENTORY_SUMMARY: BuildingInventorySummary = ${JSON.stringify(summitSummary, null, 2)};

export const FACILITIES_CENTRE_INVENTORY_SUMMARY: BuildingInventorySummary = ${JSON.stringify(fcSummary, null, 2)};

/** FAQ / JSON-LD answer for Mandaluyong office sizes */
export const MANDALUYONG_SIZES_FAQ_ANSWER = ${JSON.stringify(sizesFaqAnswer)};

export const SUMMIT_ONE_LISTING_DESCRIPTION =
  ${JSON.stringify(`Office units and photos at Summit One Tower, 530 Shaw Boulevard, Mandaluyong City 1552. Published listings from approximately ${summitRange}. Near MRT Shaw Station. View current units with Facilities Inc.`)};

export const FACILITIES_CENTRE_LISTING_DESCRIPTION =
  ${JSON.stringify(`Office space at The Facilities Centre, 548 Shaw Boulevard, Mandaluyong City. Published listings from approximately ${fcRange}. Restroom included, 24/7 security, PEZA-accredited building. Inquire with Facilities Inc.`)};
`;

  writeFileSync(outPath, file, 'utf8');
  console.log(
    `Wrote ${outPath} (summit-one ${summitRange}, facilities-centre ${fcRange}, ${summitAreas.length}+${fcAreas.length} units, ${mandaluyongUnits.length} table rows).`
  );
}

main();