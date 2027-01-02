import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, LogIn, Pause, Play, Sparkles, Volume2 } from 'lucide-react';
import {
  SECOND_CHARGE_TIERS,
  SITE_BRAND,
  THIRD_CHARGE_TIERS,
} from '../data/siteData';
import { CopyCodeBox } from './CopyCodeBox';

export function DepositBonusHero() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };
    const onTimeUpdate = () => {
      if (audio.duration > 0) {
        setProgress(Math.min(100, Math.round((audio.currentTime / audio.duration) * 100)));
      }
    };

    audio.addEventListener('ended', onEnded);
    audio.addEventListener('timeupdate', onTimeUpdate);
    return () => {
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('timeupdate', onTimeUpdate);
    };
  }, []);

  const toggleVoice = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <section className="l7-hero-bg relative overflow-hidden border-b border-gray-200">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16">
        {/* Top Centered Animated Logo + Primary Keywords Lottery 7 & Lottery7 */}
        <div className="animate-fade-up mx-auto max-w-2xl text-center">
          <div className="l7-logo-hero mx-auto mb-5 h-24 w-24 rounded-3xl border-2 border-red-200/90 bg-brand shadow-xl sm:h-28 sm:w-28 cursor-pointer">
            <img
              src={SITE_BRAND.logo}
              alt="Lottery 7 Lottery7 official logo"
              width={112}
              height={112}
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full rounded-[22px] object-cover"
            />
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
            Lottery{' '}
            <span className="animate-l7-digit inline-flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand via-brand-dark to-red-800 text-white shadow-lg align-middle ml-1">
              7
            </span>
          </h1>

          <div className="mx-auto mt-4 h-1 w-40 rounded-full bg-gradient-to-r from-amber-400 via-brand to-brand-dark" />
          <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
            <strong>Lottery 7</strong> (<strong>Lottery7</strong>) — Official WinGo &amp; K3 game
            platform with fast <strong>Login</strong>, <strong>Register</strong>, Android APK,{' '}
            <strong>₹1,000 bonus rewards</strong>, UPI deposit &amp; quick withdrawal.
          </p>
        </div>

        {/* Animated Primary Register & Login Buttons */}
        <div className="animate-fade-up-delay-1 mx-auto mt-6 flex max-w-md flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={SITE_BRAND.registerUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="btn-register-anim inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-dark via-brand to-brand-dark px-8 py-3.5 text-sm font-extrabold text-white whitespace-nowrap cursor-pointer"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            Register Now
          </a>
          <a
            href={SITE_BRAND.registerUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="btn-login-anim inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-brand-dark bg-white px-8 py-3.5 text-sm font-extrabold text-brand-dark hover:bg-red-50 whitespace-nowrap cursor-pointer"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            Login
          </a>
        </div>

        {/* Top Highlighted ₹1,000 Bonus Banner Image + Voice Note + Register CTA */}
        <div className="animate-fade-up-delay-2 hero-card-sheen relative mx-auto mt-8 max-w-5xl rounded-3xl border border-amber-300/30 bg-gradient-to-br from-[#520808] via-[#8F1212] to-[#C82822] shadow-2xl">
          <picture>
            <source srcSet={SITE_BRAND.depositBannerWebp} type="image/webp" />
            <img
              src={SITE_BRAND.depositBanner}
              alt="Lottery 7 ₹1,000 Welcome and Deposit Bonus Banner"
              width={1200}
              height={670}
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-80"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/35" />

          <div className="relative z-10 grid gap-6 p-6 sm:p-9 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-300 uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lottery 7 · Lottery7 Special Welcome Offer</span>
              </div>

              <h2 className="font-display text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                Register on Lottery 7 &amp; Claim{' '}
                <span className="animate-gold-shine text-amber-300 tabular-nums">₹1,000 Bonus</span>
              </h2>

              <p className="max-w-xl text-sm leading-relaxed text-red-50/95">
                रजिस्टर करके अपना <strong>₹1,000</strong> का बोनस प्राप्त करें! Create your Lottery 7
                (Lottery7) account, complete quick deposit via UPI-QR (+2%) or USDT (+3%), and enjoy
                WinGo &amp; K3 rounds.
              </p>

              {/* Interactive Voice Note Bar */}
              <div className="rounded-2xl border border-white/20 bg-black/60 p-3.5">
                <audio ref={audioRef} src={SITE_BRAND.voiceNote} preload="none" />
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    onClick={toggleVoice}
                    aria-label={isPlaying ? 'Pause bonus voice note' : 'Play ₹1,000 bonus voice note'}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-400 text-gray-950 shadow-md transition-transform hover:scale-105 hover:bg-amber-300 cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
                    ) : (
                      <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                        <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        Hindi Voice Guide · ₹1,000 Bonus
                      </span>
                      <div className="flex h-4 items-end gap-0.5" aria-hidden="true">
                        <span className={`w-1 rounded-full bg-amber-300 ${isPlaying ? 'l7-eq-bar h-3.5' : 'h-1.5 opacity-60'}`} />
                        <span className={`w-1 rounded-full bg-amber-300 ${isPlaying ? 'l7-eq-bar-2 h-4' : 'h-2.5 opacity-60'}`} />
                        <span className={`w-1 rounded-full bg-amber-300 ${isPlaying ? 'l7-eq-bar-3 h-3' : 'h-2 opacity-60'}`} />
                        <span className={`w-1 rounded-full bg-amber-300 ${isPlaying ? 'l7-eq-bar h-4' : 'h-1.5 opacity-60'}`} />
                      </div>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-white/90">
                      &ldquo;Lottery 7 पर अभी रजिस्टर करके अपना ₹1,000 का बोनस प्राप्त करें।&rdquo;
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full rounded-full bg-amber-400 transition-all duration-150"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={SITE_BRAND.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="btn-register-anim inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-7 py-3 text-sm font-extrabold text-gray-950 hover:bg-amber-300 cursor-pointer whitespace-nowrap"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  Register &amp; Claim ₹1,000
                </a>
                <a
                  href={SITE_BRAND.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="btn-login-anim inline-flex items-center justify-center gap-2 rounded-full border border-white/50 bg-white/15 px-6 py-3 text-sm font-bold text-white hover:bg-white/25 cursor-pointer whitespace-nowrap"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  Login
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 hidden lg:flex justify-end">
              <div className="animate-l7-phone w-full max-w-[320px] overflow-hidden rounded-2xl border border-amber-300/40 bg-black/55 p-2 shadow-2xl">
                <picture>
                  <source srcSet={SITE_BRAND.depositBannerWebp} type="image/webp" />
                  <img
                    src={SITE_BRAND.depositBanner}
                    alt="Lottery 7 ₹1,000 gift box coins reward preview"
                    width={640}
                    height={357}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="block w-full h-auto rounded-xl object-cover"
                  />
                </picture>
                <div className="mt-2 flex items-center justify-between px-2 py-1 text-xs font-bold text-amber-200 tabular-nums">
                  <span>Instant Welcome Offer</span>
                  <span className="text-amber-300">Up to ₹1,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gift Code Copy Box */}
        <div className="animate-fade-up-delay-2 mx-auto mt-6 max-w-xl">
          <CopyCodeBox
            label="Lottery 7 Gift Code"
            code={SITE_BRAND.giftCode}
            variant="gift"
            helperText="Copy and redeem inside Activity → Gifts after login."
          />
        </div>

        {/* Official 2nd & 3rd Deposit Bonus Chart (up to ₹1,000) */}
        <div className="animate-fade-up-delay-3 hero-card-sheen relative mx-auto mt-8 max-w-5xl rounded-3xl border border-red-900/20 bg-gradient-to-br from-[#6E0D0D] via-[#A61717] to-[#D9382E] shadow-2xl">
          <div className="relative z-10 p-5 sm:p-8 lg:p-10">
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-300 uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lottery 7 Official Recharge Bonus Chart</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-4xl">
                Deposit &amp; Earn Up to{' '}
                <span className="animate-gold-shine text-amber-300 tabular-nums">₹1,000</span> Extra
                Bonus
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-xs text-red-50/90 sm:text-sm">
                Bonus available on 2nd &amp; 3rd deposit · Extra +2% on UPI-QR / ARPay · Extra
                +3% on USDT deposits
              </p>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {/* Second Charge Table */}
              <div className="overflow-hidden rounded-2xl border border-white/25 bg-white shadow-lg">
                <div className="bg-gradient-to-r from-brand-dark to-brand px-4 py-3 text-center text-white">
                  <h3 className="font-display text-base font-extrabold">
                    Second Charge Rewards
                  </h3>
                </div>
                <table className="w-full text-center text-sm tabular-nums">
                  <thead className="bg-red-50 text-xs font-bold text-gray-800">
                    <tr>
                      <th className="px-4 py-2.5">Charge Amount</th>
                      <th className="px-4 py-2.5">Member Rewards</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-red-100">
                    {SECOND_CHARGE_TIERS.map((row, idx) => (
                      <tr
                        key={row.charge}
                        className={idx % 2 === 1 ? 'bg-red-50/60' : 'bg-white'}
                      >
                        <td className="px-4 py-2 font-semibold text-gray-900">{row.charge}</td>
                        <td className="px-4 py-2 font-extrabold text-brand-dark">
                          {row.reward}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Third Charge Table */}
              <div className="overflow-hidden rounded-2xl border border-white/25 bg-white shadow-lg flex flex-col">
                <div className="bg-gradient-to-r from-gray-900 to-red-950 px-4 py-3 text-center text-white">
                  <h3 className="font-display text-base font-extrabold">
                    Third Charge Rewards
                  </h3>
                </div>
                <table className="w-full text-center text-sm tabular-nums">
                  <thead className="bg-amber-50 text-xs font-bold text-gray-800">
                    <tr>
                      <th className="px-4 py-2.5">Charge Amount</th>
                      <th className="px-4 py-2.5">Member Rewards</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-amber-100">
                    {THIRD_CHARGE_TIERS.map((row, idx) => (
                      <tr
                        key={row.charge}
                        className={idx % 2 === 1 ? 'bg-amber-50/60' : 'bg-white'}
                      >
                        <td className="px-4 py-2 font-semibold text-gray-900">{row.charge}</td>
                        <td className="px-4 py-2 font-extrabold text-amber-700">
                          {row.reward}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-auto border-t border-gray-100 bg-gray-50 px-4 py-3 text-center text-[11px] leading-relaxed text-gray-600">
                  Bonus for the day is settled and distributed after 0:00 midnight on Lottery 7.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
