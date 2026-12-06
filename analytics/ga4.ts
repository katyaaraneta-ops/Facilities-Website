/**
 * Google Analytics 4 (gtag) helpers — no PII in event parameters.
 * Safe when gtag.js is blocked or still loading.
 */

export type ContactMethod = 'phone' | 'email' | 'whatsapp' | 'viber';

type GtagFn = (...args: unknown[]) => void;

function getGtag(): GtagFn | undefined {
  if (typeof window === 'undefined') return undefined;
  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  return typeof gtag === 'function' ? gtag : undefined;
}

function pagePath(): string {
  if (typeof window === 'undefined') return '';
  return window.location.pathname + window.location.search;
}

function ga4Event(eventName: string, params: Record<string, string | undefined>): void {
  try {
    const gtag = getGtag();
    if (!gtag) return;
    const payload: Record<string, string> = {};
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== '') payload[key] = value;
    }
    if (!payload.page_path) payload.page_path = pagePath();
    gtag('event', eventName, payload);
  } catch {
    // analytics must never break UX
  }
}

const recentLeadKeys = new Map<string, number>();
const LEAD_DEDUPE_MS = 3000;

export function trackGenerateLead(input: {
  form_name: string;
  unit?: string;
  building?: string;
}): void {
  const path = pagePath();
  const dedupeKey = `${input.form_name}|${path}|${input.unit ?? ''}|${input.building ?? ''}`;
  const now = Date.now();
  const last = recentLeadKeys.get(dedupeKey);
  if (last != null && now - last < LEAD_DEDUPE_MS) return;
  recentLeadKeys.set(dedupeKey, now);

  ga4Event('generate_lead', {
    form_name: input.form_name,
    page_path: path,
    unit: input.unit,
    building: input.building,
  });
}

export function trackContactClick(method: ContactMethod, pathOverride?: string): void {
  ga4Event('contact_click', {
    method,
    page_path: pathOverride ?? pagePath(),
  });
}

export function contactMethodFromHref(href: string): ContactMethod | null {
  const h = href.trim().toLowerCase();
  if (h.startsWith('tel:')) return 'phone';
  if (h.startsWith('mailto:')) return 'email';
  if (h.includes('wa.me/') || h.includes('api.whatsapp.com')) return 'whatsapp';
  if (h.includes('viber://') || h.includes('viber.click') || h.includes('chats.viber.com')) {
    return 'viber';
  }
  return null;
}

let contactListenerAttached = false;

/** One delegated capture listener for all current and future contact links. */
export function initGa4ContactClickTracking(): () => void {
  if (typeof document === 'undefined' || contactListenerAttached) {
    return () => {};
  }
  contactListenerAttached = true;

  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest('a[href]');
    if (!(anchor instanceof HTMLAnchorElement)) return;
    const method = contactMethodFromHref(anchor.getAttribute('href') || '');
    if (!method) return;
    if (anchor.dataset.ga4ContactClick === '1') return;
    anchor.dataset.ga4ContactClick = '1';
    trackContactClick(method);
    queueMicrotask(() => {
      delete anchor.dataset.ga4ContactClick;
    });
  };

  document.addEventListener('click', onClick, true);
  return () => {
    document.removeEventListener('click', onClick, true);
    contactListenerAttached = false;
  };
}