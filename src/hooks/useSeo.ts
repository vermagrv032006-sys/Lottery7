import { useEffect } from 'react';
import { FAQ_ITEMS, HOME_JUMP_LINKS, ROUTE_META, RoutePath, SITE_BRAND } from '../data/siteData';

export function useSeo(route: RoutePath) {
  useEffect(() => {
    const meta = ROUTE_META[route] || ROUTE_META['/'];
    const origin = SITE_BRAND.domain;
    const canonicalUrl = `${origin}${meta.path}`;

    document.title = meta.title;

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', meta.description);
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Inject dynamic page-specific JSON-LD
    const ldId = 'ld-json-route';
    let script = document.getElementById(ldId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = ldId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: SITE_BRAND.name,
            item: `${origin}/`,
          },
          ...(meta.path !== '/'
            ? [
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: meta.label,
                  item: canonicalUrl,
                },
              ]
            : []),
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        name: meta.title,
        description: meta.description,
        url: canonicalUrl,
        inLanguage: 'en-IN',
        isPartOf: meta.path === '/' ? { '@id': `${origin}/#website` } : { '@id': `${origin}/#webpage` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${origin}${SITE_BRAND.logo}`,
        },
        dateModified: '2027-01-02',
      },
    ];

    if (route === '/' || route === '/apk') {
      graph.push({
        '@type': 'SoftwareApplication',
        name: 'Lottery 7',
        alternateName: ['Lottery7'],
        applicationCategory: 'GameApplication',
        operatingSystem: 'Android, Web',
        url: `${origin}/`,
        description:
          'Lottery 7 (Lottery7) online WinGo and K3 gaming platform with Login, Register, ₹1,000 bonus rewards, Android APK, and UPI & USDT payments.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      });
    }

    if (route === '/') {
      graph.push({
        '@type': 'ItemList',
        name: 'Lottery 7 Quick Sections',
        itemListElement: HOME_JUMP_LINKS.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.label,
          url: `${origin}/#${item.id}`,
        })),
      });
    }

    if (route === '/' || route === '/register' || route === '/login' || route === '/wingo') {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      });
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [route]);
}
