import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { RoutePath, SITE_BRAND } from '../data/siteData';

interface HeaderProps {
  currentRoute: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

const NAV_LINKS: { label: string; path: RoutePath }[] = [
  { label: 'Register', path: '/register' },
  { label: 'Login', path: '/login' },
  { label: 'APK', path: '/apk' },
  { label: 'WinGo', path: '/wingo' },
  { label: 'Bonus', path: '/bonus' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (path: RoutePath) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/90 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Animated Brand Logo + Wordmark with Digit 7 */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
          className="group inline-flex items-center gap-2.5 rounded-xl border border-red-100 bg-gradient-to-r from-red-50/90 via-white to-red-50/40 px-2.5 py-1.5 shadow-xs transition-colors hover:border-red-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          aria-label="Lottery 7 Home"
        >
          <span className="l7-logo-badge inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand">
            <img
              src={SITE_BRAND.logo}
              alt="Lottery 7 logo"
              width={32}
              height={32}
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full rounded-lg object-cover"
            />
          </span>
          <span className="font-display text-lg font-extrabold leading-none tracking-tight text-gray-900 whitespace-nowrap">
            Lottery
            <span className="bg-gradient-to-br from-brand via-brand-dark to-red-800 bg-clip-text text-transparent ml-1">
              7
            </span>
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600"
        >
          {NAV_LINKS.map((link) => {
            const active = currentRoute === link.path;
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  go(link.path);
                }}
                className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
                  active
                    ? 'border-brand text-gray-900 font-semibold'
                    : 'border-transparent hover:border-gray-300 hover:text-gray-900'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Animated Login / Register Buttons */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={SITE_BRAND.registerUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="btn-login-anim hidden sm:inline-flex items-center justify-center rounded-md border border-brand-dark bg-white px-4 py-2 text-xs font-bold text-brand-dark hover:bg-red-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Login
          </a>
          <a
            href={SITE_BRAND.registerUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="btn-register-anim inline-flex items-center justify-center rounded-md bg-gradient-to-r from-brand-dark via-brand to-brand-dark px-5 py-2 text-xs font-bold text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Register
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-md border border-gray-200 text-gray-700 hover:bg-gray-50 cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-3 shadow-lg">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1.5">
            {(
              [
                { label: 'Home', path: '/' },
                { label: 'Register', path: '/register' },
                { label: 'Login', path: '/login' },
                { label: 'APK Download', path: '/apk' },
                { label: 'Recharge', path: '/recharge' },
                { label: 'Withdraw', path: '/withdraw' },
                { label: 'How to Play WinGo', path: '/wingo' },
                { label: 'Bonus Chart', path: '/bonus' },
                { label: 'All Games', path: '/games' },
                { label: 'All Pages', path: '/sitemap' },
              ] as { label: string; path: RoutePath }[]
            ).map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.path);
                }}
                className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  currentRoute === item.path
                    ? 'bg-red-50 text-brand-dark font-semibold'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 pt-3 border-t border-gray-100">
            <a
              href={SITE_BRAND.registerUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="btn-login-anim flex w-full items-center justify-center rounded-md border border-brand-dark px-4 py-2.5 text-sm font-bold text-brand-dark hover:bg-red-50 cursor-pointer"
            >
              Login
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
