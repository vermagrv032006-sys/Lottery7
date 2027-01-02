import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  LogIn,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { AnnotatedPhone } from '../components/AnnotatedPhone';
import { BonusTables } from '../components/BonusTables';
import { CopyCodeBox } from '../components/CopyCodeBox';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  ACCOUNT_STEPS,
  ACTIVITY_STEPS,
  ALL_ROUTES,
  DEPOSIT_METHODS,
  GAME_CATEGORIES,
  LOGIN_STEPS,
  PLAY_WINGO_STEPS,
  RECHARGE_STEPS,
  REGISTER_STEPS,
  ROUTE_META,
  RoutePath,
  SCREENSHOTS,
  SELECT_WINGO_STEPS,
  SITE_BRAND,
  WITHDRAW_AMOUNTS,
  WITHDRAW_METHODS,
  WITHDRAW_STEPS,
} from '../data/siteData';

interface SubPageProps {
  route: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

function PageShell({
  route,
  onNavigate,
  children,
}: {
  route: RoutePath;
  onNavigate: (path: RoutePath) => void;
  children: React.ReactNode;
}) {
  const meta = ROUTE_META[route];
  return (
    <main className="bg-white">
      {/* Rich Branded Subpage Header Banner */}
      <div className="relative overflow-hidden border-b border-red-900/20 bg-gradient-to-br from-[#7A1010] via-[#B91C1C] to-[#E8453C] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-red-100">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Lottery 7
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-white">{meta.label}</span>
          </nav>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {meta.h1}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-red-50 sm:text-base">
            {meta.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={SITE_BRAND.registerUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="btn-register-anim inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-2.5 text-xs font-extrabold text-gray-950 hover:bg-amber-300 cursor-pointer"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              Register
            </a>
            <a
              href={SITE_BRAND.registerUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="btn-login-anim inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/15 px-6 py-2.5 text-xs font-bold text-white hover:bg-white/25 cursor-pointer"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Login
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 space-y-14">
        {children}
      </div>
    </main>
  );
}

export function SubPage({ route, onNavigate }: SubPageProps) {
  if (route === '/register') {
    return (
      <PageShell route={route} onNavigate={onNavigate}>
        <AnnotatedPhone
          title="Complete Registration Fields"
          subtitle="Enter your +91 mobile number, set an 8+ character password, repeat to confirm, tick Privacy Agreement, and tap Register."
          imageSrc={SCREENSHOTS.register}
          imageAlt="Lottery 7 Register form screenshot with clean numbered arrows"
          steps={REGISTER_STEPS}
        />

        <div className="max-w-xl">
          <CopyCodeBox
            label="Lottery 7 Gift Code"
            code={SITE_BRAND.giftCode}
            variant="gift"
            helperText="Redeem inside Activity → Gifts once your account is active."
          />
        </div>

        <section className="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
          <h2 className="font-display text-xl font-extrabold text-gray-900">
            Quick Registration Checklist
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 text-sm text-gray-700">
            {[
              'Use a valid 10-digit Indian mobile number (+91) you actively own.',
              'Password should mix letters and numbers (avoid simple sequences like 123456).',
              'Never share your password or OTP with unknown Telegram or WhatsApp accounts.',
              'Save your phone number and password safely so Lottery 7 login stays instant.',
            ].map((tip) => (
              <li key={tip} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-5 font-display text-2xl font-extrabold text-gray-900">
            Registration FAQ
          </h2>
          <FaqAccordion />
        </section>
      </PageShell>
    );
  }

  if (route === '/login') {
    return (
      <PageShell route={route} onNavigate={onNavigate}>
        <AnnotatedPhone
          title="Sign In to Lottery 7"
          subtitle="Step 1: Enter your registered phone number. Step 2: Enter your password. Step 3: Tap Log in."
          imageSrc={SCREENSHOTS.login}
          imageAlt="Lottery 7 Login screen with 3 animated arrows"
          steps={LOGIN_STEPS}
        />

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: 'Wrong Password Error',
              text: 'Tap the eye icon on the right side of the password input to inspect hidden spaces or capital letters before pressing Log in.',
            },
            {
              title: 'Forgot Password Recovery',
              text: 'Use the "Forgot password?" link directly above the Log in button to reach customer service and verify your UID or mobile number.',
            },
            {
              title: 'Slow Page Loading',
              text: 'Install the 1.1.1.1 app on Android or iOS for smoother, faster access during peak hours.',
            },
          ].map((card) => (
            <div key={card.title} className="rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
              <h2 className="font-display text-base font-extrabold text-gray-900">{card.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{card.text}</p>
            </div>
          ))}
        </div>

        <section>
          <h2 className="mb-5 font-display text-2xl font-extrabold text-gray-900">Login FAQ</h2>
          <FaqAccordion />
        </section>
      </PageShell>
    );
  }

  if (route === '/apk') {
    return (
      <PageShell route={route} onNavigate={onNavigate}>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-gray-900 sm:text-3xl">
                Install Lottery 7 App / Add to Home Screen
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
                Access Lottery 7 via the Android APK download button inside the lobby header or
                add the instant home-screen shortcut directly from Chrome or Safari.
              </p>
            </div>

            <ol className="space-y-4 text-sm text-gray-700">
              {[
                {
                  title: 'Open the Lottery 7 lobby',
                  desc: 'Sign in to Lottery 7 from your Android or iPhone browser.',
                },
                {
                  title: 'Tap the Download icon or "Add to Desktop"',
                  desc: 'Use the red download icon at the top right or the Add to Desktop bar at the bottom.',
                },
                {
                  title: 'Allow install (Android APK only)',
                  desc: 'If installing the APK file, confirm "Allow from this source" in settings, then tap Install.',
                },
                {
                  title: 'Optional: Use 1.1.1.1 for smoother play',
                  desc: '1.1.1.1 WARP helps prevent slowdowns during live 30sec WinGo rounds.',
                },
              ].map((step, i) => (
                <li key={step.title} className="flex items-start gap-3.5 rounded-xl border border-gray-200 bg-white p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-dark text-xs font-extrabold text-white tabular-nums">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display font-bold text-gray-900">{step.title}</p>
                    <p className="mt-0.5 text-gray-600">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm tabular-nums">
                <div>
                  <p className="text-xs text-gray-500">App Name</p>
                  <p className="font-bold text-gray-900">Lottery 7</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Platform</p>
                  <p className="font-bold text-gray-900">Android / Web</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Price</p>
                  <p className="font-bold text-emerald-700">Free</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Age Rating</p>
                  <p className="font-bold text-gray-900">18+</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_BRAND.registerUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="btn-register-anim inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-dark via-brand to-brand-dark px-7 py-3 text-sm font-extrabold text-white cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Register &amp; Get App
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/register')}
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                How to Register
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="animate-l7-phone w-full max-w-[290px] rounded-[28px] border-2 border-gray-800 bg-gray-950 p-2 shadow-xl">
              <img
                src={SCREENSHOTS.lobby}
                alt="Lottery7 home lobby showing download icon and Add to Desktop banner"
                width={589}
                height={1280}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="block w-full h-auto rounded-[20px]"
              />
            </div>
          </div>
        </div>
      </PageShell>
    );
  }

  if (route === '/recharge') {
    return (
      <PageShell route={route} onNavigate={onNavigate}>
        <AnnotatedPhone
          title="How to Recharge Step by Step"
          subtitle="Step 1: Select UPI-QR (+2% bonus). Step 2: Choose your deposit amount. Step 3: Tap Deposit."
          imageSrc={SCREENSHOTS.deposit}
          imageAlt="Lottery 7 Deposit screen with 3 animated arrows"
          steps={RECHARGE_STEPS}
        />

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 bg-gray-50 px-5 py-3.5">
            <h2 className="font-display text-base font-extrabold text-gray-900">
              All Supported Deposit Methods
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-gray-200 text-xs font-bold text-gray-600">
                <tr>
                  <th className="px-5 py-3">Channel</th>
                  <th className="px-5 py-3">Deposit Bonus</th>
                  <th className="px-5 py-3">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {DEPOSIT_METHODS.map((m) => (
                  <tr key={m.name} className="hover:bg-gray-50/70">
                    <td className="px-5 py-3 font-bold text-gray-900 whitespace-nowrap">{m.name}</td>
                    <td className="px-5 py-3 font-mono font-extrabold text-brand-dark whitespace-nowrap">{m.bonus}</td>
                    <td className="px-5 py-3 text-gray-600">{m.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <BonusTables />
      </PageShell>
    );
  }

  if (route === '/withdraw') {
    return (
      <PageShell route={route} onNavigate={onNavigate}>
        <AnnotatedPhone
          title="How to Withdraw Funds Safely"
          subtitle="Verify your withdrawable balance, select ARPay, BANK CARD, UPI, or USDT, confirm your linked account, pick ₹200 to ₹50K, and submit."
          imageSrc={SCREENSHOTS.withdraw}
          imageAlt="Lottery7 Withdraw screen with clean numbered arrows"
          steps={WITHDRAW_STEPS}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WITHDRAW_METHODS.map((item) => (
            <div key={item.name} className="rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm">
              <p className="text-xs font-bold text-brand-dark">{item.speed}</p>
              <h2 className="mt-1 font-display text-lg font-extrabold text-gray-900">{item.name}</h2>
              <p className="mt-2 text-xs leading-relaxed text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>

        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-lg font-extrabold text-gray-900">
            Preset Withdrawal Amount Tiers
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5 tabular-nums">
            {WITHDRAW_AMOUNTS.map((amt) => (
              <span
                key={amt}
                className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-sm font-bold text-gray-900"
              >
                {amt}
              </span>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-gray-600">
            Always verify your bank account holder name, IFSC code, and account number before
            linking. Never share withdrawal passwords or OTP codes with anyone.
          </p>
        </section>
      </PageShell>
    );
  }

  if (route === '/wingo') {
    return (
      <PageShell route={route} onNavigate={onNavigate}>
        <AnnotatedPhone
          title="Select WinGo from the Lobby"
          subtitle="Step 1: Tap the Lottery category in the lobby. Step 2: Select the WINGO game card."
          imageSrc={SCREENSHOTS.gamesList}
          imageAlt="Lottery 7 Lobby screenshot with 2 animated arrows for Lottery and WINGO"
          steps={SELECT_WINGO_STEPS}
        />

        <AnnotatedPhone
          title="Play WinGo — 30sec & Big"
          subtitle="Step 1: Select WinGo 30sec at the top left. Step 2: Tap Big (numbers 5–9) before countdown ends."
          imageSrc={SCREENSHOTS.wingo}
          imageAlt="Lottery 7 WinGo game screen with 2 animated arrows for WinGo 30sec and Big"
          steps={PLAY_WINGO_STEPS}
          reverse
        />

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 bg-gray-50 px-5 py-3.5">
            <h2 className="font-display text-lg font-extrabold text-gray-900">
              WinGo Quick Rules &amp; Result Chart
            </h2>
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
      </PageShell>
    );
  }

  if (route === '/bonus') {
    return (
      <PageShell route={route} onNavigate={onNavigate}>
        <BonusTables />

        <div className="max-w-xl">
          <CopyCodeBox
            label="Lottery 7 Gift Code"
            code={SITE_BRAND.giftCode}
            variant="gift"
            helperText="Paste this code inside Activity → Gifts (or Account → Gifts) to check active rewards."
          />
        </div>

        <AnnotatedPhone
          title="Activity Rewards & Daily Attendance"
          subtitle="Track Today's bonus, Total bonus, Activity Award, Invitation bonus, Betting rebate, First gift, Gifts redemption, and daily Attendance streaks."
          imageSrc={SCREENSHOTS.activity}
          imageAlt="Lottery7 Activity bonus dashboard with clean numbered arrows"
          steps={ACTIVITY_STEPS}
        />
      </PageShell>
    );
  }

  if (route === '/games') {
    return (
      <PageShell route={route} onNavigate={onNavigate}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GAME_CATEGORIES.map((game) => (
            <div key={game.name} className="rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>{game.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-bold text-brand-dark">{game.highlight}</span>
              </div>
              <h2 className="mt-2 font-display text-lg font-extrabold text-gray-900">{game.name}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{game.desc}</p>
            </div>
          ))}
        </div>

        <AnnotatedPhone
          title="Account Dashboard & History"
          subtitle="Copy your UID, jump straight into ARWallet, Deposit, Withdraw, or VIP rewards, inspect Game/Transaction history, and open Gifts."
          imageSrc={SCREENSHOTS.account}
          imageAlt="Lottery7 Account profile dashboard with clean numbered arrows"
          steps={ACCOUNT_STEPS}
        />
      </PageShell>
    );
  }

  if (route === '/sitemap') {
    return (
      <PageShell route={route} onNavigate={onNavigate}>
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-extrabold text-gray-900">
            All Lottery 7 Pages ({ALL_ROUTES.length})
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {ALL_ROUTES.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path);
                }}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-5 transition-all hover:border-brand hover:bg-white hover:shadow-sm"
              >
                <div>
                  <p className="font-display text-base font-extrabold text-brand-dark group-hover:underline">
                    {item.h1}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">{item.description}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-gray-300 transition-transform group-hover:translate-x-1 group-hover:text-brand-dark" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </PageShell>
    );
  }

  // '/privacy'
  return (
    <PageShell route={route} onNavigate={onNavigate}>
      <section className="max-w-3xl space-y-8 text-sm leading-relaxed text-gray-700">
        <div className="flex flex-col gap-4 rounded-2xl border-2 border-red-200 bg-red-50/70 p-6 sm:flex-row sm:items-start">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-brand-dark bg-white font-display text-lg font-extrabold text-brand-dark">
            18+
          </div>
          <div>
            <h2 className="font-display text-lg font-extrabold text-gray-900">
              Strictly 18+ Only — Age Restriction Notice
            </h2>
            <p className="mt-1.5">
              <strong>Lottery 7</strong> is intended strictly for individuals aged{' '}
              <strong>18 years and older (18+)</strong>. Minors are strictly prohibited from
              registering, depositing, or participating in WinGo, K3, 5D, or any related online
              games. By browsing or continuing, you confirm that you meet the minimum legal age
              in your jurisdiction.
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          <h2 className="font-display text-lg font-extrabold text-gray-900">
            Financial Risk &amp; Responsible Play Guidelines
          </h2>
          <p>
            Color and number prediction games such as WinGo and K3 involve an element of financial
            risk and may become addictive. Please follow these responsible play guidelines:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
            <li>Treat online games strictly as entertainment, never as a guaranteed income source.</li>
            <li>Set a strict time and spending limit before playing and never chase losses.</li>
            <li>Never use borrowed money, loans, or household essentials for deposits.</li>
            <li>Take regular breaks and seek help immediately if gaming starts affecting daily life.</li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h2 className="font-display text-lg font-extrabold text-gray-900">
            Regional &amp; Local Law Compliance
          </h2>
          <p>
            Online gaming regulations vary across states and countries. Users are solely
            responsible for verifying and complying with the applicable laws in their state or
            region before registering or making any financial transactions. Do not access or play
            from any jurisdiction where such games are restricted or prohibited by law.
          </p>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-5">
          <ShieldCheck className="mt-0.5 h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="font-display text-base font-extrabold text-gray-900">
              Privacy &amp; Informational Disclaimer
            </h2>
            <p className="mt-1">
              This website is an informational guide and does not collect, store, or process your
              login credentials, mobile number, passwords, OTPs, UPI details, or bank account
              numbers. Always verify the website address in your browser bar before signing in or
              depositing funds.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="font-display text-lg font-extrabold text-gray-900">
            Bonus &amp; Platform Terms
          </h2>
          <p>
            Promotional offers including welcome and recharge bonus rewards (up to ₹1,000),
            UPI/USDT extra percentages, gift codes, and daily attendance awards are governed by
            official platform rules and may be modified or withdrawn at any time without prior
            notice.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
