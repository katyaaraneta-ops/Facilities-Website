import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { marked } from 'marked';
import { createClient } from '@supabase/supabase-js';
import { HomePrerender } from './HomePrerender';
import { ListingPrerender, type PrerenderUnitRow } from './ListingPrerender';
import { UnitPrerender } from './UnitPrerender';
import { OfficeSpaceMandaluyongPage } from '../components/OfficeSpaceMandaluyongPage';
import { OfficeSpaceShawBoulevardPage } from '../components/OfficeSpaceShawBoulevardPage';
import { ShawBoulevardOfficeBuildingsPage } from '../components/ShawBoulevardOfficeBuildingsPage';
import { OfficeSpaceNearOrtigasPage } from '../components/OfficeSpaceNearOrtigasPage';
import { OfficeRentalMandaluyongPage } from '../components/OfficeRentalMandaluyongPage';
import { NotFoundPage } from '../components/NotFoundPage';
import { normalizeBlogMarkdown } from '../content/blog-content-normalize';
import {
  SITE_ORIGIN,
  buildBlogPostSEO,
  buildUnitPageSEO,
  getSEOMetadata,
  type SEOMetadata,
} from '../seo-metadata';

const SUPABASE_URL = 'https://qriujbcdkawzziemyykd.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFyaXVqYmNka2F3enppZW15eWtkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA5MjE2MzksImV4cCI6MjA4NjQ5NzYzOX0.MQTr8BgM4nzXF6YtYFszA091jk5r3FVx9yw_TA8N3Mo';

const noop = () => {};

export interface PrerenderRoute {
  /** Site path starting with / (no trailing slash except "/") */
  path: string;
  seo: SEOMetadata;
  bodyHtml: string;
  /** When set, write to dist/404.html with this status (only once). */
  is404Shell?: boolean;
}

function slugifyUnitSegment(raw: string): string {
  const s = String(raw ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return s || 'unit';
}

async function fetchPublicUnits(supabase: ReturnType<typeof createClient>) {
  const selectWithSlug =
    'id, url_slug, unit_number, net_area, monthly_rent, status, handover_condition, contract_length, buildings(building_key)';
  let { data, error } = await supabase.from('units').select(selectWithSlug);

  let useDbSlug = true;
  if (error && error.code === '42703' && String(error.message || '').includes('url_slug')) {
    useDbSlug = false;
    ({ data, error } = await supabase
      .from('units')
      .select('id, unit_number, net_area, monthly_rent, status, handover_condition, contract_length, buildings(building_key)'));
  }
  if (error) throw error;

  const rows = (data || []).filter((u) => u.contract_length !== 0);

  const buildingKeyToName: Record<string, string> = {
    'summit-one': 'Summit One Tower',
    'facilities-centre': 'Facilities Centre',
  };

  return rows.map((u) => {
    const building_key = (u.buildings as { building_key?: string } | null)?.building_key ?? '';
    const building_name = buildingKeyToName[building_key] ?? 'Building';
    let url_slug =
      useDbSlug && u.url_slug && String(u.url_slug).trim()
        ? String(u.url_slug).trim()
        : slugifyUnitSegment(String(u.unit_number ?? ''));
    return {
      id: u.id as string,
      building_key,
      building_name,
      url_slug,
      unit_number: String(u.unit_number ?? ''),
      area: u.net_area ?? '',
      price: u.monthly_rent,
      status: u.status ?? '',
      condition: u.handover_condition ?? '',
    };
  });
}

function staticPage(path: string, seo: SEOMetadata, element: React.ReactElement): PrerenderRoute {
  return { path, seo, bodyHtml: renderToStaticMarkup(element) };
}

export async function collectPrerenderRoutes(): Promise<PrerenderRoute[]> {
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  const units = await fetchPublicUnits(supabase);

  const routes: PrerenderRoute[] = [];

  routes.push(
    staticPage('/', getSEOMetadata('home'), <HomePrerender />),
    staticPage(
      '/office-space-mandaluyong',
      getSEOMetadata('officeSpaceMandaluyong'),
      <OfficeSpaceMandaluyongPage onBackHome={noop} />
    ),
    staticPage(
      '/office-space-shaw-boulevard',
      getSEOMetadata('officeSpaceShawBoulevard'),
      <OfficeSpaceShawBoulevardPage onBackHome={noop} />
    ),
    staticPage(
      '/shaw-boulevard-office-buildings',
      getSEOMetadata('shawBoulevardOfficeBuildings'),
      <ShawBoulevardOfficeBuildingsPage onBackHome={noop} />
    ),
    staticPage(
      '/office-space-near-ortigas',
      getSEOMetadata('officeSpaceNearOrtigas'),
      <OfficeSpaceNearOrtigasPage onBackHome={noop} />
    ),
    staticPage(
      '/office-rental-mandaluyong',
      getSEOMetadata('officeRentalMandaluyong'),
      <OfficeRentalMandaluyongPage onBackHome={noop} />
    ),
  );

  for (const key of ['summit-one', 'facilities-centre'] as const) {
    const seo = getSEOMetadata(key === 'facilities-centre' ? 'facilitiesCentre' : 'summitOne');
    const buildingUnits = units.filter((u) => u.building_key === key);
    const listRows: PrerenderUnitRow[] = buildingUnits.map((u) => ({
      url_slug: u.url_slug,
      unit_number: u.unit_number,
      area: u.area,
      status: u.status,
    }));
    routes.push(
      staticPage(
        `/units/${key}`,
        seo,
        <ListingPrerender seo={seo} buildingKey={key} units={listRows} />
      )
    );
  }

  for (const u of units) {
    if (!u.building_key || !u.url_slug) continue;
    const seo = buildUnitPageSEO({
      unit_number: u.unit_number,
      area: String(u.area),
      building_name: u.building_name,
      condition: u.condition || '',
      status: u.status || '',
      monthly_rent: u.price,
      buildingParam: u.building_key,
      unitSlug: u.url_slug,
    });
    routes.push(
      staticPage(
        `/units/${u.building_key}/${u.url_slug}`,
        seo,
        <UnitPrerender seo={seo} buildingKey={u.building_key} unit={u} />
      )
    );
  }

  const { data: posts, error: postsError } = await supabase
    .from('blog_posts')
    .select('slug, title, excerpt, content_markdown, cover_image_url, published_at, updated_at')
    .eq('is_published', true);
  if (postsError) throw postsError;

  for (const post of posts || []) {
    if (!post.slug) continue;
    const seo = buildBlogPostSEO({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt ?? undefined,
      coverImageUrl: post.cover_image_url ?? undefined,
      publishedAt: post.published_at ?? undefined,
      updatedAt: post.updated_at ?? undefined,
    });
    const markdown = normalizeBlogMarkdown(post.slug, post.content_markdown || '');
    const htmlBody = marked.parse(markdown) as string;
    const bodyHtml = renderToStaticMarkup(
      <article className="max-w-3xl mx-auto px-6 py-24 prose prose-lg">
        <nav className="not-prose mb-8 text-sm">
          <a href="/blog">← Blog</a>
        </nav>
        <h1>{post.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: htmlBody }} />
      </article>
    );
    routes.push({ path: `/blog/${post.slug}`, seo, bodyHtml });
  }

  routes.push(
    staticPage(
      '/blog',
      getSEOMetadata('blogIndex'),
      <MotionlessBlogIndex posts={(posts || []).filter((p) => p.slug).map((p) => ({ slug: p.slug, title: p.title }))} />
    )
  );

  routes.push({
    path: '/404',
    seo: {
      title: 'Page not found | Facilities Inc',
      description: 'The page you requested was not found on Facilities Inc.',
      keywords: [],
      h1: 'Page not found',
      canonicalUrl: `${SITE_ORIGIN}/404`,
    },
    bodyHtml: renderToStaticMarkup(<NotFoundPage />),
    is404Shell: true,
  });

  return routes;
}

const MotionlessBlogIndex: React.FC<{ posts: { slug: string; title: string }[] }> = ({ posts }) => (
  <div className="min-h-screen bg-white pt-24 px-6 max-w-3xl mx-auto">
    <h1 className="text-4xl font-serif text-corporate-900 mb-6">Blog</h1>
    <p className="text-lg text-corporate-600 mb-8">
      Insights on office leasing and commercial property in Mandaluyong.
    </p>
    <ul className="space-y-3 mb-8">
      {posts.map((p) => (
        <li key={p.slug}>
          <a href={'/blog/' + p.slug}>{p.title}</a>
        </li>
      ))}
    </ul>
    <a href="/office-space-mandaluyong">Office space in Mandaluyong</a>
  </div>
);