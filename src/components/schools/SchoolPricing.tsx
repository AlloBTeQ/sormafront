'use client';
// The School plan's learner bands, from the app's plan catalogue (lib/plans.ts,
// copied by `pnpm sync`) — never typed here. The learner count goes to the
// app's checkout as ?learners=N, which picks the band; 600 or more is quoted.
import React, { useState } from 'react';
import { PLANS, formatPrice, schoolTierPrice } from '@/lib/plans';
import { checkoutHref } from '@/lib/site';

const NAVY = '#143152';
const TEXT = '#FBF7EA';
const BODY = '#ADC4DC';
const MUTED = '#8FA9C8';
const RULE = '#2B4A70';
const EDGE = '#4B71A0';
const GOLD = '#C9A227';

export function SchoolPricing() {
  const [period, setPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [learners, setLearners] = useState('');
  const cycle = period === 'yearly' ? 'annual' : 'monthly';
  const tiers = PLANS.school.learnerTiers ?? [];
  const n = Math.floor(Number(learners));
  const ok = n >= 1;
  const quoted = ok && n >= 600;
  const per = period === 'yearly' ? 'a year' : 'a month';
  const href = quoted
    ? 'mailto:support@sormalitics.com?subject=SORMALITICS%20School%20plan%20(600%2B%20learners)'
    : `${checkoutHref('school', period, 'ZAR')}${ok ? `&learners=${n}` : ''}`;
  const bands = tiers.map((t, i) => ({ from: i === 0 ? 1 : tiers[i - 1].upTo + 1, to: t.upTo, price: schoolTierPrice(t.upTo, cycle) ?? 0 }));
  const active = ok && !quoted ? bands.find(b => n >= b.from && n <= b.to) : null;

  return (
    <div className="rounded-2xl p-6 sm:p-8" style={{ border: `1px solid ${RULE}`, background: 'rgba(255,255,255,0.03)' }}>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <p className="text-sm" style={{ color: BODY }}>Priced by the learners on your register. Billed in rand.</p>
        <div role="radiogroup" aria-label="Billing period" className="inline-flex rounded-lg p-1 text-sm" style={{ border: `1px solid ${RULE}` }}>
          {(['monthly', 'yearly'] as const).map(p => (
            <button key={p} type="button" role="radio" aria-checked={period === p} onClick={() => setPeriod(p)}
              className="rounded-md px-3 py-1.5 font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C55E]"
              style={period === p ? { background: TEXT, color: NAVY } : { color: BODY }}>
              {p === 'monthly' ? 'Monthly' : `Yearly · ${PLANS.school.annualMonths} months' price`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-px sm:grid-cols-3 mb-8" style={{ background: RULE, border: `1px solid ${RULE}` }}>
        {bands.map(b => (
          <div key={b.to} className="p-5" style={{ background: active === b ? '#1F3D57' : NAVY }}>
            <p className="text-sm mb-2" style={{ color: active === b ? GOLD : BODY }}>{b.from}–{b.to} learners</p>
            <p className="text-[30px] font-extrabold leading-none tracking-[-0.02em]">{formatPrice(b.price, 'ZAR')}</p>
            <p className="text-sm mt-1" style={{ color: MUTED }}>{per}</p>
          </div>
        ))}
        <div className="p-5" style={{ background: quoted ? '#1F3D57' : NAVY }}>
          <p className="text-sm mb-2" style={{ color: quoted ? GOLD : BODY }}>600 learners or more</p>
          <p className="text-[30px] font-extrabold leading-none tracking-[-0.02em]">Quoted</p>
          <p className="text-sm mt-1" style={{ color: MUTED }}>we price it with you</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end gap-3">
        <label className="flex-1 max-w-xs">
          <span className="block text-sm mb-1.5" style={{ color: BODY }}>Learners on your register</span>
          <input type="number" min={1} inputMode="numeric" value={learners} onChange={e => setLearners(e.target.value)} placeholder="e.g. 240"
            className="w-full px-3 py-3 text-base rounded-lg bg-transparent outline-none focus:ring-2 focus:ring-[#E5C55E]"
            style={{ border: `1px solid ${EDGE}`, color: TEXT }} />
        </label>
        <a href={href} className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C55E]"
          style={{ background: GOLD, color: NAVY }}>
          {quoted ? 'Ask for a quote' : 'Start with the School plan'}
        </a>
      </div>
      <p className="text-sm mt-4" style={{ color: MUTED }}>
        Includes payroll for up to {PLANS.school.limits.employees} staff; each extra employee is {formatPrice(PLANS.school.employeeOverage?.ZAR ?? 0, 'ZAR')} a month.
      </p>
    </div>
  );
}
