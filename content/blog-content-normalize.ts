/**
 * Normalizes known stale phrases in Supabase blog markdown until DB content is updated.
 * Keep in sync with supabase/migrations that touch blog_posts.
 */
export function normalizeBlogMarkdown(slug: string, markdown: string): string {
  if (slug !== 'office-space-mandaluyong') return markdown;
  return markdown
    .replace(
      /₱600 to ₱1,000 per sqm\/month/gi,
      '₱600 to ₱1,200 per sqm per month, negotiable'
    )
    .replace(
      /₱600–₱1,000 per sqm\/month/gi,
      '₱600–₱1,200 per sqm per month, negotiable'
    );
}