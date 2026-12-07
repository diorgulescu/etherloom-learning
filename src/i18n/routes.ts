export type Locale = 'en' | 'ro';

/**
 * Normalized base prefix supporting both root ('/') and GitHub Organization subpath
 * deployments (e.g. ASTRO_BASE='/learn' -> 'https://<org>.github.io/learn/').
 */
const rawBase = import.meta.env.BASE_URL || '/';
export const BASE_PREFIX =
  rawBase === '/' ? '' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;

/**
 * Prefixes an internal site path or public asset path with Astro's configured BASE_URL.
 */
export function withBase(path: string): string {
  if (!path) return `${BASE_PREFIX}/`;
  if (/^(https?:|mailto:|etherloom:|#)/.test(path)) return path;

  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PREFIX}${normalized}`;
}

/**
 * Strips the configured BASE_URL prefix from a browser or Astro pathname,
 * returning a canonical logical route starting with '/'.
 */
export function stripBase(pathname: string): string {
  let clean = pathname || '/';
  if (BASE_PREFIX && (clean === BASE_PREFIX || clean.startsWith(`${BASE_PREFIX}/`))) {
    clean = clean.slice(BASE_PREFIX.length) || '/';
  }
  return clean.startsWith('/') ? clean : `/${clean}`;
}

/**
 * Determines the active locale ('en' | 'ro') from any URL pathname.
 */
export function getLocaleFromPath(pathname: string): Locale {
  const rel = stripBase(pathname);
  if (rel === '/ro' || rel.startsWith('/ro/')) {
    return 'ro';
  }
  return 'en';
}

/**
 * Ensures internal page routes end with a trailing slash (excluding files like .toml / .png).
 */
function ensureTrailingSlash(route: string): string {
  const [pathPart, hashPart] = route.split('#');
  if (/\.[a-z0-9]+$/i.test(pathPart)) {
    return route;
  }
  const slashed = pathPart.endsWith('/') ? pathPart : `${pathPart}/`;
  return hashPart ? `${slashed}#${hashPart}` : slashed;
}

/**
 * Builds a localized internal link for the given locale ('en' at root, 'ro' under '/ro/').
 */
export function localePath(logicalPath: string, locale: Locale): string {
  const clean = logicalPath.startsWith('/') ? logicalPath : `/${logicalPath}`;
  const withoutRo =
    clean === '/ro' || clean === '/ro/'
      ? '/'
      : clean.startsWith('/ro/')
      ? clean.slice(3)
      : clean;

  if (locale === 'ro') {
    const roRoute = withoutRo === '/' ? '/ro/' : `/ro${withoutRo}`;
    return withBase(ensureTrailingSlash(roRoute));
  }
  return withBase(ensureTrailingSlash(withoutRo));
}

/**
 * Computes the exact 1:1 counterpart URL in the target locale, never dropping
 * the reader back onto the homepage.
 */
export function getCounterpartPath(currentPathname: string, targetLocale: Locale): string {
  const rel = stripBase(currentPathname);
  return localePath(rel, targetLocale);
}
