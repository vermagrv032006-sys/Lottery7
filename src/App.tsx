/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ROUTE_META, RoutePath } from './data/siteData';
import { useSeo } from './hooks/useSeo';
import { HomePage } from './pages/HomePage';
import { SubPage } from './pages/SubPages';

function resolveRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean in ROUTE_META) {
    return clean as RoutePath;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? resolveRoute(window.location.pathname) : '/'
  );

  useSeo(route);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: RoutePath) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <Header currentRoute={route} onNavigate={navigate} />
      <div className="flex-1">
        {route === '/' ? (
          <HomePage onNavigate={navigate} />
        ) : (
          <SubPage route={route} onNavigate={navigate} />
        )}
      </div>
      <Footer onNavigate={navigate} />
    </div>
  );
}
