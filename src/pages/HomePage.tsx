import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  Download,
  Gamepad2,
  Gift,
  Lock,
  LogIn,
  ShieldAlert,
  ShieldCheck,
  UserPlus,
  Wallet,
} from 'lucide-react';
import { AnnotatedPhone } from '../components/AnnotatedPhone';
import { BonusTables } from '../components/BonusTables';
import { DepositBonusHero } from '../components/DepositBonusHero';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  ACTIVITY_STEPS,
  DEPOSIT_METHODS,
  GAME_CATEGORIES,
  HOME_JUMP_LINKS,
  LOGIN_STEPS,
  LOTTERY7_FEATURES,
  PAYMENT_OVERVIEW_ROWS,
  PLAYER_PROTECTION_POINTS,
  PLAY_WINGO_STEPS,
  RECHARGE_STEPS,
  REGISTER_STEPS,
  RoutePath,
  SCREENSHOTS,
  SELECT_WINGO_STEPS,
  SITE_BRAND,
  WITHDRAW_STEPS,
} from '../data/siteData';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

const QUICK_LINKS: { label: string; desc: string; path: RoutePath; icon: typeof UserPlus; accent: string }[] = [
  { label: 'Register', desc: 'Create account fast', path: '/register', icon: UserPlus, accent: 'from-red-500 to-brand-dark' },
  { label: 'Login', desc: 'Phone & email sign in', path: '/login', icon: LogIn, accent: 'from-orange-500 to-red-600' },
  { label: 'APK Download', desc: 'Android app & desktop', path: '/apk', icon: Download, accent: 'from-gray-800 to-gray-950' },
  { label: 'Bonus Chart', desc: 'Up to ₹1,000 rewards', path: '/bonus', icon: Gift, accent: 'from-amber-500 to-orange-600' },
  { label: 'Recharge', desc: 'UPI +2% & USDT +3%', path: '/recharge', icon: Wallet, accent: 'from-emerald-500 to-emerald-700' },
  { label: 'Withdraw', desc: 'Bank, UPI & ARPay', path: '/withdraw', icon: Banknote, accent: 'from-blue-500 to-blue-700' },
  { label: 'Play WinGo', desc: '30sec & Big steps', path: '/wingo', icon: Gamepad2, accent: 'from-purple-500 to-indigo-700' },
  { label: 'All Games', desc: 'K3, 5D, Slots & Casino', path: '/games', icon: ShieldAlert, accent: 'from-rose-500 to-red-700' },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <main>
      {/* 1. Animated Hero + ₹1,000 Bonus Banner + Voice Note + Gift Code */}
      <DepositBonusHero />

      {/* 2. Quick Directory Grid */}
      <section className="border-b border-gray-200 bg-gray-50 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className="l7-card-lift group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-4 shadow-sm hover:border-brand"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} text-white shadow-sm`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-gray-300 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-dark"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-3.5">
                    <p className="font-display text-sm font-extrabold text-gray-900">{item.label}</p>
                    <p className="mt-0.5 text-xs text-gray-500">{item.desc}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2b. Semantic Jump-Links Bar (Table of Contents for users & Google sitelink pills) */}
      <nav
        aria-label="On this page"
        className="border-b border-gray-200 bg-white py-5"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-gray-500">
            Jump to section
          </p>
          <ul className="flex flex-wrap gap-2">
            {HOME_JUMP_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="inline-block rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-800 transition-colors hover:border-brand hover:bg-red-50 hover:text-brand-dark"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* 3. SEO-Rich All About Lottery 7 Platform */}
      <section
        id="all-about-lottery-7-platform"
        className="scroll-mt-20 border-b border-gray-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-3.5">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                All About Lottery 7 (Lottery7) Platform
              </h2>
              <p className="text-base leading-relaxed text-gray-700">
                <strong>Lottery 7</strong> (also searched as <strong>Lottery7</strong>) is an online
                gaming and entertainment platform focused on <strong>WinGo and K3 games</strong>.
                Play WinGo 30sec, 1Min, 3Min, and 5Min rounds, K3 dice draws, 5D lottery, Moto
                Racing, Slots, Fishing, PVC card games, Sports, and live Casino inside one wallet.
              </p>
              <p className="text-sm leading-relaxed text-gray-600">
                Complete your <strong>Lottery 7 Register</strong> and{' '}
                <strong>Lottery7 Login</strong> in seconds, install the{' '}
                <strong>Lottery 7 APK</strong>, claim up to <strong>₹1,000</strong> bonus rewards,
                and deposit with <strong>UPI-QR (+2%)</strong> or <strong>USDT (+3%)</strong>.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-3 tabular-nums">
              {[
                { label: 'Welcome Bonus Up To', value: '₹1,000', bg: 'bg-red-50 text-brand-dark border-red-100' },
                { label: 'UPI / ARPay Extra', value: '+2%', bg: 'bg-amber-50 text-amber-800 border-amber-100' },
                { label: 'USDT Deposit Extra', value: '+3%', bg: 'bg-emerald-50 text-emerald-800 border-emerald-100' },
                { label: 'Fastest WinGo', value: '30 sec', bg: 'bg-gray-100 text-gray-900 border-gray-200' },
              ].map((stat) => (
                <div key={stat.label} className={`l7-card-lift rounded-2xl border p-4 text-center ${stat.bg}`}>
                  <p className="font-display text-2xl font-extrabold">{stat.value}</p>
                  <p className="mt-0.5 text-[11px] font-semibold opacity-80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3b. Features of Lottery 7 (Matches & exceeds top competitor coverage) */}
      <section
        id="features-of-lottery-7"
        className="scroll-mt-20 border-b border-gray-200 bg-gray-50 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              Features of Lottery 7
            </h2>
            <p className="mt-1.5 text-sm text-gray-600">
              Everything available inside the Lottery 7 mobile lobby for WinGo, K3, bonus rewards, and smooth wallet management.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LOTTERY7_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="l7-card-lift rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:border-brand/50"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-extrabold text-gray-900">
                      {feat.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{feat.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Lottery 7 Register Section */}
      <section id="register" className="l7-cv-section border-b border-gray-200 bg-gray-50 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <AnnotatedPhone
            title="Lottery 7 Register"
            subtitle="Enter your +91 mobile number, set an 8+ character password, repeat to confirm, tick the Privacy Agreement, and press Register."
            imageSrc={SCREENSHOTS.register}
            imageAlt="Lottery 7 Register screen with animated arrows for phone number, password, confirm password, agreement, and Register button"
            steps={REGISTER_STEPS}
          />
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={SITE_BRAND.registerUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="btn-register-anim inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-dark via-brand to-brand-dark px-7 py-3 text-sm font-extrabold text-white cursor-pointer"
            >
              Register
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/register')}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Open Register Page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Lottery 7 Login Section (3 Clean Arrows: Number → Password → Log in) */}
      <section id="login" className="l7-cv-section border-b border-gray-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <AnnotatedPhone
            title="Lottery 7 Login"
            subtitle="Step 1: Enter your registered phone number. Step 2: Enter your password. Step 3: Tap Log in."
            imageSrc={SCREENSHOTS.login}
            imageAlt="Lottery 7 Login screen with 3 animated arrows pointing to phone number, password, and Log in button"
            steps={LOGIN_STEPS}
            reverse
          />
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={SITE_BRAND.registerUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="btn-login-anim inline-flex items-center justify-center rounded-full border-2 border-brand-dark bg-white px-7 py-2.5 text-sm font-extrabold text-brand-dark hover:bg-red-50 cursor-pointer"
            >
              Login
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/login')}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gray-300 bg-white px-6 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Login Help
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Activity Bonus & Recharge Chart Details */}
      <section id="bonus" className="l7-cv-section border-b border-gray-200 bg-gray-50 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16">
          <BonusTables />

          <AnnotatedPhone
            title="Activity Bonus & Gift Code Hub"
            subtitle="Check Today's bonus, Total bonus, Activity Award, Invitation bonus, Betting rebate, First gift, Gift Code redemption, and daily Attendance bonus streaks."
            imageSrc={SCREENSHOTS.activity}
            imageAlt="Lottery 7 Activity bonus dashboard with animated arrows"
            steps={ACTIVITY_STEPS}
          />
        </div>
      </section>

      {/* 7. Payment Methods & How to Recharge */}
      <section id="payment-methods" className="l7-cv-section scroll-mt-20 border-b border-gray-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
          <div id="recharge" className="scroll-mt-20">
            <div className="mb-8 max-w-2xl">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                Payment Methods on Lottery 7
              </h2>
              <p className="mt-1.5 text-sm text-gray-600">
                Compare supported deposit and withdrawal rails including UPI-QR, Paytm-QR, ARPay, Bank Card, and USDT.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-gray-200 bg-gray-50 text-xs font-bold text-gray-600">
                    <tr>
                      <th className="px-5 py-3">Method</th>
                      <th className="px-5 py-3">Type</th>
                      <th className="px-5 py-3">Extra Bonus</th>
                      <th className="px-5 py-3">Range</th>
                      <th className="px-5 py-3 text-right">Speed</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 tabular-nums">
                    {PAYMENT_OVERVIEW_ROWS.map((row) => (
                      <tr key={row.method}>
                        <td className="px-5 py-3 font-bold text-gray-900">{row.method}</td>
                        <td className="px-5 py-3 text-gray-600">{row.type}</td>
                        <td className="px-5 py-3 font-mono text-xs font-extrabold text-brand-dark">{row.bonus}</td>
                        <td className="px-5 py-3 text-gray-700">{row.range}</td>
                        <td className="px-5 py-3 text-right text-gray-500">{row.speed}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <AnnotatedPhone
            title="How to Recharge (Deposit)"
            subtitle="Step 1: Select UPI-QR (+2% bonus). Step 2: Pick your deposit amount. Step 3: Tap Deposit to complete payment."
            imageSrc={SCREENSHOTS.deposit}
            imageAlt="Lottery 7 Deposit screen with 3 animated arrows pointing to UPI-QR, deposit amount, and Deposit button"
            steps={RECHARGE_STEPS}
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DEPOSIT_METHODS.map((m) => (
              <div
                key={m.name}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-4 transition-colors hover:border-brand/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-extrabold text-gray-900">{m.name}</span>
                  <span className="font-mono text-xs font-extrabold text-brand-dark">{m.bonus}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-600">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. How to Withdraw */}
      <section id="withdraw" className="l7-cv-section border-b border-gray-200 bg-gray-50 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <AnnotatedPhone
            title="How to Withdraw"
            subtitle="Verify your available balance, choose BANK CARD, UPI (ARPay), or USDT, confirm your linked account, select ₹200 to ₹50K, and submit."
            imageSrc={SCREENSHOTS.withdraw}
            imageAlt="Lottery 7 Withdraw screen with animated arrows"
            steps={WITHDRAW_STEPS}
            reverse
          />
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onNavigate('/withdraw')}
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              View Full Withdrawal Details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 9. How to Play WinGo (2 Clean Arrows per screen: Lottery→WinGo, WinGo 30sec→Big) */}
      <section id="wingo" className="l7-cv-section border-b border-gray-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16">
          <AnnotatedPhone
            title="How to Play WinGo — Select Game"
            subtitle="Step 1: Tap the Lottery category in the lobby. Step 2: Select the WINGO game card."
            imageSrc={SCREENSHOTS.gamesList}
            imageAlt="Lottery 7 lobby showing 2 animated arrows pointing to Lottery and WINGO"
            steps={SELECT_WINGO_STEPS}
          />

          <AnnotatedPhone
            title="How to Play WinGo — 30sec & Big"
            subtitle="Step 1: Choose WinGo 30sec at the top left. Step 2: Tap Big (numbers 5–9) before the countdown reaches zero."
            imageSrc={SCREENSHOTS.wingo}
            imageAlt="Lottery 7 WinGo screen showing 2 animated arrows pointing to WinGo 30sec and Big"
            steps={PLAY_WINGO_STEPS}
            reverse
          />

          {/* Compact SEO Reference Table for WinGo Rules (Google Featured Snippet Friendly) */}
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 bg-gray-50 px-5 py-3.5">
              <h3 className="font-display text-lg font-extrabold text-gray-900">
                WinGo Quick Rules &amp; Result Chart
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-gray-200 bg-white text-xs font-bold text-gray-600">
                  <tr>
                    <th className="px-5 py-3">Selection</th>
                    <th className="px-5 py-3">Winning Numbers</th>
                    <th className="px-5 py-3 text-right">Round Speeds</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 tabular-nums">
                  <tr>
                    <td className="px-5 py-3 font-bold text-amber-700">Big</td>
                    <td className="px-5 py-3 text-gray-700">5, 6, 7, 8, 9</td>
                    <td className="px-5 py-3 text-right text-gray-500">30sec / 1Min / 3Min / 5Min</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-bold text-blue-700">Small</td>
                    <td className="px-5 py-3 text-gray-700">0, 1, 2, 3, 4</td>
                    <td className="px-5 py-3 text-right text-gray-500">30sec / 1Min / 3Min / 5Min</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-bold text-emerald-700">Green</td>
                    <td className="px-5 py-3 text-gray-700">1, 3, 7, 9 (and 5 split)</td>
                    <td className="px-5 py-3 text-right text-gray-500">2x (1.5x on 5)</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-bold text-brand-dark">Red</td>
                    <td className="px-5 py-3 text-gray-700">2, 4, 6, 8 (and 0 split)</td>
                    <td className="px-5 py-3 text-right text-gray-500">2x (1.5x on 0)</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-bold text-purple-700">Violet</td>
                    <td className="px-5 py-3 text-gray-700">0, 5</td>
                    <td className="px-5 py-3 text-right text-gray-500">4.5x</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Games & APK Band */}
      <section className="l7-cv-section border-b border-gray-200 bg-gray-50 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                Lottery 7 Games &amp; APK
              </h2>
              <p className="mt-1.5 text-sm text-gray-600">
                Play lottery draws, mini games, slots, fishing, cards, and live tables in one wallet.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/apk')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gray-900 px-6 py-2.5 text-xs font-bold text-white hover:bg-gray-800 transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Lottery 7 APK Page
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GAME_CATEGORIES.map((game) => (
              <div
                key={game.name}
                className="l7-card-lift rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:border-brand/50"
              >
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{game.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-brand-dark">{game.highlight}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-extrabold text-gray-900">
                  {game.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{game.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 text-amber-700 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-display text-sm font-extrabold text-gray-900">
                  Play Safely on Lottery 7
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-gray-700">
                  Watch out for imitation websites. Install 1.1.1.1 WARP if mobile pages ever load slowly.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/games')}
              className="shrink-0 rounded-full border border-amber-300 bg-white px-5 py-2 text-xs font-bold text-gray-900 hover:bg-amber-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              Account Overview
            </button>
          </div>
        </div>
      </section>

      {/* 10b. How Lottery 7 Protects Players */}
      <section
        id="how-lottery-7-protects-players"
        className="l7-cv-section scroll-mt-20 border-b border-gray-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                How Lottery 7 Protects Players
              </h2>
              <p className="mt-1.5 text-sm text-gray-600">
                Key security practices and account safety tips to keep your Lottery 7 login, wallet, and transactions protected.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 sm:self-auto">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Safety Checklist
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PLAYER_PROTECTION_POINTS.map((item) => (
              <div
                key={item.title}
                className="l7-card-lift rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:border-emerald-400"
              >
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-extrabold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Dedicated 18+ Only & Responsible Play Compliance Section */}
      <section
        id="responsible-play"
        className="l7-cv-section scroll-mt-20 border-b border-gray-200 bg-red-50/40 py-12 sm:py-14"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-2xl border border-red-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-brand-dark bg-red-50 font-display text-lg font-extrabold text-brand-dark">
                18+
              </div>
              <div className="flex-1 space-y-2.5">
                <h2 className="font-display text-xl font-extrabold text-gray-900 sm:text-2xl">
                  18+ Only — Responsible Play &amp; Safety Guidelines
                </h2>
                <p className="text-sm leading-relaxed text-gray-700">
                  <strong>Lottery 7</strong> is strictly intended for adults aged{' '}
                  <strong>18 years and older (18+)</strong>. Participation in WinGo, K3, 5D, and
                  other prediction games involves financial risk and may be habit-forming. Please
                  check and follow your state and local laws before participating.
                </p>
                <ul className="grid gap-2 pt-2 text-xs text-gray-600 sm:grid-cols-2">
                  <li>• Play strictly for entertainment within a fixed personal budget.</li>
                  <li>• Never play with borrowed money or funds meant for essentials.</li>
                  <li>• This page is informational and does not store passwords or bank data.</li>
                  <li>• Underage users (below 18 years) are strictly prohibited.</li>
                </ul>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/privacy')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-dark hover:underline cursor-pointer"
                  >
                    Read Full 18+ Policy, Disclaimer &amp; Responsible Play Guidelines
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <section id="faq" className="l7-cv-section bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-8">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-1.5 text-sm text-gray-600">
              Quick answers for Lottery 7 register, login, APK, bonus chart, recharge, withdraw, and WinGo.
            </p>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </main>
  );
}
