/**
 * Links on GitHub Pages: the site lives under site.base, and folders are served with a trailing slash.
 * url('/services#hair') → '/queencdn-real-estate-agency/services/#hair'
 * absUrl('/masters') → 'https://queencdn.github.io/queencdn-real-estate-agency/masters/'
 */
import { site } from '../config/site';

export const url = (path = '/') => {
  if (!path.startsWith('/')) return path;
  const [, pathname, rest] = path.match(/^([^?#]*)(.*)$/)!;
  const slashed = pathname.endsWith('/') || /\.\w+$/.test(pathname) ? pathname : `${pathname}/`;
  return site.base + slashed + rest;
};

export const absUrl = (path = '/') => site.origin + url(path);

/** Path of the current page without the base: '/queencdn-real-estate-agency/services/' → '/services' */
export const pagePath = (pathname: string) => {
  const p = pathname.startsWith(site.base) ? pathname.slice(site.base.length) : pathname;
  return p.replace(/(index)?\.html$/, '').replace(/\/$/, '') || '/';
};
