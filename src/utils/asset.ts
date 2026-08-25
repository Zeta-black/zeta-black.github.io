/**
 * Turn a path relative to /public into one that works both on the dev server
 * and under a GitHub Pages sub-path. BASE_URL comes from vite.config.ts.
 */
export function asset(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '')
}
