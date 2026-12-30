import fs from 'node:fs';
import path from 'node:path';

const DOMAIN = 'https://lottery7.cv';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const INDEX_FILE = path.join(DIST_DIR, 'index.html');

const ROUTES = [
  {
    path: '/',
    title: 'Lottery 7 – Online WinGo & K3 Game, Login & Register',
    description:
      'Lottery 7 (7 Lottery) is an online WinGo and K3 gaming platform with register, login, Android APK, ₹777 bonus chart, UPI & USDT payments.',
    h1: 'Lottery 7',
    body: 'Lottery 7 (7 Lottery / Lottery7) is an online WinGo and K3 gaming and entertainment platform featuring account register, login, Android APK, full 2nd and 3rd recharge bonus chart up to ₹777, UPI-QR (+2%) and USDT (+3%) deposits, and withdrawals via Bank Card, UPI, ARPay, or USDT. Strictly 18+ only.',
    priority: '1.0',
    changefreq: 'daily',
  },
  {
    path: '/register',
    title: 'Lottery 7 Register – Create Account for WinGo & K3',
    description:
      'Complete Lottery 7 register in seconds to play WinGo and K3 games. Enter your +91 mobile number, set and confirm password, and tap Register.',
    h1: 'Lottery 7 Register',
    body: 'Create your Lottery 7 account to play WinGo and K3 games. Enter your 10-digit +91 mobile number, set a strong password, confirm the password, tick the Privacy Agreement, and press Register.',
    priority: '0.85',
    changefreq: 'weekly',
  },
  {
    path: '/login',
    title: 'Lottery 7 Login – Sign In to Play WinGo & K3 Games',
    description:
      'Sign in to Lottery 7 using your registered +91 mobile number and password to access WinGo, K3, 5D, recharge bonus, and wallet balance.',
    h1: 'Lottery 7 Login',
    body: 'Sign in to your Lottery 7 account in 3 steps: enter your registered phone number, type your password, and tap Log in to open WinGo, K3, bonus rewards, and wallet history.',
    priority: '0.85',
    changefreq: 'weekly',
  },
  {
    path: '/apk',
    title: 'Lottery 7 APK – Android App for WinGo & K3 Games',
    description:
      'Download the Lottery 7 APK or add the home screen shortcut for faster WinGo and K3 game play, smooth login, and quick wallet access.',
    h1: 'Lottery 7 APK',
    body: 'Install the Lottery 7 Android APK or tap Add to Desktop from the lobby for instant access to WinGo 30sec, K3 dice, 5D draws, and fast deposits.',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    path: '/wingo',
    title: 'Lottery 7 WinGo – 30sec, 1Min, Big & Small Game',
    description:
      'Learn how to open WinGo from the Lottery 7 lobby and play 30sec, 1Min, 3Min, and 5Min rounds with Big, Small, Green, Red, and Violet.',
    h1: 'Lottery 7 WinGo Game',
    body: 'From the Lottery 7 lobby, tap Lottery and select WINGO. Pick WinGo 30sec and choose Big (5–9), Small (0–4), Green (1,3,7,9), Red (2,4,6,8), or Violet (0,5).',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    path: '/bonus',
    title: 'Lottery 7 Bonus Chart – Up to ₹777 Recharge Rewards',
    description:
      'Check the Lottery 7 2nd and 3rd recharge bonus chart up to ₹777, attendance bonus, first gift, betting rebate, and gift code redemption.',
    h1: 'Lottery 7 Bonus Chart',
    body: 'Second Charge Rewards: ₹300→₹37, ₹500→₹47, ₹1000→₹57, ₹2000→₹117, ₹3000→₹177, ₹5000→₹377, ₹10000→₹777. Third Charge Rewards: ₹500→₹57, ₹1000→₹77, ₹2000→₹117, ₹5000→₹377, ₹10000→₹777.',
    priority: '0.75',
    changefreq: 'weekly',
  },
  {
    path: '/recharge',
    title: 'Lottery 7 Recharge – UPI-QR, Paytm & USDT Deposit',
    description:
      'Recharge your Lottery 7 wallet via UPI-QR (+2%), Paytm-QR (+2%), ARPay (+2%), USDT-TRC20 (+3%), or USDT-BEP20 (+3%) to play WinGo and K3.',
    h1: 'Lottery 7 Recharge',
    body: 'Add funds to your Lottery 7 wallet in 3 steps: pick UPI-QR (+2% bonus), select your deposit amount, and tap Deposit. USDT-TRC20 and USDT-BEP20 give +3% extra bonus.',
    priority: '0.75',
    changefreq: 'monthly',
  },
  {
    path: '/withdraw',
    title: 'Lottery 7 Withdraw – Bank Card, UPI, ARPay & USDT',
    description:
      'Withdraw your Lottery 7 balance easily via Bank Card, UPI, ARPay, or USDT with quick amount tiers from ₹200 to ₹50,000.',
    h1: 'Lottery 7 Withdraw',
    body: 'Withdraw your Lottery 7 wallet balance using Bank Card, UPI, ARPay, or USDT. Preset withdrawal amounts range from ₹200 up to ₹50K.',
    priority: '0.75',
    changefreq: 'monthly',
  },
  {
    path: '/games',
    title: 'Lottery 7 Games – WinGo, K3, 5D, Slots & Casino',
    description:
      'Explore all Lottery 7 game categories including WinGo, K3 dice, 5D lottery, Moto Racing, Slots, Fishing, PVC, Sports, and live Casino.',
    h1: 'Lottery 7 Games',
    body: 'Explore WinGo, K3, 5D, Moto Racing, Slots, Fishing, PVC card rooms, Sports, and live Casino inside one Lottery 7 account and wallet.',
    priority: '0.75',
    changefreq: 'weekly',
  },
  {
    path: '/sitemap',
    title: 'All Lottery 7 Pages – Complete WinGo & K3 Directory',
    description:
      'Browse every Lottery 7 page including register, login, APK, WinGo, bonus chart, recharge, withdraw, and all games.',
    h1: 'All Lottery 7 Pages',
    body: 'Complete directory of Lottery 7 pages: Home, Register, Login, APK, WinGo Game, Bonus Chart, Recharge, Withdraw, Games, and Privacy Policy.',
    priority: '0.4',
    changefreq: 'monthly',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy & Responsible Play – Lottery 7',
    description:
      'Privacy notice, 18+ responsible play guidelines, and account safety tips for Lottery 7 WinGo and K3 game players.',
    h1: 'Privacy Policy & Responsible Play',
    body: 'Strictly 18+ Only. Lottery 7 is intended exclusively for adults aged 18 years and older. WinGo and K3 games involve financial risk and may be habit-forming. Play responsibly within a personal budget and follow applicable local and state laws.',
    priority: '0.3',
    changefreq: 'yearly',
  },
];

const HOME_JUMP_LINKS = [
  { id: 'all-about-lottery-7-platform', label: 'All About Lottery 7 Platform' },
  { id: 'features-of-lottery-7', label: 'Features of Lottery 7' },
  { id: 'register', label: 'Lottery 7 Register' },
  { id: 'login', label: 'Lottery 7 Login' },
  { id: 'bonus', label: 'Recharge Bonus Chart' },
  { id: 'payment-methods', label: 'Payment Methods' },
  { id: 'wingo', label: 'WinGo & K3 Games' },
  { id: 'how-lottery-7-protects-players', label: 'How Lottery 7 Protects Players' },
  { id: 'responsible-play', label: '18+ Responsible Play' },
  { id: 'faq', label: 'FAQ' },
];

const STATIC_FAQ = [
  {
    q: 'What is Lottery 7 (7 Lottery / Lottery7) and how do I register?',
    a: 'Lottery 7 (also searched as Lottery7, 7 Lottery, or Lottery Seven) is an online gaming and entertainment platform featuring WinGo, K3, 5D, Moto Racing, Slots, Fishing, Sports, and Casino. Enter your +91 mobile number, set and confirm a password, accept terms, and tap Register.',
  },
  {
    q: 'How much bonus do I get on my 2nd and 3rd deposit on Lottery 7?',
    a: '2nd recharge: ₹300→₹37, ₹500→₹47, ₹1,000→₹57, ₹2,000→₹117, ₹3,000→₹177, ₹5,000→₹377, ₹10,000→₹777. 3rd recharge: ₹500→₹57, ₹1,000→₹77, ₹2,000→₹117, ₹5,000→₹377, ₹10,000→₹777.',
  },
  {
    q: 'Which payment methods are supported for Recharge and Withdraw?',
    a: 'Deposit supports UPI-QR (+2%), Innate UPI-QR (+2%), PAYTM-QR (+2%), UPI-QR PAY (+2%), ARPay (+2%), USDT-TRC20 (+3%), and USDT-BEP20 (+3%). Withdraw supports ARPay, Bank Card, UPI, and USDT from ₹200 to ₹50K.',
  },
  {
    q: 'How does Lottery 7 protect players and stay safe to use?',
    a: 'Always verify HTTPS before signing in, use a strong password, avoid copycat sites demanding unlock fees, check Transaction history regularly, and play responsibly if 18+ and allowed by local laws.',
  },
];

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

if (!fs.existsSync(INDEX_FILE)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(INDEX_FILE, 'utf8');
const today = new Date().toISOString().slice(0, 10);

for (const route of ROUTES) {
  const canonicalUrl = `${DOMAIN}${route.path}`;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);

  let html = template;

  // Replace title
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);

  // Replace meta description
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${safeDesc}" />`
  );

  // Replace OpenGraph & Twitter tags
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );

  // Inject self-referencing canonical URL + rich per-route JSON-LD before </head>
  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      name: route.title,
      description: route.description,
      url: canonicalUrl,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${DOMAIN}/#website` },
      dateModified: today,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Lottery 7', item: `${DOMAIN}/` },
        ...(route.path !== '/'
          ? [{ '@type': 'ListItem', position: 2, name: route.h1, item: canonicalUrl }]
          : []),
      ],
    },
  ];

  if (route.path === '/' || route.path === '/apk') {
    graph.push({
      '@type': 'SoftwareApplication',
      name: 'Lottery 7',
      alternateName: ['Lottery7', '7 Lottery'],
      applicationCategory: 'GameApplication',
      operatingSystem: 'Android, Web',
      url: `${DOMAIN}/`,
      description:
        'Online WinGo, K3, and 5D gaming platform with register, login, ₹777 recharge bonus chart, UPI & USDT payments.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
    });
  }

  if (route.path === '/') {
    graph.push({
      '@type': 'ItemList',
      name: 'Lottery 7 Quick Sections',
      itemListElement: HOME_JUMP_LINKS.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.label,
        url: `${DOMAIN}/#${item.id}`,
      })),
    });
    graph.push({
      '@type': 'FAQPage',
      mainEntity: STATIC_FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  const routeLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });

  const headInject = `\n    <link rel="canonical" href="${canonicalUrl}" />\n    <script type="application/ld+json" id="ld-json-route">${routeLd}</script>\n  </head>`;
  html = html.replace('</head>', headInject);

  // Inject unique static semantic fallback inside <noscript> for non-JS crawlers
  const navLinksHtml = ROUTES.map(
    (r) => `<a href="${r.path}">${escapeHtml(r.h1)}</a>`
  ).join(' | ');
  const homeSectionsHtml =
    route.path === '/'
      ? `<nav aria-label="On this page">${HOME_JUMP_LINKS.map(
          (l) => `<a href="#${l.id}">${escapeHtml(l.label)}</a>`
        ).join(' | ')}</nav>` +
        `<section id="all-about-lottery-7-platform"><h2>All About Lottery 7 Platform</h2><p>Lottery 7 (7 Lottery) is an online WinGo and K3 gaming platform offering register, login, APK, bonus rewards up to ₹777, and multi-game access.</p></section>` +
        `<section id="features-of-lottery-7"><h2>Features of Lottery 7</h2><p>Fast 30sec WinGo and K3 rounds, 2nd and 3rd recharge bonus chart up to ₹777, +2% UPI and +3% USDT bonus, daily attendance streaks, and single-wallet lobby.</p></section>` +
        `<section id="payment-methods"><h2>Payment Methods on Lottery 7</h2><p>Supports UPI-QR (+2%), Paytm-QR (+2%), ARPay (+2%), Bank Card IMPS, USDT-TRC20 (+3%), and USDT-BEP20 (+3%).</p></section>` +
        `<section id="how-lottery-7-protects-players"><h2>How Lottery 7 Protects Players</h2><p>HTTPS access, strong passwords, phishing awareness, full Transaction logs, and strict 18+ responsible play guidelines.</p></section>`
      : '';
  const noscriptHtml = `<noscript><main><h1>${escapeHtml(route.h1)}</h1><p>${escapeHtml(
    route.body
  )}</p>${homeSectionsHtml}<nav>${navLinksHtml}</nav></main></noscript>`;
  html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscriptHtml}`);

  if (route.path === '/') {
    fs.writeFileSync(INDEX_FILE, html, 'utf8');
  } else {
    const outDir = path.join(DIST_DIR, route.path.slice(1));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  }
}

// Keep dist/sitemap.xml freshly synced with exact canonical URLs + logo image metadata
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${ROUTES.map(
  (r) => `  <url>
    <loc>${DOMAIN}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>${
      r.path === '/'
        ? `\n    <image:image>\n      <image:loc>${DOMAIN}/assets/aistudio/20261230_183831_e682c6de.jpg</image:loc>\n      <image:title>Lottery 7 Logo</image:title>\n    </image:image>`
        : ''
    }
  </url>`
).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Generated ${ROUTES.length} unique SEO HTML pages and dist/sitemap.xml`);
