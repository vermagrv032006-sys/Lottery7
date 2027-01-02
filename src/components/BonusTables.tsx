import { useState } from 'react';
import {
  BONUS_RULES,
  SCREENSHOTS,
  SECOND_CHARGE_TIERS,
  SITE_BRAND,
  THIRD_CHARGE_TIERS,
} from '../data/siteData';

export function BonusTables() {
  const [tab, setTab] = useState<'both' | 'second' | 'third'>('both');

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            2nd &amp; 3rd Recharge Bonus Chart
          </h3>
          <p className="mt-1 text-sm text-gray-600">
            Official Lottery 7 reward tiers settled after 0:00 midnight.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Recharge bonus chart filter"
          className="inline-flex self-start rounded-lg bg-gray-100 p-1"
        >
          {(
            [
              { id: 'both', label: 'All Tiers' },
              { id: 'second', label: '2nd Charge' },
              { id: 'third', label: '3rd Charge' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                tab === item.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`grid gap-6 ${tab === 'both' ? 'md:grid-cols-2' : 'md:grid-cols-1 max-w-2xl'}`}>
        {(tab === 'both' || tab === 'second') && (
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-brand-dark to-brand px-5 py-3.5 text-white">
              <h4 className="font-display text-base font-extrabold">Second Charge Rewards</h4>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-gray-200 bg-red-50/70 text-xs font-bold text-gray-700">
                  <tr>
                    <th className="px-5 py-3">Charge Amount</th>
                    <th className="px-5 py-3">Member Reward</th>
                    <th className="px-5 py-3 text-right">Extra %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 tabular-nums">
                  {SECOND_CHARGE_TIERS.map((row) => (
                    <tr key={row.charge} className="hover:bg-red-50/40 transition-colors">
                      <td className="px-5 py-3 font-semibold text-gray-900">{row.charge}</td>
                      <td className="px-5 py-3 font-extrabold text-brand-dark">{row.reward}</td>
                      <td className="px-5 py-3 text-right font-mono text-xs text-gray-500">
                        {row.percent}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {(tab === 'both' || tab === 'third') && (
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-gray-900 to-red-950 px-5 py-3.5 text-white">
              <h4 className="font-display text-base font-extrabold">Third Charge Rewards</h4>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-gray-200 bg-amber-50/70 text-xs font-bold text-gray-700">
                  <tr>
                    <th className="px-5 py-3">Charge Amount</th>
                    <th className="px-5 py-3">Member Reward</th>
                    <th className="px-5 py-3 text-right">Extra %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 tabular-nums">
                  {THIRD_CHARGE_TIERS.map((row) => (
                    <tr key={row.charge} className="hover:bg-amber-50/40 transition-colors">
                      <td className="px-5 py-3 font-semibold text-gray-900">{row.charge}</td>
                      <td className="px-5 py-3 font-extrabold text-amber-700">{row.reward}</td>
                      <td className="px-5 py-3 text-right font-mono text-xs text-gray-500">
                        {row.percent}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
          <h4 className="font-display text-lg font-extrabold text-gray-900">
            Official Bonus Rules
          </h4>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700 list-decimal pl-5">
            {BONUS_RULES.map((rule, idx) => (
              <li key={idx}>{rule}</li>
            ))}
          </ol>
          <div className="mt-6">
            <a
              href={SITE_BRAND.registerUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="btn-register-anim inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-dark via-brand to-brand-dark px-6 py-2.5 text-xs font-extrabold text-white cursor-pointer"
            >
              Register Now
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="animate-l7-phone w-full max-w-[270px] overflow-hidden rounded-[24px] border-2 border-gray-800 bg-gray-950 p-1.5 shadow-xl">
            <img
              src={SCREENSHOTS.bonusChart}
              alt="Official Lottery 7 2nd and 3rd recharge bonus chart"
              width={589}
              height={1280}
              decoding="async"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="block w-full h-auto rounded-[18px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
