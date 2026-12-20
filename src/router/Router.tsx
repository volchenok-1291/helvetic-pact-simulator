import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import type { ActiveTab } from '../state/useSimulatorStore';

export type AppRoute =
  | { name: 'home' }
  | { name: 'simulator'; tab?: ActiveTab }
  | { name: 'guide' }
  | { name: 'architecture' }
  | { name: 'diary-index' }
  | { name: 'diary-article'; slug: string }
  | { name: 'releases' }
  | { name: 'feedback' }
  | { name: 'not-found'; pathname: string };

const VALID_TABS = new Set<ActiveTab>([
  'flows',
  'trajectory',
  'citizen',
  'policy',
  'lineage',
]);

export function isValidTab(value: string | null): value is ActiveTab {
  return value !== null && VALID_TABS.has(value as ActiveTab);
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function normalizeLegacyScenarioUrl(
  pathname: string,
  search: string,
  hash: string,
): { pathname: string; search: string; hash: string; redirected: boolean } {
  const norm = normalizePathname(pathname);
  if (norm === '/' && hash.startsWith('#s=')) {
    return {
      pathname: '/simulator',
      search,
      hash,
      redirected: true,
    };
  }
  return { pathname: norm, search, hash, redirected: false };
}

export function matchRoute(pathname: string, search = ''): AppRoute {
  const norm = normalizePathname(pathname);

  if (norm === '/') {
    return { name: 'home' };
  }

  if (norm === '/simulator') {
    const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
    const tabParam = params.get('tab');
    return isValidTab(tabParam)
      ? { name: 'simulator', tab: tabParam }
      : { name: 'simulator' };
  }

  if (norm === '/guide') {
    return { name: 'guide' };
  }

  if (norm === '/architecture') {
    return { name: 'architecture' };
  }

  if (norm === '/diary') {
    return { name: 'diary-index' };
  }

  if (norm.startsWith('/diary/')) {
    const rawSlug = norm.slice('/diary/'.length);
    if (rawSlug && !rawSlug.includes('/')) {
      let decoded = rawSlug;
      try {
        decoded = decodeURIComponent(rawSlug);
      } catch {
        decoded = rawSlug;
      }
      return { name: 'diary-article', slug: decoded };
    }
  }

  if (norm === '/releases') {
    return { name: 'releases' };
  }

  if (norm === '/feedback') {
    return { name: 'feedback' };
  }

  return { name: 'not-found', pathname: norm };
}

export function ensureLegacyHashRedirect(): void {
  if (typeof window === 'undefined') return;
  const { pathname, search, hash, redirected } = normalizeLegacyScenarioUrl(
    window.location.pathname,
    window.location.search,
    window.location.hash,
  );
  if (redirected) {
    window.history.replaceState(null, '', `${pathname}${search}${hash}`);
  }
}

interface LocationSnapshot {
  pathname: string;
  search: string;
  hash: string;
}

function readLocationSnapshot(): LocationSnapshot {
  if (typeof window === 'undefined') {
    return { pathname: '/', search: '', hash: '' };
  }
  ensureLegacyHashRedirect();
  return {
    pathname: window.location.pathname,
    search: window.location.search,
    hash: window.location.hash,
  };
}

interface RouterContextValue {
  route: AppRoute;
  pathname: string;
  search: string;
  hash: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState<LocationSnapshot>(readLocationSnapshot);

  useEffect(() => {
    const handlePopState = () => {
      setLoc(readLocationSnapshot());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    if (typeof window === 'undefined') return;
    const url = new URL(to, window.location.origin);
    const target = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (target !== current) {
      if (options?.replace) {
        window.history.replaceState(null, '', target);
      } else {
        window.history.pushState(null, '', target);
      }
      setLoc(readLocationSnapshot());
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const route = useMemo(
    () => matchRoute(loc.pathname, loc.search),
    [loc.pathname, loc.search],
  );

  const value = useMemo<RouterContextValue>(
    () => ({
      route,
      pathname: normalizePathname(loc.pathname),
      search: loc.search,
      hash: loc.hash,
      navigate,
    }),
    [route, loc.pathname, loc.search, loc.hash, navigate],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside <RouterProvider>');
  }
  return ctx;
}

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  replace?: boolean;
}

export function Link({ to, replace, onClick, target, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    navigate(to, { replace });
  };

  return <a href={to} target={target} onClick={handleClick} {...rest} />;
}
