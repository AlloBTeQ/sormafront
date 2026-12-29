'use client';

import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { TIERS, CURRENCIES } from '@/config/plans';
import { OFFERED_CURRENCIES, billingCurrencyFor, formatPrice, planFeatures, schoolTierPrice } from '@/lib/plans';
import type { SupportedCurrency } from '@/config/plans';
import { app, checkoutHref } from '@/lib/site';
import { activeTrialPromotion, promotionEndLabel, type TrialPromotion } from '@/lib/billing/promotions';
import { likelyCountry } from '@/lib/geo/likelyCountry';
import { ADDON_CARDS, addonMoney, isAddonCurrency, LEASE_10, LEASE_25, type AddonCurrency } from '@/config/addonCards';

const NAVY = '#143152';
const TEXT = '#FBF7EA';
const BODY = '#ADC4DC';
const MUTED = '#8FA9C8';
const RULE = '#2B4A70';
const EDGE = '#4B71A0';
const GOLD = '#C9A227';
const GOLD_WASH = 'rgba(201,162,39,0.10)';
const MONO: React.CSSProperties = { fontFamily: 'var(--font-dm-mono), ui-monospace, monospace' };
const WRAP = 'max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-12';
type BillingPeriod = 'monthly' | 'yearly';

// The market each currency is for — shown on hover over the selector, because
// checkout bills in the currency of the country the company registers in.
const CURRENCY_MARKET: Record<SupportedCurrency, string> = {
  ZAR: 'South Africa, Botswana, Namibia, Eswatini, Lesotho, Rwanda, Angola, Mozambique',
  USD: 'Zimbabwe',
  KES: 'Kenya',
  ZMW: 'Zambia',
  GBP: 'United Kingdom',
  EUR: 'Europe',
};

const CURRENCY_NOTE: Record<SupportedCurrency, string> = {
  ZAR: 'Prices are in South African rand (ZAR).',
  USD: 'Prices are in US dollars (USD), for companies registered in Zimbabwe.',
  KES: 'Prices are in Kenyan shillings (KES), for companies registered in Kenya.',
  ZMW: 'Prices are in Zambian kwacha (ZMW), for companies registered in Zambia.',
  GBP: 'Prices are in pounds sterling (GBP).',
  EUR: 'Prices are in euros (EUR).',
};

// Prices come from config/plans.ts — never type them here.
export function PricingSection({ asPage = false }: { asPage?: boolean }) {
  const [currency, setCurrency] = useState<SupportedCurrency>('ZAR');
  const [period, setPeriod] = useState<BillingPeriod>('monthly');
  // Read after mount (static export): see components/PromoBanner.tsx.
  const [promo, setPromo] = useState<TrialPromotion | null>(null);
  useEffect(() => { setPromo(activeTrialPromotion()); }, []);
  // Open in the visitor's likely billing currency (browser time zone, see
  // lib/geo/likelyCountry.ts) — the currency checkout will actually bill a
  // company registered there. Only an initial choice: the selector stays,
  // and an unoffered currency falls back to rand inside billingCurrencyFor.
  useEffect(() => {
    const guess = likelyCountry();
    if (!guess) return;
    const c = billingCurrencyFor(guess.primary.iso);
    if (OFFERED_CURRENCIES.includes(c)) setCurrency(c);
  }, []);

  return (
      <section id="pricing" className={asPage ? 'pt-16 pb-24 lg:pt-24' : 'py-16 lg:py-24'}>
        <div className={WRAP}>
          <div className="flex flex-wrap justify-between items-end gap-6 mb-10">
            {React.createElement(asPage ? 'h1' : 'h2', { className: 'font-extrabold', style: { fontSize: 'clamp(30px, 3.8vw, 50px)', letterSpacing: '-0.025em' } }, 'Priced by what you run.')}
            <div className="flex flex-wrap gap-2 text-xs" style={MONO}>
              {OFFERED_CURRENCIES.length > 1 && <div className="flex" style={{ border: `1px solid ${RULE}` }}>
                {OFFERED_CURRENCIES.map(c => (
                  <button key={c} type="button" onClick={() => setCurrency(c)} aria-pressed={currency === c}
                    title={CURRENCY_MARKET[c]}
                    className="px-3 py-2.5 transition-colors"
                    style={currency === c ? { background: TEXT, color: NAVY } : { color: BODY }}>
                    {CURRENCIES[c].symbol} {c}
                  </button>
                ))}
              </div>}
              <div className="flex" style={{ border: `1px solid ${RULE}` }}>
                {(['monthly', 'yearly'] as BillingPeriod[]).map(p => (
                  <button key={p} type="button" onClick={() => setPeriod(p)} aria-pressed={period === p}
                    className="px-3 py-2.5 transition-colors"
                    style={period === p ? { background: TEXT, color: NAVY } : { color: BODY }}>
                    {p === 'monthly' ? 'Monthly' : 'Yearly −17%'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {TIERS.filter(t => !['time', 'cooperative', 'school'].includes(t.id)).map((tier) => {
              const isFree = tier.id === 'free';
              const featured = tier.id === 'professional';
              const price = period === 'yearly' ? tier.price.annual[currency] : tier.price.monthly[currency];
              const unit = tier.perSeat ? `/${tier.perSeat.unit}` : '';
              const per = period === 'yearly' ? '/yr' : '/mo';
              return (
                <div key={tier.id}
                  className={`relative rounded-2xl p-7 flex flex-col gap-3 overflow-hidden transition-transform duration-200 hover:-translate-y-1 ${featured ? 'lg:-translate-y-2 hover:lg:-translate-y-3 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)]' : ''}`}
                  style={{
                    border: `1px solid ${featured ? GOLD : RULE}`,
                    background: featured ? `linear-gradient(180deg, ${GOLD_WASH}, rgba(255,255,255,0.02))` : 'rgba(255,255,255,0.03)',
                  }}>
                  {featured && (
                    <span aria-hidden="true" className="absolute left-0 right-0 top-0 h-1" style={{ background: GOLD }} />
                  )}
                  <div className="flex items-center justify-between gap-3 min-h-[20px]">
                    <span className="text-xs tracking-[0.08em]" style={{ ...MONO, color: featured ? GOLD : MUTED }}>{tier.name.toUpperCase()}</span>
                    {featured && <span className="text-[11px] px-2 py-0.5 rounded-full" style={{ ...MONO, color: NAVY, background: GOLD }}>Most chosen</span>}
                  </div>
                  <span className="text-[38px] font-extrabold leading-none tracking-[-0.02em]">
                    {isFree ? 'Free' : <>{formatPrice(price, currency)}<span className="text-sm font-normal tracking-normal" style={{ color: MUTED }}>{unit}{per}</span></>}
                  </span>
                  {/* Starter is a once-off trial, not a free monthly tier (owner's rule,
                      2026-10-26). Said on the card, beside the price, so nobody reads
                      "Free" next to "3 invoices" and assumes three a month. */}
                  {isFree && (
                    <span className="text-[11px] tracking-[0.06em]" style={{ ...MONO, color: GOLD }}>
                      ONCE-OFF TRIAL · PER COMPANY · NO CARD
                    </span>
                  )}
                  {/* The current special, beside the price it is free from — with
                      the price after it, the renewal and how not to pay, as the
                      app's pricing page says it (CPA s41). Decided in the browser
                      so it vanishes with the offer, no rebuild needed. */}
                  {!isFree && promo && period === 'monthly' && (
                    <span className="text-[12px] leading-snug" style={{ color: GOLD }}>
                      <strong>First month free</strong> for new subscribers who sign up by {promotionEndLabel(promo)},
                      then {formatPrice(price, currency)}{unit}/mo, renewing monthly until you cancel.
                      Card required; cancel before the month ends and you pay nothing.
                    </span>
                  )}
                  <span className="text-sm" style={{ color: BODY }}>{tier.tagline}</span>
                  <ul className="flex flex-col gap-2 my-3 text-[13px]" style={{ color: BODY }}>
                    {planFeatures(tier.id, currency).slice(0, 4).map(f => (
                      <li key={f} className="flex gap-2.5 items-start">
                        <Check className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: GOLD }} />{f}
                      </li>
                    ))}
                  </ul>
                  {featured ? (
                    <a href={checkoutHref(tier.id, period, currency)}
                      className="mt-auto text-center text-sm font-semibold py-3.5 rounded-lg transition-transform hover:-translate-y-px"
                      style={{ background: GOLD, color: NAVY }}>
                      Get started
                    </a>
                  ) : (
                    <a href={checkoutHref(tier.id, period, currency)}
                      className="mt-auto inline-flex items-center justify-center gap-2 py-3 text-sm font-semibold rounded-lg transition-colors hover:bg-white/5 hover:text-[#E5C55E]"
                      style={{ color: TEXT, border: `1px solid ${EDGE}` }}>
                      {isFree ? 'Start free' : 'Get started'} <span aria-hidden="true">→</span>
                    </a>
                  )}
                </div>
              );
            })}
          </div>
          <TimeBand period={period} currency={currency} promo={promo} />
          <CooperativeBand period={period} promo={promo} />
          <SchoolBand period={period} />
          <AddonsBand currency={currency} />
          <p className="mt-6 text-xs" style={{ ...MONO, color: MUTED }}>
            {CURRENCY_NOTE[currency]} {OFFERED_CURRENCIES.length > 1 ? 'Your company is billed in the currency of the country it is registered in; the selector is for comparison. ' : ''}Cards in other currencies are converted by your card provider, who may charge a fee. SORMALITICS produces reports and schedules to support your tax filings — you review them, and you remain responsible for what you submit.
          </p>
        </div>
      </section>

  );
}

// ── Time ──────────────────────────────────────────────────────────────────────
// Its own band: the choice against Business is whether pay comes off a
// timesheet. Charged by headcount; the count travels to the app's checkout as
// ?employees=N, and without one the app asks before taking payment.
function TimeBand({ period, currency, promo }: { period: BillingPeriod; currency: SupportedCurrency; promo: TrialPromotion | null }) {
  const tier = TIERS.find(t => t.id === 'time');
  const [people, setPeople] = useState('');
  if (!tier) return null;
  const price = period === 'yearly' ? tier.price.annual[currency] : tier.price.monthly[currency];
  const per = period === 'yearly' ? '/yr' : '/mo';
  const n = Math.floor(Number(people));
  const features = planFeatures('time', currency).filter(f => f !== 'Everything in Business');
  const href = `${checkoutHref('time', period, currency)}${n >= 1 ? `&employees=${n}` : ''}`;
  return (
    <div className="mt-5 rounded-2xl p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-[1.1fr_1.6fr_auto] gap-6 lg:gap-10 items-center"
      style={{ border: `1px solid ${RULE}`, background: 'rgba(255,255,255,0.03)' }}>
      <div className="flex flex-col gap-2">
        <span className="text-xs tracking-[0.08em]" style={{ ...MONO, color: GOLD }}>TIME · TIMESHEET PAYROLL</span>
        <span className="text-[38px] font-extrabold leading-none tracking-[-0.02em]">
          From {formatPrice(price, currency)}<span className="text-sm font-normal tracking-normal" style={{ color: MUTED }}>{per}</span>
        </span>
        <span className="text-sm" style={{ color: BODY }}>
          For companies that clock in: guarding, construction, manufacturing. Everything in Business, plus:
        </span>
        {promo && period === 'monthly' && (
          <span className="text-[12px] leading-snug" style={{ color: GOLD }}>
            <strong>First month free</strong> for new subscribers who sign up by {promotionEndLabel(promo)},
            then your monthly price, renewing until you cancel.
            Card required; cancel before the month ends and you pay nothing.
          </span>
        )}
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[13px]" style={{ color: BODY }}>
        {features.map(f => (
          <li key={f} className="flex gap-2.5 items-start">
            <Check className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: GOLD }} />{f}
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2 lg:w-[200px]">
        <label className="text-[11px]" style={{ ...MONO, color: MUTED }} htmlFor="time-people">People on your timesheets</label>
        <input id="time-people" type="number" min={1} step={1} inputMode="numeric" value={people}
          onChange={e => setPeople(e.target.value)} placeholder="e.g. 25"
          className="px-3 py-2.5 text-sm rounded-lg bg-transparent outline-none"
          style={{ border: `1px solid ${EDGE}`, color: TEXT }} />
        <a href={href}
          className="inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold rounded-lg transition-colors hover:bg-white/5 hover:text-[#E5C55E]"
          style={{ color: TEXT, border: `1px solid ${EDGE}` }}>
          Get started <span aria-hidden="true">→</span>
        </a>
        <span className="text-[11px] text-center" style={{ ...MONO, color: MUTED }}>Price confirmed at checkout</span>
      </div>
    </div>
  );
}

// ── Co-operative ──────────────────────────────────────────────────────────────
// Its own band rather than a fifth column: a SACCO or co-operative bank is not
// choosing between Professional and Business, it is choosing whether its
// Prudential Authority returns come out of its books. Sold to South African
// co-operatives only and billed in rand whatever the currency selector says —
// the app's checkout refuses any other country (PLANS.cooperative.soldIn).
function CooperativeBand({ period, promo }: { period: BillingPeriod; promo: TrialPromotion | null }) {
  const tier = TIERS.find(t => t.id === 'cooperative');
  if (!tier) return null;
  const price = period === 'yearly' ? tier.price.annual.ZAR : tier.price.monthly.ZAR;
  const per = period === 'yearly' ? '/yr' : '/mo';
  const features = planFeatures('cooperative', 'ZAR').filter(f => f !== 'Everything in Business');
  return (
    <div className="mt-5 rounded-2xl p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-[1.1fr_1.6fr_auto] gap-6 lg:gap-10 items-center"
      style={{ border: `1px solid ${RULE}`, background: 'rgba(255,255,255,0.03)' }}>
      <div className="flex flex-col gap-2">
        <span className="text-xs tracking-[0.08em]" style={{ ...MONO, color: GOLD }}>CO-OPERATIVE · SOUTH AFRICA</span>
        <span className="text-[38px] font-extrabold leading-none tracking-[-0.02em]">
          {formatPrice(price, 'ZAR')}<span className="text-sm font-normal tracking-normal" style={{ color: MUTED }}>{per}</span>
        </span>
        <span className="text-sm" style={{ color: BODY }}>
          For SACCOs and co-operative banks registered with the Prudential Authority. Everything in Business, plus:
        </span>
        {promo && period === 'monthly' && (
          <span className="text-[12px] leading-snug" style={{ color: GOLD }}>
            <strong>First month free</strong> for new subscribers who sign up by {promotionEndLabel(promo)},
            then {formatPrice(price, 'ZAR')}/mo, renewing monthly until you cancel.
            Card required; cancel before the month ends and you pay nothing.
          </span>
        )}
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[13px]" style={{ color: BODY }}>
        {features.map(f => (
          <li key={f} className="flex gap-2.5 items-start">
            <Check className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: GOLD }} />{f}
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2 lg:w-[200px]">
        <a href={checkoutHref('cooperative', period, 'ZAR')}
          className="inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold rounded-lg transition-colors hover:bg-white/5 hover:text-[#E5C55E]"
          style={{ color: TEXT, border: `1px solid ${EDGE}` }}>
          Get started <span aria-hidden="true">→</span>
        </a>
        <span className="text-[11px] text-center" style={{ ...MONO, color: MUTED }}>Billed in rand · 750 members included</span>
      </div>
    </div>
  );
}

// ── School (South Africa, rand) ──────────────────────────────────────────────
// Priced by learners on the register. The count travels to the app's checkout
// as ?learners=N, which picks the band (≤300, 301–599); 600 or more goes to
// support for a quote, as the app does.
function SchoolBand({ period }: { period: BillingPeriod }) {
  const tier = TIERS.find(t => t.id === 'school');
  const [learners, setLearners] = useState('');
  if (!tier) return null;
  const cycle = period === 'yearly' ? 'annual' : 'monthly';
  const per = period === 'yearly' ? '/yr' : '/mo';
  const n = Math.floor(Number(learners));
  const ok = n >= 1;
  const quoted = ok && n >= 600;
  const band = ok && !quoted ? (n <= 300 ? 300 : 599) : null;
  const shown = schoolTierPrice(band ?? 300, cycle) ?? 0;
  const features = planFeatures('school', 'ZAR').filter(f => f !== 'Everything in Business');
  const href = quoted
    ? 'mailto:support@sormalitics.com?subject=SORMALITICS%20School%20plan%20custom%20pricing%20(600%2B%20learners)'
    : `${checkoutHref('school', period, 'ZAR')}${ok ? `&learners=${n}` : ''}`;
  return (
    <div className="mt-5 rounded-2xl p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-[1.1fr_1.6fr_auto] gap-6 lg:gap-10 items-center"
      style={{ border: `1px solid ${RULE}`, background: 'rgba(255,255,255,0.03)' }}>
      <div className="flex flex-col gap-2">
        <span className="text-xs tracking-[0.08em]" style={{ ...MONO, color: GOLD }}>SCHOOL · SOUTH AFRICA</span>
        <span className="text-[38px] font-extrabold leading-none tracking-[-0.02em]">
          {quoted ? 'Quoted' : <>{band ? '' : 'From '}{formatPrice(shown, 'ZAR')}<span className="text-sm font-normal tracking-normal" style={{ color: MUTED }}>{per}</span></>}
        </span>
        <span className="text-sm" style={{ color: BODY }}>
          For independent schools: fee billing, statements and subsidy accounting. Everything in Business, plus:
        </span>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[13px]" style={{ color: BODY }}>
        {features.map(f => (
          <li key={f} className="flex gap-2.5 items-start">
            <Check className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: GOLD }} />{f}
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2 lg:w-[200px]">
        <label className="text-[11px]" style={{ ...MONO, color: MUTED }} htmlFor="school-learners">Learners on your register</label>
        <input id="school-learners" type="number" min={1} inputMode="numeric" value={learners}
          onChange={e => setLearners(e.target.value)} placeholder="e.g. 240"
          className="px-3 py-2.5 text-sm rounded-lg bg-transparent outline-none"
          style={{ border: `1px solid ${EDGE}`, color: TEXT }} />
        <a href={href}
          className="inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold rounded-lg transition-colors hover:bg-white/5 hover:text-[#E5C55E]"
          style={{ color: TEXT, border: `1px solid ${EDGE}` }}>
          {quoted ? 'Talk to us' : 'Get started'} <span aria-hidden="true">→</span>
        </a>
        <span className="text-[11px] text-center" style={{ ...MONO, color: MUTED }}>Billed in rand</span>
      </div>
    </div>
  );
}

// ── Add-ons ───────────────────────────────────────────────────────────────────
// Bought on their own or with any plan. The plans that include reporting
// already include AFS workspaces; these are for everyone else — the preparer
// with one set to do, or many. In the selected currency; prices from the app's catalogue (config/addonCards.ts).
function AddonsBand({ currency }: { currency: string }) {
  const cur = isAddonCurrency(currency) ? currency : 'ZAR';
  return (
    <div className="mt-10">
      <div className="flex flex-col gap-1 mb-4">
        <span className="text-xs tracking-[0.08em]" style={{ ...MONO, color: GOLD }}>ADD-ONS</span>
        <span className="text-sm" style={{ color: BODY }}>
          Buy on their own or with any plan. Professional, Business and Practitioner already include AFS workspaces.
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {ADDON_CARDS.map(a => a.key === 'leases' ? <Ifrs16Card key={a.key} cur={cur} /> : (
          <div key={a.key} className="rounded-2xl p-6 flex flex-col gap-3" style={{ border: `1px solid ${RULE}`, background: 'rgba(255,255,255,0.03)' }}>
            <span className="text-[15px] font-bold">{a.name}</span>
            <span className="text-[28px] font-extrabold leading-none tracking-[-0.02em]">
              {a.from ? 'From ' : ''}{addonMoney(a.amount[cur], cur)}<span className="text-sm font-normal tracking-normal" style={{ color: MUTED }}> {a.per}</span>
            </span>
            <span className="text-[13px]" style={{ color: BODY }}>{a.blurb}</span>
            <ul className="flex flex-col gap-1.5 text-[13px] flex-1" style={{ color: BODY }}>
              {a.points(cur).map(p => (
                <li key={p} className="flex gap-2.5 items-start"><Check className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: GOLD }} />{p}</li>
              ))}
            </ul>
            {a.onSale ? (
              // The app's /pricing opens the pay-first dialog for this add-on:
              // no account needed (signed-in visitors go on to Billing).
              <a href={app(`/pricing?addon=${a.key}`)}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors hover:bg-white/5 hover:text-[#E5C55E]"
                style={{ color: TEXT, border: `1px solid ${EDGE}` }}>
                Add <span aria-hidden="true">→</span>
              </a>
            ) : (
              <a href="mailto:support@sormalitics.com?subject=IFRS%2016%20Leases"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors hover:bg-white/5"
                style={{ color: MUTED, border: `1px solid ${RULE}` }}>
                Coming soon — talk to us
              </a>
            )}
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px]" style={{ ...MONO, color: MUTED }}>Add-ons are charged in your company&apos;s billing currency, like the plans.</p>
    </div>
  );
}

// ── IFRS 16 Module: Lessee / Lessor / Both ──────────────────────────────────
// Each side is priced on its own by the leases held on that side (same tiers),
// and Both is the two added together (owner's decision, 2026-11-22). The card
// previews the three options; choosing a tier and buying (or "tell me when",
// until a side is on sale) happens on /pricing/ifrs16.
type LeaseSide = 'lessee' | 'lessor' | 'both';
const LEASE_SIDES: { key: LeaseSide; label: string }[] = [
  { key: 'lessee', label: 'Lessee' },
  { key: 'lessor', label: 'Lessor' },
  { key: 'both',   label: 'Both' },
];
function Ifrs16Card({ cur }: { cur: AddonCurrency }) {
  const [side, setSide] = useState<LeaseSide>('lessee');
  const tiers = `Up to 10 leases ${addonMoney(LEASE_10[cur], cur)} · 11 to 25 ${addonMoney(LEASE_25[cur], cur)}`;
  const lines: Record<LeaseSide, string[]> = {
    lessee: [`Leases you rent: ${tiers}`, 'Right-of-use assets, lease liabilities and the monthly journals', 'More than 25 leases: quoted'],
    lessor: [`Leases you let out: ${tiers}`, 'Finance and operating leases, straight-line income and lease debtors', 'More than 25 leases: quoted'],
    both:   ['Each side counted and priced on its own, then added', `e.g. 8 rented + 20 let out = ${addonMoney(LEASE_10[cur] + LEASE_25[cur], cur)} a month`, 'Subleases need both sides'],
  };
  return (
    <div className="rounded-2xl p-6 flex flex-col gap-3" style={{ border: `1px solid ${RULE}`, background: 'rgba(255,255,255,0.03)' }}>
      <span className="text-[15px] font-bold">IFRS 16 Module</span>
      <span className="text-[28px] font-extrabold leading-none tracking-[-0.02em]">
        {side === 'both' ? 'Per side' : <>From {addonMoney(LEASE_10[cur], cur)}<span className="text-sm font-normal tracking-normal" style={{ color: MUTED }}> per month</span></>}
      </span>
      <div className="flex text-xs" role="tablist" aria-label="IFRS 16 side" style={{ ...MONO, border: `1px solid ${RULE}` }}>
        {LEASE_SIDES.map(o => (
          <button key={o.key} type="button" role="tab" aria-selected={side === o.key} onClick={() => setSide(o.key)}
            className="flex-1 px-2 py-2 transition-colors"
            style={side === o.key ? { background: TEXT, color: NAVY } : { color: BODY }}>
            {o.label}
          </button>
        ))}
      </div>
      <ul className="flex flex-col gap-1.5 text-[13px] flex-1" style={{ color: BODY }}>
        {lines[side].map(p => (
          <li key={p} className="flex gap-2.5 items-start"><Check className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: GOLD }} />{p}</li>
        ))}
      </ul>
      {/* The module has its own page: pick the tier for each side and see the total. */}
      <a href={`/pricing/ifrs16?side=${side}&currency=${cur}`}
        className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors hover:bg-white/5 hover:text-[#E5C55E]"
        style={{ color: TEXT, border: `1px solid ${EDGE}` }}>
        See the options <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}
