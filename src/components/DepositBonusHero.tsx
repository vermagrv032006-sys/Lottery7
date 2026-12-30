import { ArrowUpRight, LogIn, Sparkles } from 'lucide-react';
import {
  SECOND_CHARGE_TIERS,
  SITE_BRAND,
  THIRD_CHARGE_TIERS,
} from '../data/siteData';
import { CopyCodeBox } from './CopyCodeBox';

export function DepositBonusHero() {
  return (
    <section className="relative overflow-hidden border-b border-gray-200 bg-gradient-to-b from-red-50/60 via-white to-white">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16">
        {/* Top Centered Animated Logo + Lottery 7 */}
        <div className="animate-fade-up mx-auto max-w-2xl text-center">
          <div className="l7-logo-hero mx-auto mb-5 h-24 w-24 rounded-3xl border-2 border-red-200/90 bg-brand shadow-xl sm:h-28 sm:w-28 cursor-pointer">
            <img
              src={SITE_BRAND.logo}
              alt="Lottery 7 logo"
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
          <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
            Lottery 7 Game — WinGo and K3 platform featuring register, login, Android APK,
            recharge bonus up to ₹777, UPI deposit, and fast withdrawal.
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
            Register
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

        {/* Gift Code Copy Box */}
        <div className="animate-fade-up-delay-2 mx-auto mt-6 max-w-xl">
          <CopyCodeBox
            label="Lottery 7 Gift Code"
            code={SITE_BRAND.giftCode}
            variant="gift"
            helperText="Copy and redeem inside Activity → Gifts after login."
          />
        </div>

        {/* High-Impact Deposit Bonus Banner + FULL 2nd & 3rd Recharge Bonus Chart */}
        <div className="animate-fade-up-delay-3 hero-card-sheen relative mx-auto mt-8 max-w-5xl rounded-3xl border border-red-900/20 bg-gradient-to-br from-[#6E0D0D] via-[#A61717] to-[#D9382E] shadow-2xl">
          <img
            src={SITE_BRAND.depositBanner}
            alt="Lottery 7 Recharge Deposit Bonus Banner"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/75" />

          <div className="relative z-10 p-5 sm:p-8 lg:p-10">
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-300 uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lottery 7 Official Recharge Bonus Chart</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-4xl">
                Deposit &amp; Earn Up to{' '}
                <span className="animate-gold-shine text-amber-300 tabular-nums">₹777</span> Extra Bonus
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-xs text-red-50/90 sm:text-sm">
                Bonus available on 2nd &amp; 3rd deposit · Extra +2% on UPI-QR / ARPay · Extra
                +3% on USDT deposits
              </p>
            </div>

            {/* FULL Second & Third Charge Reward Tables Pasted Right Inside Top Hero Banner */}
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

            {/* Bottom CTA inside Hero Banner */}
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={SITE_BRAND.registerUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="btn-register-anim inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-amber-400 px-8 py-3 text-sm font-extrabold text-gray-950 hover:bg-amber-300 cursor-pointer whitespace-nowrap"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                Register Now
              </a>
              <a
                href={SITE_BRAND.registerUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="btn-login-anim inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/50 bg-white/15 px-8 py-3 text-sm font-bold text-white hover:bg-white/25 cursor-pointer whitespace-nowrap backdrop-blur-xs"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Login
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
