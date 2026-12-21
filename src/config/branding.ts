/**
 * Toggle visibility of the "Powered by ICUBE SA" badge/link.
 * Defaults to false until employer approval; flip to `true` or set
 * `VITE_SHOW_ICUBE_BADGE=true` to re-enable in one line.
 */
export const SHOW_ICUBE_BADGE: boolean =
  import.meta.env.VITE_SHOW_ICUBE_BADGE === 'true';
