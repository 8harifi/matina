import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { CategorySlug } from '../types/store';

export type RouteView =
  | { page: 'home' }
  | { page: 'shop'; category?: CategorySlug | 'all' }
  | { page: 'product'; productId: string }
  | { page: 'story' };

function parseLocation(): RouteView {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);

  if (path === '/shop') {
    const cat = params.get('category') as CategorySlug | 'all' | null;
    return { page: 'shop', category: cat || 'all' };
  }
  if (path.startsWith('/product/')) {
    const productId = decodeURIComponent(path.slice('/product/'.length));
    if (productId) return { page: 'product', productId };
  }
  if (path === '/story') {
    return { page: 'story' };
  }
  return { page: 'home' };
}

function buildUrl(route: RouteView): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'shop':
      return route.category && route.category !== 'all'
        ? `/shop?category=${encodeURIComponent(route.category)}`
        : '/shop';
    case 'product':
      return `/product/${encodeURIComponent(route.productId)}`;
    case 'story':
      return '/story';
  }
}

interface RouterContextValue {
  route: RouteView;
  navigate: (route: RouteView, opts?: { replace?: boolean; hash?: string }) => void;
  goHome: () => void;
  goShop: (category?: CategorySlug | 'all') => void;
  goProduct: (productId: string) => void;
  goStory: () => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteView>(() => parseLocation());

  useEffect(() => {
    const onPop = () => {
      setRoute(parseLocation());
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((next: RouteView, opts?: { replace?: boolean; hash?: string }) => {
    const url = buildUrl(next) + (opts?.hash ? `#${opts.hash}` : '');
    if (opts?.replace) {
      window.history.replaceState({}, '', url);
    } else {
      window.history.pushState({}, '', url);
    }
    setRoute(next);

    if (opts?.hash) {
      window.setTimeout(() => {
        document.getElementById(opts.hash!)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const goHome = useCallback(() => navigate({ page: 'home' }), [navigate]);
  const goShop = useCallback(
    (category: CategorySlug | 'all' = 'all') => navigate({ page: 'shop', category }),
    [navigate]
  );
  const goProduct = useCallback(
    (productId: string) => navigate({ page: 'product', productId }),
    [navigate]
  );
  const goStory = useCallback(() => navigate({ page: 'story' }), [navigate]);

  const value = useMemo(
    () => ({ route, navigate, goHome, goShop, goProduct, goStory }),
    [route, navigate, goHome, goShop, goProduct, goStory]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
};

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}
