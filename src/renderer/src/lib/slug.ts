/**
 * Convert a free-form string into a URL-safe slug.
 *
 * - Lower-cases
 * - Strips diacritics
 * - Replaces non-alphanumeric runs with a single dash
 * - Trims leading/trailing dashes
 * - Caps length at 80 chars
 *
 * Used by tests/unit/slug.test.ts.
 */
export function slugify(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}
