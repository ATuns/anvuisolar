import { useCallback, useEffect, useState } from 'react';

export interface RouteState {
  pathname: string;
  search: string;
}

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.replace(/\/+$/, '') || '/';
}

export function isProductsPath(pathname: string): boolean {
  return pathname === '/san-pham' || /^\/san-pham\/\d+$/.test(pathname);
}

export function isProductDetailPath(pathname: string): boolean {
  return /^\/san-pham\/chi-tiet\/[^/]+$/.test(pathname);
}

export function parseProductDetailRoute(pathname: string): string | null {
  const match = pathname.match(/^\/san-pham\/chi-tiet\/([^/]+)$/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

export function buildProductDetailUrl(productId: string): string {
  return `/san-pham/chi-tiet/${encodeURIComponent(productId)}`;
}

export function parseProductsRoute(
  pathname: string,
  search: string
): { loai: string | null; hang: string | null; page: number } {
  let page = 1;
  let cleanSearch = search;

  // Support /san-pham/2
  const pathPageMatch = pathname.match(/^\/san-pham\/(\d+)$/);
  if (pathPageMatch) {
    const parsed = Number.parseInt(pathPageMatch[1], 10);
    if (Number.isFinite(parsed) && parsed >= 1) page = parsed;
  }

  // Support /san-pham?loai=solar-panel&hang=Astronergy/1 and /san-pham?loai=solar-panel/2
  if (cleanSearch) {
    const searchPageMatch = cleanSearch.match(/\/(\d+)$/);
    if (searchPageMatch) {
      const parsed = Number.parseInt(searchPageMatch[1], 10);
      if (Number.isFinite(parsed) && parsed >= 1) page = parsed;
      cleanSearch = cleanSearch.slice(0, -searchPageMatch[0].length);
    }
  }

  const params = new URLSearchParams(cleanSearch);
  const queryPage = params.get('trang') || params.get('page');
  if (queryPage) {
    const parsed = Number.parseInt(queryPage, 10);
    if (Number.isFinite(parsed) && parsed >= 1) page = parsed;
  }

  return {
    loai: params.get('loai') || null,
    hang: params.get('hang') || null,
    page,
  };
}

export function buildProductPageUrl(
  category: string,
  brand: string | null,
  page = 1
): string {
  const safePage = Math.max(1, Math.floor(page));
  const parts: string[] = [];
  if (category && category !== 'all') {
    parts.push(`loai=${encodeURIComponent(category)}`);
  }
  if (brand) {
    parts.push(`hang=${encodeURIComponent(brand)}`);
  }
  if (parts.length > 0) {
    return `/san-pham?${parts.join('&')}/${safePage}`;
  }
  return `/san-pham/${safePage}`;
}

export function useRouter() {
  const [route, setRoute] = useState<RouteState>(() => ({
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
  }));

  useEffect(() => {
    const handlePopState = () => {
      setRoute({
        pathname: normalizePath(window.location.pathname),
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const nextPathname = normalizePath(url.pathname);
    const nextSearch = url.search;
    const fullTarget = `${nextPathname}${nextSearch}`;

    if (
      window.location.pathname !== nextPathname ||
      window.location.search !== nextSearch
    ) {
      window.history.pushState({}, '', fullTarget);
    }

    setRoute({
      pathname: nextPathname,
      search: nextSearch,
    });

    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  return {
    pathname: route.pathname,
    search: route.search,
    searchParams: new URLSearchParams(route.search),
    navigate,
  };
}
