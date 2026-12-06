/**
 * Post-build prerender: writes per-route HTML under dist/ with unique head + body for crawlers.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync, unlinkSync, rmdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');
const templatePath = join(distDir, 'index.html');

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function injectPrerender(html, { seo, bodyHtml, robots }) {
  let out = html;

  const replaceMeta = (nameOrProp, attr, content) => {
    const safe = escapeHtml(content);
    const re = new RegExp(
      `<meta\\s+${attr}="${nameOrProp}"[^>]*content="[^"]*"[^>]*>`,
      'i'
    );
    const tag = `<meta ${attr}="${nameOrProp}" content="${safe}" />`;
    if (re.test(out)) {
      out = out.replace(re, tag);
    } else if (attr === 'name' && nameOrProp === 'description') {
      out = out.replace('</head>', `    ${tag}\n  </head>`);
    }
  };

  out = out.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);
  replaceMeta('description', 'name', seo.description);
  if (seo.keywords?.length) {
    replaceMeta('keywords', 'name', seo.keywords.join(', '));
  }

  const canonicalTag = `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`;
  if (/<link\s+rel="canonical"/i.test(out)) {
    out = out.replace(/<link\s+rel="canonical"[^>]*>/i, canonicalTag);
  } else {
    out = out.replace('</head>', `    ${canonicalTag}\n  </head>`);
  }

  const ogTags = [
    ['og:title', seo.title],
    ['og:description', seo.description],
    ['og:url', seo.canonicalUrl],
    ['og:type', seo.ogType || 'website'],
  ];
  for (const [prop, val] of ogTags) {
    const re = new RegExp(`<meta\\s+property="${prop}"[^>]*>`, 'i');
    const tag = `<meta property="${prop}" content="${escapeHtml(val)}" />`;
    if (re.test(out)) out = out.replace(re, tag);
    else out = out.replace('</head>', `    ${tag}\n  </head>`);
  }
  if (seo.ogImage) {
    const re = /<meta\s+property="og:image"[^>]*>/i;
    const tag = `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`;
    if (re.test(out)) out = out.replace(re, tag);
    else out = out.replace('</head>', `    ${tag}\n  </head>`);
  }

  if (robots) {
    const robotsTag = `<meta name="robots" content="${escapeHtml(robots)}" />`;
    if (/<meta\s+name="robots"/i.test(out)) {
      out = out.replace(/<meta\s+name="robots"[^>]*>/i, robotsTag);
    } else {
      out = out.replace('</head>', `    ${robotsTag}\n  </head>`);
    }
  }

  out = out.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');
  if (seo.schema) {
    const ld = `<script type="application/ld+json">${JSON.stringify(seo.schema)}</script>`;
    out = out.replace('</head>', `    ${ld}\n  </head>`);
  }

  out = out.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${bodyHtml}</div>`
  );

  return out;
}

/**
 * Netlify Pretty URLs: `path/to/page.html` is served at `/path/to/page` (no trailing slash).
 * Avoid `path/index.html`, which tends to redirect `/path` → `/path/`.
 */
function writeRouteHtml(routePath, html) {
  if (routePath === '/') {
    writeFileSync(templatePath, html, 'utf8');
    return;
  }
  const clean = routePath.replace(/^\//, '').replace(/\/$/, '');
  const outFile = join(distDir, `${clean}.html`);
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, html, 'utf8');
}

/** Remove legacy nested index.html prerender dirs (not root index.html). */
function removeLegacyIndexHtmlDirs(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (name === 'assets' || name === 'images') continue;
    const st = statSync(full);
    if (st.isDirectory()) {
      removeLegacyIndexHtmlDirs(full);
      const indexPath = join(full, 'index.html');
      if (existsSync(indexPath)) {
        unlinkSync(indexPath);
        try {
          rmdirSync(full);
        } catch {
          /* directory not empty */
        }
      }
    }
  }
}

async function main() {
  if (!existsSync(templatePath)) {
    console.error('prerender-build: dist/index.html missing — run vite build first');
    process.exit(1);
  }

  const template = readFileSync(templatePath, 'utf8');
  const { collectPrerenderRoutes } = await import('../prerender/render-routes.tsx');
  const routes = await collectPrerenderRoutes();

  let wrote404 = false;
  for (const route of routes) {
    if (route.is404Shell) {
      const html = injectPrerender(template, { seo: route.seo, bodyHtml: route.bodyHtml });
      writeFileSync(join(distDir, '404.html'), html, 'utf8');
      wrote404 = true;
      continue;
    }
    const html = injectPrerender(template, { seo: route.seo, bodyHtml: route.bodyHtml });
    writeRouteHtml(route.path, html);
  }

  if (!wrote404) {
    console.warn('prerender-build: no 404 shell route');
  }

  removeLegacyIndexHtmlDirs(distDir);

  console.log(`Prerendered ${routes.length} routes into ${distDir} (flat .html paths)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});