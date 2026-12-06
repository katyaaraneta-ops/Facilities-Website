# Google Analytics 4 — custom events

Measurement ID: `G-SPN19BSW3L` (loaded in `index.html`).

Mark these as **Key events** in GA4 (Admin → Events → Mark as key event) to attribute leasing interest from search and on-site contact actions.

| Event | When it fires | Parameters (no PII) |
|--------|----------------|------------------------|
| **`generate_lead`** | After a lead row is **successfully** inserted to Supabase (`leads` table), on the success path only. | `form_name`, `page_path`, optional `unit`, optional `building` |
| **`contact_click`** | User activates a `tel:`, `mailto:`, WhatsApp (`wa.me` / `api.whatsapp.com`), or Viber link (delegated document listener). | `method` (`phone` \| `email` \| `whatsapp` \| `viber`), `page_path` |

### `form_name` values

- `unit_inquiry_modal` — unit detail inquiry modal
- `homepage_contact` — homepage contact section form

Implementation: `analytics/ga4.ts`. If `gtag` is missing, calls are no-ops.