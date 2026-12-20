import { describe, expect, it } from 'vitest';
import {
  isValidTab,
  matchRoute,
  normalizeLegacyScenarioUrl,
  normalizePathname,
} from '../Router';

describe('Router matching & legacy scenario URL compatibility', () => {
  it('normalizes trailing slashes while preserving root', () => {
    expect(normalizePathname('/')).toBe('/');
    expect(normalizePathname('/simulator/')).toBe('/simulator');
    expect(normalizePathname('/diary/v1-architecture/')).toBe('/diary/v1-architecture');
  });

  it('matches all v1.1 routes deterministically', () => {
    expect(matchRoute('/')).toEqual({ name: 'home' });
    expect(matchRoute('/simulator')).toEqual({ name: 'simulator' });
    expect(matchRoute('/simulator', '?tab=trajectory')).toEqual({
      name: 'simulator',
      tab: 'trajectory',
    });
    expect(matchRoute('/simulator', '?tab=unknown')).toEqual({ name: 'simulator' });
    expect(matchRoute('/guide')).toEqual({ name: 'guide' });
    expect(matchRoute('/diary')).toEqual({ name: 'diary-index' });
    expect(matchRoute('/diary/v1-architecture-open-civic-modeling')).toEqual({
      name: 'diary-article',
      slug: 'v1-architecture-open-civic-modeling',
    });
    expect(matchRoute('/releases')).toEqual({ name: 'releases' });
    expect(matchRoute('/feedback')).toEqual({ name: 'feedback' });
    expect(matchRoute('/does-not-exist')).toEqual({
      name: 'not-found',
      pathname: '/does-not-exist',
    });
  });

  it('validates tab query values strictly', () => {
    expect(isValidTab('flows')).toBe(true);
    expect(isValidTab('lineage')).toBe(true);
    expect(isValidTab('invalid')).toBe(false);
    expect(isValidTab(null)).toBe(false);
  });

  it('redirects legacy /#s=... URLs to /simulator#s=...', () => {
    expect(normalizeLegacyScenarioUrl('/', '', '#s=abc123')).toEqual({
      pathname: '/simulator',
      search: '',
      hash: '#s=abc123',
      redirected: true,
    });
    expect(normalizeLegacyScenarioUrl('/', '', '')).toEqual({
      pathname: '/',
      search: '',
      hash: '',
      redirected: false,
    });
    expect(normalizeLegacyScenarioUrl('/guide', '', '#s=abc123')).toEqual({
      pathname: '/guide',
      search: '',
      hash: '#s=abc123',
      redirected: false,
    });
  });
});
