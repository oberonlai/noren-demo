/* Prepend Astro's base URL to an internal path. */
export function withBase(href: string): string {
  if (/^(?:[a-z]+:)?\/\//i.test(href) || href.startsWith('#')) {
    return href;
  }
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return href === '/' ? `${base}/` : `${base}/${href.replace(/^\//, '')}`;
}
