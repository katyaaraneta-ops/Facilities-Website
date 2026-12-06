-- Align blog rent range with owner-confirmed ₱600–₱1,200/sqm negotiable guidance.
UPDATE public.blog_posts
SET content_markdown = replace(
  content_markdown,
  '₱600 to ₱1,000 per sqm/month',
  '₱600 to ₱1,200 per sqm per month, negotiable'
),
updated_at = now()
WHERE slug = 'office-space-mandaluyong'
  AND content_markdown LIKE '%₱600 to ₱1,000 per sqm/month%';