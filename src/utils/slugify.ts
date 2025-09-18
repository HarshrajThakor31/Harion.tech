const MAX_LENGTH = 140;

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/['`”’“‘]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, MAX_LENGTH);
}
