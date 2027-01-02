import depositBannerWebp from '../assets/images/bonus_1000_banner_1798741210715.webp';

export type RoutePath =
  | '/'
  | '/register'
  | '/login'
  | '/apk'
  | '/wingo'
  | '/bonus'
  | '/recharge'
  | '/withdraw'
  | '/games'
  | '/sitemap'
  | '/privacy';

export interface RouteMeta {
  path: RoutePath;
  label: string;
  title: string;
  description: string;
  priority: string;
  changefreq: string;
  h1: string;
  summary: string;
}

export const SITE_BRAND = {
  name: 'Lottery 7',
  shortName: 'Lottery7',
  domain: 'https://lottery7.cv',
  registerUrl: 'https://www.uulottery7.com/#/register?invitationCode=67661103986',
  logo: '/assets/aistudio/20261230_183831_e682c6de.jpg',
  depositBanner: '/src/assets/images/bonus_1000_banner_1798741210715.jpg',
  depositBannerWebp,
  voiceNote: '/audio/lottery7-bonus-voice.mp3',
  giftCode: '01F844E3C9F23E4A0C4ED4ED2C85EE54',
  lastUpdated: 'January 2, 2027',
};

export const SCREENSHOTS = {
  register: '/assets/aistudio/20261230_183507_a19af556.jpg',
  login: '/assets/aistudio/20261230_183505_6da32560.jpg',
  lobby: '/assets/aistudio/20261230_183503_76f9d041.jpg',
  gamesList: '/assets/aistudio/20261230_183501_e346820e.jpg',
  wingo: '/assets/aistudio/20261230_183459_cd29caf3.jpg',
  account: '/assets/aistudio/20261230_183458_ad1c7cd5.jpg',
  deposit: '/assets/aistudio/20261230_183456_1ef136d2.jpg',
  withdraw: '/assets/aistudio/20261230_183454_303eda7b.jpg',
  activity: '/assets/aistudio/20261230_183453_313c0277.jpg',
  bonusChart: '/assets/aistudio/20261230_183444_affe493f.jpg',
};

export const ROUTE_META: Record<RoutePath, RouteMeta> = {
  '/': {
    path: '/',
    label: 'Lottery 7',
    title: 'Lottery 7 – Lottery7 Official Login, Register & APK',
    description:
      'Lottery 7 (Lottery7) official platform for fast Login, Register, ₹1,000 bonus rewards, Android APK download, and WinGo & K3 games with instant UPI.',
    priority: '1.0',
    changefreq: 'daily',
    h1: 'Lottery 7',
    summary: 'Official Lottery 7 (Lottery7) platform with Login, Register, Android APK, ₹1,000 bonus, and WinGo & K3 games.',
  },
  '/register': {
    path: '/register',
    label: 'Register Account',
    title: 'Register Account – Step-by-Step Sign Up | Lottery 7',
    description:
      'Create a new account in seconds for WinGo & K3 games. Enter your +91 mobile number, set and confirm password, accept terms, and tap Register.',
    priority: '0.6',
    changefreq: 'weekly',
    h1: 'Register on Lottery 7 (Lottery7)',
    summary: 'Enter phone number, set password, confirm password, accept terms, and tap Register.',
  },
  '/login': {
    path: '/login',
    label: 'Member Login Guide',
    title: 'Member Login Guide & Password Help | Lottery7',
    description:
      'Sign in quickly using your registered +91 mobile number or email and password to access WinGo, K3, bonus rewards, and wallet balance.',
    priority: '0.6',
    changefreq: 'weekly',
    h1: 'Login Guide for Lottery 7 (Lottery7)',
    summary: 'Enter your phone number, password, and tap Log in.',
  },
  '/apk': {
    path: '/apk',
    label: 'Android APK Setup',
    title: 'Android APK Download & Home Screen Setup | Lottery 7',
    description:
      'Install the Android APK or add the home screen shortcut for faster WinGo and K3 gameplay, one-tap sign in, and quick wallet access.',
    priority: '0.6',
    changefreq: 'weekly',
    h1: 'Android APK Guide – Lottery 7',
    summary: 'Install on Android or add a home screen shortcut for smooth mobile access.',
  },
  '/wingo': {
    path: '/wingo',
    label: 'WinGo & K3 Rules',
    title: 'WinGo 30sec, 1Min & K3 Game Rules | Lottery 7',
    description:
      'Learn how to open WinGo from the lobby and play 30sec, 1Min, 3Min, and 5Min rounds with Big, Small, Green, Red, Violet, and K3 dice.',
    priority: '0.5',
    changefreq: 'weekly',
    h1: 'WinGo & K3 Game Rules',
    summary: 'Select Lottery, open WinGo, pick WinGo 30sec, and choose Big or Small.',
  },
  '/bonus': {
    path: '/bonus',
    label: 'Bonus Rewards',
    title: 'Welcome & ₹1,000 Deposit Bonus Rewards | Lottery7',
    description:
      'View the ₹1,000 welcome & recharge bonus chart, daily attendance streaks, first gift, betting rebate, and gift code redemption steps.',
    priority: '0.5',
    changefreq: 'weekly',
    h1: '₹1,000 Bonus & Recharge Rewards',
    summary: 'Up to ₹1,000 recharge reward tiers, daily attendance bonus, and official rules.',
  },
  '/recharge': {
    path: '/recharge',
    label: 'Deposit & Recharge',
    title: 'UPI-QR, Paytm & USDT Deposit Steps | Lottery 7',
    description:
      'Recharge your wallet via UPI-QR (+2%), Paytm-QR (+2%), ARPay (+2%), USDT-TRC20 (+3%), or USDT-BEP20 (+3%) with Smart pick routing.',
    priority: '0.5',
    changefreq: 'monthly',
    h1: 'Deposit & Recharge Steps',
    summary: 'Select UPI-QR, choose deposit amount, and tap Deposit.',
  },
  '/withdraw': {
    path: '/withdraw',
    label: 'Withdrawal Steps',
    title: 'Bank Card, UPI & ARPay Withdrawal Steps | Lottery7',
    description:
      'Withdraw your balance smoothly via Bank Card, UPI, ARPay, or USDT with quick preset amounts ranging from ₹200 up to ₹50,000.',
    priority: '0.5',
    changefreq: 'monthly',
    h1: 'Withdrawal Steps & Methods',
    summary: 'Transfer your balance safely using Bank Card, UPI, ARPay, or USDT.',
  },
  '/games': {
    path: '/games',
    label: 'All Games Lobby',
    title: 'All Lobby Games: WinGo, K3, 5D & Casino | Lottery 7',
    description:
      'Explore all game categories in one wallet including WinGo, K3 dice, 5D draws, Moto Racing, Slots, Fishing, PVC, Sports, and live Casino.',
    priority: '0.5',
    changefreq: 'weekly',
    h1: 'All Games & Account Overview',
    summary: 'WinGo, K3, 5D, Moto Racing, Slots, Fishing, PVC, Sports, and Casino in one wallet.',
  },
  '/sitemap': {
    path: '/sitemap',
    label: 'All Pages',
    title: 'Complete Page Directory | Lottery 7',
    description:
      'Browse every Lottery 7 (Lottery7) guide section including register, login, APK, WinGo, ₹1,000 bonus chart, recharge, withdraw, and games.',
    priority: '0.3',
    changefreq: 'monthly',
    h1: 'All Site Sections',
    summary: 'Complete directory of every guide section.',
  },
  '/privacy': {
    path: '/privacy',
    label: 'Privacy & 18+ Policy',
    title: '18+ Responsible Play & Privacy Notice | Lottery 7',
    description:
      'Strict 18+ age requirement, responsible play guidelines, financial risk notice, and account safety tips for Lottery 7 (Lottery7) users.',
    priority: '0.3',
    changefreq: 'yearly',
    h1: 'Privacy Policy & 18+ Responsible Play',
    summary: 'Safety guidelines, 18+ age requirement, and member notice.',
  },
};

export const ALL_ROUTES: RouteMeta[] = Object.values(ROUTE_META);

export interface BonusTier {
  charge: string;
  chargeNum: number;
  reward: string;
  rewardNum: number;
  percent: string;
}

export const SECOND_CHARGE_TIERS: BonusTier[] = [
  { charge: '₹300', chargeNum: 300, reward: '₹37', rewardNum: 37, percent: '12.3%' },
  { charge: '₹500', chargeNum: 500, reward: '₹47', rewardNum: 47, percent: '9.4%' },
  { charge: '₹1,000', chargeNum: 1000, reward: '₹57', rewardNum: 57, percent: '5.7%' },
  { charge: '₹2,000', chargeNum: 2000, reward: '₹117', rewardNum: 117, percent: '5.9%' },
  { charge: '₹3,000', chargeNum: 3000, reward: '₹177', rewardNum: 177, percent: '5.9%' },
  { charge: '₹5,000', chargeNum: 5000, reward: '₹377', rewardNum: 377, percent: '7.5%' },
  { charge: '₹10,000', chargeNum: 10000, reward: '₹1,000', rewardNum: 1000, percent: '10.0%' },
];

export const THIRD_CHARGE_TIERS: BonusTier[] = [
  { charge: '₹500', chargeNum: 500, reward: '₹57', rewardNum: 57, percent: '11.4%' },
  { charge: '₹1,000', chargeNum: 1000, reward: '₹77', rewardNum: 77, percent: '7.7%' },
  { charge: '₹2,000', chargeNum: 2000, reward: '₹117', rewardNum: 117, percent: '5.9%' },
  { charge: '₹5,000', chargeNum: 5000, reward: '₹377', rewardNum: 377, percent: '7.5%' },
  { charge: '₹10,000', chargeNum: 10000, reward: '₹1,000', rewardNum: 1000, percent: '10.0%' },
];

export const BONUS_RULES = [
  'This promotion is only applicable to the official Lottery 7 (Lottery7) platform.',
  'The bonus for the day will be settled and distributed after 0:00 midnight.',
  'This bonus is provided for verified real members. Any abusive or duplicate-account activity is strictly prohibited under platform rules.',
];

export const DEPOSIT_METHODS = [
  { name: 'UPI-QR', bonus: '+2%', note: 'Instant QR scan from any UPI app (PhonePe, GPay, BHIM)' },
  { name: 'Innate UPI-QR', bonus: '+2%', note: 'Built-in UPI QR checkout for quick confirmation' },
  { name: 'PAYTM-QR', bonus: '+2%', note: 'Direct Paytm wallet or UPI QR transfer' },
  { name: 'UPI-QR PAY', bonus: '+2%', note: 'Backup UPI QR route when peak traffic is high' },
  { name: 'ARPay', bonus: '+2%', note: 'Fast ARWallet payment rail supporting UPI' },
  { name: 'USDT-TRC20', bonus: '+3%', note: 'Higher +3% bonus via TRON network USDT deposit' },
  { name: 'USDT-BEP20', bonus: '+3%', note: 'Higher +3% bonus via BNB Smart Chain USDT deposit' },
];

export const WITHDRAW_METHODS = [
  {
    name: 'Bank Card',
    speed: 'Standard IMPS',
    desc: 'Withdraw directly to your linked Indian bank account (PNB, SBI, HDFC, ICICI).',
  },
  {
    name: 'UPI',
    speed: 'Fast transfer',
    desc: 'Receive funds straight to your verified UPI ID using fast payment routing.',
  },
  {
    name: 'ARPay',
    speed: 'Fastest UPI rail',
    desc: 'ARPay supports UPI for fast payment processing and smooth ARWallet payouts.',
  },
  {
    name: 'USDT',
    speed: 'Crypto settlement',
    desc: 'Settle larger withdrawals in USDT directly to your linked TRC20/BEP20 wallet.',
  },
];

export const WITHDRAW_AMOUNTS = ['₹200', '₹500', '₹1K', '₹3K', '₹5K', '₹10K', '₹20K', '₹50K'];

export type ArrowDirection = 'left' | 'right' | 'down' | 'up';

export interface AnnotationStep {
  id: number;
  label: string;
  title: string;
  detail: string;
  /** Exact center X (%) on the 589x1280 screenshot where the animated arrow sits */
  x: number;
  /** Exact center Y (%) on the 589x1280 screenshot where the animated arrow sits */
  y: number;
  /** Direction the arrow points toward the exact button/input */
  dir: ArrowDirection;
  /** Exact target highlight box in % (left, top, width, height) */
  box?: { left: number; top: number; width: number; height: number };
  color?: string;
}

export const REGISTER_STEPS: AnnotationStep[] = [
  {
    id: 1,
    label: 'Phone',
    title: 'Enter 10-Digit Phone Number',
    detail: 'Select country code +91 and enter your active mobile number without spaces.',
    x: 80,
    y: 38.2,
    dir: 'down',
    box: { left: 29, top: 41.8, width: 65, height: 5.5 },
    color: '#E8453C',
  },
  {
    id: 2,
    label: 'Password',
    title: 'Set Strong Password',
    detail: 'Create an 8+ character password mixing letters and numbers (keep it private).',
    x: 80,
    y: 49.6,
    dir: 'down',
    box: { left: 5, top: 52.8, width: 90, height: 5.5 },
    color: '#E8453C',
  },
  {
    id: 3,
    label: 'Confirm',
    title: 'Confirm Your Password',
    detail: 'Re-type the exact same password to avoid typos before activating your account.',
    x: 80,
    y: 60.4,
    dir: 'down',
    box: { left: 5, top: 63.6, width: 90, height: 5.5 },
    color: '#E8453C',
  },
  {
    id: 4,
    label: 'Agree',
    title: 'Accept Privacy Agreement',
    detail: 'Ensure the checkmark is ticked next to "I have read and agree [Privacy Agreement]".',
    x: 7.5,
    y: 82.8,
    dir: 'down',
    box: { left: 4.5, top: 85.1, width: 6, height: 3.1 },
    color: '#D97706',
  },
  {
    id: 5,
    label: 'Register',
    title: 'Tap Register Button',
    detail: 'Press the red Register button at the bottom to complete sign up instantly.',
    x: 77,
    y: 93.2,
    dir: 'left',
    box: { left: 11, top: 90.3, width: 78, height: 5.8 },
    color: '#16A34A',
  },
];

export const LOGIN_STEPS: AnnotationStep[] = [
  {
    id: 1,
    label: 'Phone',
    title: 'Enter Registered Mobile Number',
    detail: 'Type your 10-digit registered mobile number with +91 country code selected.',
    x: 76,
    y: 44.5,
    dir: 'down',
    box: { left: 29, top: 47.8, width: 65, height: 5.8 },
    color: '#E8453C',
  },
  {
    id: 2,
    label: 'Password',
    title: 'Enter Your Password',
    detail: 'Type your account password. Tap the eye icon if you want to check it.',
    x: 76,
    y: 55.6,
    dir: 'down',
    box: { left: 5, top: 58.8, width: 90, height: 5.8 },
    color: '#D97706',
  },
  {
    id: 3,
    label: 'Log in',
    title: 'Tap Log in',
    detail: 'Press the Log in button to enter your Lottery 7 wallet and game lobby.',
    x: 76,
    y: 77.2,
    dir: 'left',
    box: { left: 11, top: 74.3, width: 78, height: 5.8 },
    color: '#16A34A',
  },
];

export const RECHARGE_STEPS: AnnotationStep[] = [
  {
    id: 1,
    label: 'UPI-QR',
    title: 'Select UPI-QR (+2% Bonus)',
    detail: 'Tap the UPI-QR payment tile (first option) for fast recharge with +2% extra bonus.',
    x: 15.5,
    y: 35.6,
    dir: 'down',
    box: { left: 3.5, top: 37.5, width: 23.5, height: 11 },
    color: '#E8453C',
  },
  {
    id: 2,
    label: 'Amount',
    title: 'Select Deposit Amount',
    detail: 'Choose your recharge tier (₹100, ₹200, ₹300, ₹500, ₹600, ₹800, or higher).',
    x: 68,
    y: 74.2,
    dir: 'down',
    box: { left: 4, top: 77.6, width: 92, height: 8.5 },
    color: '#D97706',
  },
  {
    id: 3,
    label: 'Deposit',
    title: 'Tap Deposit Button',
    detail: 'Confirm the bottom-right Deposit button and complete your UPI QR payment.',
    x: 64,
    y: 88.6,
    dir: 'right',
    box: { left: 74, top: 86, width: 23, height: 5.2 },
    color: '#16A34A',
  },
];

export const WITHDRAW_STEPS: AnnotationStep[] = [
  {
    id: 1,
    label: 'Balance',
    title: 'Check Available Balance',
    detail: 'Verify your withdrawable balance in the red summary card before submitting.',
    x: 64,
    y: 28.5,
    dir: 'left',
    box: { left: 6, top: 23.2, width: 32, height: 9.2 },
    color: '#D97706',
  },
  {
    id: 2,
    label: 'Rail',
    title: 'Choose Bank Card, UPI, or USDT',
    detail: 'Pick BANK CARD for direct IMPS, UPI/ARPay for fast payout, or USDT for crypto.',
    x: 50,
    y: 45.2,
    dir: 'down',
    box: { left: 4, top: 47.4, width: 92, height: 10.6 },
    color: '#E8453C',
  },
  {
    id: 3,
    label: 'Account',
    title: 'Verify Linked Bank Account',
    detail: 'Confirm your masked bank number, or tap the arrow row to add another account.',
    x: 84,
    y: 63.6,
    dir: 'right',
    box: { left: 4, top: 59.8, width: 92, height: 7.5 },
    color: '#E8453C',
  },
  {
    id: 4,
    label: 'Amount',
    title: 'Select Withdrawal Tier',
    detail: 'Choose ₹200, ₹500, ₹1K, ₹3K, ₹5K, ₹10K, ₹20K, or ₹50K and confirm with password.',
    x: 72,
    y: 74.8,
    dir: 'down',
    box: { left: 4, top: 78.2, width: 92, height: 10.2 },
    color: '#16A34A',
  },
];

export const SELECT_WINGO_STEPS: AnnotationStep[] = [
  {
    id: 1,
    label: 'Lottery',
    title: 'Tap Lottery Category',
    detail: 'Tap the middle pink-orange Lottery tile on the Lottery 7 home lobby.',
    x: 50,
    y: 25.8,
    dir: 'down',
    box: { left: 35, top: 27.6, width: 30, height: 14 },
    color: '#E8453C',
  },
  {
    id: 2,
    label: 'WinGo',
    title: 'Select WINGO Game Card',
    detail: 'Tap the bright WINGO tile on the left to open the live WinGo game.',
    x: 18,
    y: 51.6,
    dir: 'down',
    box: { left: 3, top: 53.5, width: 30, height: 20.5 },
    color: '#16A34A',
  },
];

export const PLAY_WINGO_STEPS: AnnotationStep[] = [
  {
    id: 1,
    label: 'WinGo 30sec',
    title: 'Select WinGo 30sec',
    detail: 'Choose the WinGo 30sec tab at the top-left for fast 30-second rounds.',
    x: 15,
    y: 37.3,
    dir: 'up',
    box: { left: 3.5, top: 24.8, width: 23, height: 11 },
    color: '#E8453C',
  },
  {
    id: 2,
    label: 'Big',
    title: 'Tap Big (5–9)',
    detail: 'Select Big to predict numbers 5, 6, 7, 8, or 9 and confirm before the timer ends.',
    x: 28,
    y: 76.2,
    dir: 'down',
    box: { left: 7.5, top: 78.3, width: 42.5, height: 4.5 },
    color: '#D97706',
  },
];

export const ACCOUNT_STEPS: AnnotationStep[] = [
  {
    id: 1,
    label: 'UID',
    title: 'Copy Your Unique UID',
    detail: 'View member name, VIP badge, and copyable UID number for quick reference.',
    x: 68,
    y: 23.2,
    dir: 'left',
    box: { left: 25, top: 21.8, width: 32, height: 2.8 },
    color: '#D97706',
  },
  {
    id: 2,
    label: 'Shortcuts',
    title: 'ARWallet, Deposit, Withdraw & VIP',
    detail: 'Jump directly into wallet transfers or VIP rewards from this quick row.',
    x: 50,
    y: 38.6,
    dir: 'down',
    box: { left: 4, top: 40.5, width: 92, height: 8 },
    color: '#E8453C',
  },
  {
    id: 3,
    label: 'History',
    title: 'View Game & Payment History',
    detail: 'Open Game History, Transaction, Deposit, and Withdraw logs anytime.',
    x: 50,
    y: 50.6,
    dir: 'down',
    box: { left: 4, top: 52.5, width: 92, height: 17.5 },
    color: '#2563EB',
  },
  {
    id: 4,
    label: 'Gifts',
    title: 'Redeem Gift Codes',
    detail: 'Tap Gifts below Notification to paste your Lottery 7 gift code.',
    x: 72,
    y: 83,
    dir: 'left',
    box: { left: 4, top: 80.2, width: 92, height: 5.5 },
    color: '#16A34A',
  },
];

export const ACTIVITY_STEPS: AnnotationStep[] = [
  {
    id: 1,
    label: 'Totals',
    title: 'Today & Total Bonus Summary',
    detail: 'Track live bonus earnings and tap Bonus details for complete payout logs.',
    x: 88,
    y: 23.5,
    dir: 'left',
    box: { left: 10, top: 19.5, width: 76, height: 7.5 },
    color: '#D97706',
  },
  {
    id: 2,
    label: 'Rewards',
    title: 'Activity, Invite & Rebate Icons',
    detail: 'Open Activity Award, Invitation bonus, Betting rebate, or First gift.',
    x: 50,
    y: 33.8,
    dir: 'down',
    box: { left: 5, top: 35.5, width: 90, height: 8 },
    color: '#E8453C',
  },
  {
    id: 3,
    label: 'Gifts',
    title: 'Gifts Code Redemption',
    detail: 'Tap Gifts on the left to enter your redemption code and claim rewards.',
    x: 26,
    y: 47,
    dir: 'down',
    box: { left: 4, top: 47.5, width: 44, height: 17 },
    color: '#16A34A',
  },
  {
    id: 4,
    label: 'Daily',
    title: 'Attendance Bonus Streaks',
    detail: 'Check in consecutive days—longer streaks unlock larger daily rewards.',
    x: 74,
    y: 47,
    dir: 'down',
    box: { left: 52, top: 47.5, width: 44, height: 17 },
    color: '#2563EB',
  },
];

export const GAME_CATEGORIES = [
  {
    name: 'WinGo',
    category: 'Lottery',
    desc: 'Fast 30sec, 1Min, 3Min, and 5Min color & number rounds with Green, Red, Violet, and Big/Small.',
    highlight: 'Most Played',
  },
  {
    name: 'K3',
    category: 'Lottery',
    desc: 'Three-dice sum and combination lottery rounds with simple odd/even and size predictions.',
    highlight: 'Dice Rounds',
  },
  {
    name: '5D',
    category: 'Lottery',
    desc: 'Five-position digit draws allowing single-slot or combined high/low predictions.',
    highlight: '5-Digit Draw',
  },
  {
    name: 'Moto Racing',
    category: 'Mini games',
    desc: 'High-speed racing rounds accessible right from the Lottery7 home game grid.',
    highlight: 'Fast Action',
  },
  {
    name: 'Slots & Fishing',
    category: 'Arcade',
    desc: 'Classic reel slots and interactive fishing tables inside the main lobby slider.',
    highlight: 'Instant Play',
  },
  {
    name: 'PVC, Sports & Casino',
    category: 'Live & Cards',
    desc: 'Card games (PVC), sports markets, and live casino rooms inside one Lottery7 wallet.',
    highlight: 'Single Wallet',
  },
];

export const HOME_JUMP_LINKS = [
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

export const LOTTERY7_FEATURES = [
  {
    title: 'Fast WinGo & K3 Rounds on Lottery 7',
    desc: 'Switch between 30sec, 1Min, 3Min, and 5Min WinGo rounds plus K3 dice and 5D number draws with live period countdowns.',
  },
  {
    title: 'Up to ₹1,000 Welcome & Recharge Bonus',
    desc: 'New and active Lottery7 members unlock welcome & recharge reward tiers up to ₹1,000, settled daily after 0:00 midnight.',
  },
  {
    title: 'Extra +2% UPI & +3% USDT Bonus',
    desc: 'Use UPI-QR, Innate UPI-QR, Paytm-QR, or ARPay for +2% deposit credit, or USDT-TRC20 / BEP20 for +3% extra.',
  },
  {
    title: 'Single-Wallet Lottery7 Lobby',
    desc: 'Access WinGo, K3, 5D, Moto Racing, Slots, Fishing, PVC card games, Sports, and live Casino with one balance.',
  },
  {
    title: 'Daily Attendance & Gift Codes',
    desc: 'Build daily check-in streaks inside the Activity hub and redeem gift codes directly under Gifts.',
  },
  {
    title: 'Mobile-First Android APK & Web Play',
    desc: 'Play smoothly in any mobile browser or pin the Lottery 7 home screen shortcut / APK for one-tap login.',
  },
];

export const PAYMENT_OVERVIEW_ROWS = [
  { method: 'UPI-QR / Paytm-QR', type: 'Deposit', bonus: '+2%', range: '₹100 – ₹50,000', speed: 'Instant QR scan' },
  { method: 'ARPay (UPI Rail)', type: 'Deposit & Withdraw', bonus: '+2% on deposit', range: '₹200 – ₹50,000', speed: 'Fast UPI settlement' },
  { method: 'Bank Card (IMPS)', type: 'Withdraw', bonus: '—', range: '₹200 – ₹50,000', speed: 'Standard IMPS' },
  { method: 'USDT-TRC20 / BEP20', type: 'Deposit & Withdraw', bonus: '+3% on deposit', range: 'Crypto tier', speed: 'Blockchain confirmation' },
];

export const PLAYER_PROTECTION_POINTS = [
  {
    title: 'HTTPS Encrypted Access',
    desc: 'Always check for the browser padlock before entering your +91 mobile number or password during Lottery 7 Login.',
  },
  {
    title: 'Strong Password & Zero Sharing',
    desc: 'Use an 8+ character mix of letters and numbers. Never share your login password, OTP, or payment PIN with anyone.',
  },
  {
    title: 'Anti-Imitation & Phishing Alerts',
    desc: 'Beware of copycat links, Telegram groups promising guaranteed wins, or fake apps demanding extra unlock fees for withdrawals.',
  },
  {
    title: 'Full Wallet & Payment History',
    desc: 'Track every bet, deposit, bonus credit, and withdrawal in real time inside Account → Game History & Transaction logs.',
  },
  {
    title: 'Smoother Connectivity with 1.1.1.1',
    desc: 'If mobile pages load slowly on local networks, the lobby suggests using the official Cloudflare 1.1.1.1 DNS utility.',
  },
  {
    title: 'Strict 18+ Responsible Play',
    desc: 'Lottery 7 (Lottery7) is strictly for adults 18+. Set a personal budget, play for entertainment only, and follow your state laws.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What is Lottery 7 (Lottery7) and how do I register?',
    a: 'Lottery 7 (also searched as Lottery7) is an online WinGo and K3 gaming platform featuring 5D, Moto Racing, Slots, Fishing, Sports, and Casino. To register on Lottery 7, tap Register, enter your +91 mobile number, set and confirm a strong password, tick the Privacy Agreement, and press Register to claim up to ₹1,000 bonus rewards.',
  },
  {
    q: 'How do I complete Lottery 7 login and Lottery7 login?',
    a: 'Tap the Login button at the top of Lottery 7 (Lottery7), select Phone Number (+91) or Email, enter your credentials, and tap Log in. If you forget your password, use "Forgot password?" on the login screen to reach customer service.',
  },
  {
    q: 'How much bonus can I claim on Lottery 7 after registering?',
    a: 'New and active Lottery 7 (Lottery7) members can claim up to ₹1,000 in welcome & recharge bonus rewards, plus daily attendance bonuses, +2% extra on UPI-QR/ARPay deposits, +3% on USDT deposits, and redeemable gift codes.',
  },
  {
    q: 'What is the Lottery 7 gift code?',
    a: 'Once logged into Lottery 7 (Lottery7), open Activity → Gifts (or Account → Gifts) and paste Gift Code 01F844E3C9F23E4A0C4ED4ED2C85EE54 to check for active redemption rewards.',
  },
  {
    q: 'How do I install the Lottery 7 APK (Lottery7 App) on Android?',
    a: 'Inside the Lottery7 lobby, tap the download icon in the top-right header or the "Add to Desktop" bar at the bottom to install the Android shortcut/APK for instant access.',
  },
  {
    q: 'Which payment methods are supported for Recharge and Withdraw?',
    a: 'For Recharge (Deposit), Lottery 7 supports UPI-QR (+2%), Innate UPI-QR (+2%), PAYTM-QR (+2%), UPI-QR PAY (+2%), ARPay (+2%), USDT-TRC20 (+3%), and USDT-BEP20 (+3%) with Smart pick routing. For Withdrawals, choose ARPay, Bank Card, UPI, or USDT with quick tiers from ₹200 up to ₹50K.',
  },
  {
    q: 'How does the WinGo game work on Lottery 7?',
    a: 'From the Lottery 7 lobby, tap Lottery → WINGO. Pick a round timer (30sec, 1Min, 3Min, or 5Min). Choose a Color (Green, Violet, or Red), an exact Number (0–9), or Big (5–9) / Small (0–4), pick a multiplier (X1 to X50), and confirm before the countdown reaches zero.',
  },
  {
    q: 'How does Lottery 7 protect players and stay safe to use?',
    a: 'Always verify HTTPS before signing in to Lottery7, use a strong password, avoid unverified third-party links promising guaranteed wins, review your Transaction history regularly, and play responsibly only if you are 18 years or older and allowed by your local laws.',
  },
];
