#!/usr/bin/env node
/**
 * Headless check: delegated tel: click fires gtag contact_click on the SPA.
 * Usage: node scripts/verify-ga4-events.mjs https://deploy-preview-N--facilitiesinc.netlify.app
 */
import { chromium } from 'playwright';

const base = (process.argv[2] || 'http://127.0.0.1:4173').replace(/\/$/, '');

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(`${base}/`, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('a[href^="tel:"]', { timeout: 30000 });
  await page.evaluate(() => {
    window.__gtagCalls = [];
    window.gtag = (...args) => {
      window.__gtagCalls.push([...args]);
    };
  });
  await page.locator('a[href^="tel:"]').first().click({ noWaitAfter: true });

  await page.waitForTimeout(200);
  const calls = await page.evaluate(() => window.__gtagCalls || []);
  const hit = calls.find((c) => c[0] === 'event' && c[1] === 'contact_click');
  if (!hit) {
    console.error('FAIL: no contact_click gtag call. Recent calls:', JSON.stringify(calls.slice(-8)));
    process.exit(1);
  }
  const params = typeof hit[2] === 'object' ? hit[2] : {};
  if (params.method !== 'phone') {
    console.error('FAIL: expected method=phone, got', params);
    process.exit(1);
  }
  if (!params.page_path) {
    console.error('FAIL: missing page_path on contact_click');
    process.exit(1);
  }
  console.log('OK contact_click from tel: link', JSON.stringify(params));
  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});