/**
 * Post-build JSON-LD checks on prerendered dist/*.html.
 * Usage: node scripts/validate-structured-data.mjs [distDir]
 */
import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = process.argv[2] || join(__dirname, '..', 'dist');

function readHtml(relPath) {
  const file = relPath === '/' ? join(distDir, 'index.html') : join(distDir, `${relPath.slice(1)}.html`);
  if (!existsSync(file)) throw new Error(`Missing HTML: ${file}`);
  return readFileSync(file, 'utf8');
}

function extractJsonLd(html) {
  const blocks = [];
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    blocks.push(JSON.parse(m[1]));
  }
  return blocks;
}

function collectTypes(node, types = new Set()) {
  if (!node || typeof node !== 'object') return types;
  if (Array.isArray(node)) {
    node.forEach((n) => collectTypes(n, types));
    return types;
  }
  if (node['@type']) {
    const t = node['@type'];
    if (Array.isArray(t)) t.forEach((x) => types.add(x));
    else types.add(t);
  }
  if (node['@graph']) collectTypes(node['@graph'], types);
  for (const v of Object.values(node)) {
    if (v && typeof v === 'object') collectTypes(v, types);
  }
  return types;
}

function assertTypes(label, html, expected) {
  const blocks = extractJsonLd(html);
  if (blocks.length === 0) throw new Error(`${label}: no JSON-LD script found`);
  const types = new Set();
  blocks.forEach((b) => collectTypes(b, types));
  for (const t of expected) {
    if (!types.has(t)) {
      throw new Error(`${label}: missing @type ${t} (found: ${[...types].join(', ')})`);
    }
  }
  return [...types];
}

function findNodeByType(node, type) {
  if (!node || typeof node !== 'object') return null;
  if (Array.isArray(node)) {
    for (const n of node) {
      const hit = findNodeByType(n, type);
      if (hit) return hit;
    }
    return null;
  }
  if (node['@type'] === type) return node;
  for (const v of Object.values(node)) {
    const hit = findNodeByType(v, type);
    if (hit) return hit;
  }
  return null;
}

function findGraphNode(html, type) {
  const blocks = extractJsonLd(html);
  for (const b of blocks) {
    const hit = findNodeByType(b, type);
    if (hit) return hit;
  }
  return null;
}

let fail = 0;

try {
  const home = readHtml('/');
  const homeTypes = assertTypes('home', home, ['RealEstateAgent']);
  console.log('OK home:', homeTypes.join(', '));

  const summit = readHtml('/units/summit-one');
  const summitTypes = assertTypes('summit building', summit, [
    'RealEstateAgent',
    'Place',
    'AggregateOffer',
    'FAQPage',
    'BreadcrumbList',
  ]);
  const place = findGraphNode(summit, 'Place');
  const offer = findGraphNode(summit, 'AggregateOffer');
  if (offer?.lowPrice !== 600 || offer?.highPrice !== 1200 || offer?.priceCurrency !== 'PHP') {
    throw new Error('summit AggregateOffer price range mismatch');
  }
  if (!place?.floorSize?.minValue || !place?.floorSize?.maxValue) {
    throw new Error('summit Place missing floorSize min/max from inventory');
  }
  console.log('OK summit building:', summitTypes.join(', '));

  const unit23e = readHtml('/units/summit-one/23e');
  const unitTypes = assertTypes('unit 23e', unit23e, [
    'RealEstateAgent',
    'RealEstateListing',
    'Offer',
    'BreadcrumbList',
  ]);
  const unitOffer = findGraphNode(unit23e, 'Offer');
  if (!String(unitOffer?.availability || '').includes('SoldOut')) {
    throw new Error('unit 23e Offer should be SoldOut');
  }
  console.log('OK unit 23e:', unitTypes.join(', '));

  const blog = readHtml('/blog/office-space-mandaluyong');
  const blogTypes = assertTypes('blog post', blog, ['BlogPosting', 'BreadcrumbList', 'RealEstateAgent']);
  console.log('OK blog post:', blogTypes.join(', '));

  const rental = readHtml('/office-rental-mandaluyong');
  assertTypes('office rental', rental, ['FAQPage', 'RealEstateAgent']);
  console.log('OK office rental: FAQPage present');

  const forbidden = /766|₱500|37–858|37-858/;
  for (const [label, html] of [
    ['home', home],
    ['summit', summit],
    ['23e', unit23e],
    ['blog', blog],
  ]) {
    if (forbidden.test(html)) {
      throw new Error(`${label}: forbidden copy in HTML`);
    }
  }
  console.log('OK forbidden-copy spot check passed');
} catch (e) {
  console.error('FAIL:', e.message);
  fail = 1;
}

try {
  const validatorUrl = 'https://validator.schema.org/validate';
  const sample = readHtml('/units/summit-one');
  const ld = extractJsonLd(sample)[0];
  const res = await fetch(validatorUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ markup: JSON.stringify(ld), contentType: 'application/ld+json' }),
  });
  if (res.ok) {
    const data = await res.json();
    const errors = (data.errors || data.errorList || []).filter?.((e) => e) || [];
    if (errors.length) {
      console.warn('schema.org validator warnings for summit page:', errors.slice(0, 5));
    } else {
      console.log('OK schema.org validator: no errors for summit building JSON-LD sample');
    }
  } else {
    console.warn(`schema.org validator HTTP ${res.status} (skipped remote validation)`);
  }
} catch (e) {
  console.warn('schema.org validator unreachable:', e.message);
}

process.exit(fail);