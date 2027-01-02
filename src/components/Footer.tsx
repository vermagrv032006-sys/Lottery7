import { ALL_ROUTES, RoutePath, SITE_BRAND } from '../data/siteData';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const mainLinks = ALL_ROUTES.filter((r) =>
    ['/register', '/login', '/apk', '/wingo', '/bonus'].includes(r.path)
  );
  const guideLinks = ALL_ROUTES.filter((r) =>
    ['/recharge', '/withdraw', '/games', '/sitemap', '/privacy'].includes(r.path)
  );

  return (
    <footer className="border-t border-gray-200 bg-gray-950 text-gray-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2.5"
            >
              <img
                src={SITE_BRAND.logo}
                alt="Lottery 7 logo"
                width={36}
                height={36}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-lg object-cover"
              />
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                LOTTERY<span className="text-brand ml-0.5">7</span>
              </span>
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-400">
              Lottery 7 (Lottery7) is a WinGo and K3 game platform covering account register,
              login, Android APK, ₹1,000 welcome &amp; recharge bonus rewards, UPI &amp; USDT
              deposit, and fast withdrawals.
            </p>
            <div className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-gray-800 bg-gray-900 px-3.5 py-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-red-500 bg-red-950/60 font-display text-xs font-extrabold text-red-400">
                18+
              </span>
              <p className="text-[11px] leading-snug text-gray-400">
                <strong className="text-white">Strictly 18+ Only.</strong> Games involve financial
                risk. Play responsibly and follow your local laws.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Core Pages</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-400">
              {mainLinks.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">More Sections</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-400">
              {guideLinks.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-gray-800 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Lottery 7 (lottery7.cv). All rights reserved.</p>
          <p>Updated {SITE_BRAND.lastUpdated}</p>
        </div>
      </div>
    </footer>
  );
}
