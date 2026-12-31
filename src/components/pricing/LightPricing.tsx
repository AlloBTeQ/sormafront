// The app's public pricing page (sormalitics: src/app/pricing/page.tsx), so the
// two look and read the same. The differences: nothing is bought here — every
// button goes to the app, which runs checkout — and the offer is decided after
// mount because this site is a static export. A change to the app's page has to
// be carried across by hand; prices, plans, add-ons and the stylesheet
// (pricing.module.css) come over with `pnpm sync`.
'use client';

import { LIVE_COUNT } from '@/lib/payroll/jurisdictionStatus';
import React, { useEffect, useRef, useState } from 'react';
import { Check, ArrowRight, Shield, Globe, Users, Calculator, FileText, Scale, Receipt, Sparkles, Briefcase, Clock, Landmark, GraduationCap, Layers } from 'lucide-react';
import styles from './pricing.module.css';
import { TIERS, CURRENCIES, type PricingTier, type SupportedCurrency } from '@/config/plans';
import { OFFERED_CURRENCIES, billingCurrencyFor, planFeatures, formatPrice, isSelfServe, schoolTierPrice } from '@/lib/plans';
import { isHeadcountPlan, headcountTotal, includedPeople, HEADCOUNT_MAX } from '@/lib/billing/headcount';
import AddonsSection from './AddonsSection';
import { activeTrialPromotion, promotionEndLabel, type TrialPromotion } from '@/lib/billing/promotions';
import { app, checkoutHref } from '@/lib/site';
import { likelyCountry } from '@/lib/geo/likelyCountry';
import { JURISDICTIONS } from '@/lib/payroll/jurisdictionStatus';

/* Each plan's look: a colour class in pricing.module.css and an icon. */
const LOOK: Record<string, { tone: string; Icon: typeof Users }> = {
  free:         { tone: styles.free,         Icon: Sparkles },
  professional: { tone: styles.professional, Icon: Briefcase },
  business:     { tone: styles.business,     Icon: Users },
  time:         { tone: styles.time,         Icon: Clock },
  cooperative:  { tone: styles.cooperative,  Icon: Landmark },
  school:       { tone: styles.school,       Icon: GraduationCap },
  practitioner: { tone: styles.practitioner, Icon: Layers },
};

/* ────────────────────────────────────────────
   Components
   ──────────────────────────────────────────── */

const CurrencySelector: React.FC<{
  selected: SupportedCurrency;
  onChange: (c: SupportedCurrency) => void;
}> = ({ selected, onChange }) => (
  <div className="flex flex-col items-center gap-2 mb-6">
    <div className={`${styles.glass} inline-flex gap-1 rounded-full p-1`}>
      {OFFERED_CURRENCIES.map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          className={`${styles.pill} px-4 py-2 rounded-full text-sm font-semibold ${selected === c ? styles.active : 'text-[#4a5d7a]'}`}
        >
          {CURRENCIES[c].symbol} {c}
        </button>
      ))}
    </div>
    {OFFERED_CURRENCIES.length > 1 && (
      <p className="text-xs text-[#5b6b85] text-center max-w-md">
        Shown for comparison. You are billed in the currency of the country your company is registered in.
      </p>
    )}
  </div>
);

const BillingToggle: React.FC<{
  isAnnual: boolean;
  onToggle: () => void;
}> = ({ isAnnual, onToggle }) => (
  <div className="flex justify-center mb-16">
    <div className={`${styles.glass} inline-flex rounded-full p-1`}>
      <button
        onClick={() => isAnnual && onToggle()}
        className={`${styles.pill} px-6 py-2.5 rounded-full text-sm font-semibold ${!isAnnual ? styles.active : 'text-[#4a5d7a]'}`}
      >
        Monthly
      </button>
      <button
        onClick={() => !isAnnual && onToggle()}
        className={`${styles.pill} px-6 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 ${isAnnual ? styles.active : 'text-[#4a5d7a]'}`}
      >
        Annual
        <span className="bg-[#f4cf5d] text-[#1d1604] text-[12px] md:text-[10px] font-bold px-2 py-0.5 rounded-full">
          SAVE 17%
        </span>
      </button>
    </div>
  </div>
);

const PricingCard: React.FC<{
  tier: PricingTier;
  currency: SupportedCurrency;
  isAnnual: boolean;
  promo: TrialPromotion | null;
  onSubscribe: (tier: PricingTier, count?: number) => void;
}> = ({ tier, currency, isAnnual, promo, onSubscribe }) => {
  // School: priced by learners on the register; the buyer picks the tier.
  const isSchool = tier.id === 'school';
  const [learnerInput, setLearnerInput] = React.useState('');
  const learnerCount = Math.floor(Number(learnerInput));
  const countOk = learnerCount >= 1;
  const custom = countOk && learnerCount >= 600;
  const learners: 300 | 599 = countOk && learnerCount > 300 ? 599 : 300;
  // Business and Time: a flat fee for the included people, then a fee a head.
  const headcountPlan = isHeadcountPlan(tier.id) ? tier.id : null;
  const [peopleInput, setPeopleInput] = React.useState('');
  const people = Math.min(HEADCOUNT_MAX, Math.floor(Number(peopleInput)) || 0);
  const price = isSchool
    ? (schoolTierPrice(learners, isAnnual ? 'annual' : 'monthly') ?? 0)
    : headcountPlan
    ? headcountTotal(headcountPlan, currency, isAnnual ? 'annual' : 'monthly', people)
    : isAnnual ? tier.price.annual[currency] : tier.price.monthly[currency];
  const { tone, Icon } = LOOK[tier.id] ?? LOOK.business;
  const isFree = price === 0;

  return (
    <div
      className={`${styles.card} ${styles.glass} ${tone} ${tier.highlighted ? styles.popular : ''} flex flex-col`}
    >
      <div className="relative flex flex-col h-full p-6">
        {/* Icon + badge */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className={styles.icon}><Icon className="w-5 h-5" aria-hidden="true" /></span>
          <span className={`${styles.badge} inline-flex items-center rounded-full px-3 py-1 text-[12px] md:text-[11px] font-bold tracking-wider`}>
            {tier.badge}
          </span>
        </div>

        {/* Name + tagline */}
        <h3 className="text-xl font-bold text-[#0f2540] font-[family-name:var(--font-syne)]">
          {tier.name}
        </h3>
        <p className="text-sm text-[#5b6b85] mt-1 mb-6">{tier.tagline}</p>

        {/* Price */}
        <div className="mb-6">
          {isFree ? (
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold text-[#0f2540] font-[family-name:var(--font-dm-mono)]">
                Free
              </span>
            </div>
          ) : (
            <>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-[#0f2540] font-[family-name:var(--font-dm-mono)]">
                  {formatPrice(price, currency)}
                </span>
                <span className="text-sm text-[#5b6b85]">
                  {isAnnual ? tier.priceLabel.replace('/month', '/year').replace('/client/month', '/client/year') : tier.priceLabel}
                </span>
              </div>
              {isAnnual && (
                <p className="text-xs text-[#2b5480] mt-1 font-[family-name:var(--font-dm-mono)]">
                  {formatPrice(isSchool ? (schoolTierPrice(learners, 'monthly') ?? 0) : headcountPlan ? headcountTotal(headcountPlan, currency, 'monthly', people) : tier.price.monthly[currency], currency)}/mo equivalent
                </p>
              )}
              {isSchool && (
                <div className="mt-3">
                  <label className="block text-xs font-medium text-[#33455f] mb-1" htmlFor="school-learners">How many learners does your school have?</label>
                  <input id="school-learners" type="number" min={1} step={1} inputMode="numeric" placeholder="e.g. 240"
                    value={learnerInput} onChange={(e) => setLearnerInput(e.target.value)}
                    className={`${styles.field} w-32 rounded-xl px-3 py-1.5 text-sm`} />
                  <p className="text-xs text-[#5b6b85] mt-1">
                    {custom ? '600 or more learners is custom pricing.' : countOk ? (learners === 599 ? '301–599 learners: R1,750 a month.' : 'Up to 300 learners: R1,250 a month.') : 'Up to 300: R1,250 a month · 301–599: R1,750.'}
                  </p>
                  <p className="text-xs text-[#5b6b85] mt-1.5">600 learners or more? <a className="underline" href="mailto:support@sormalitics.com?subject=SORMALITICS%20School%20plan%20custom%20pricing%20(600%2B%20learners)">Contact support for custom pricing</a>.</p>
                </div>
              )}
              {headcountPlan && (
                <div className="mt-3">
                  <label className="block text-xs font-medium text-[#33455f] mb-1" htmlFor={`headcount-${tier.id}`}>How many employees will you pay?</label>
                  <input id={`headcount-${tier.id}`} type="number" min={1} max={HEADCOUNT_MAX} step={1} inputMode="numeric" placeholder="e.g. 25"
                    value={peopleInput} onChange={(e) => setPeopleInput(e.target.value)}
                    className={`${styles.field} w-32 rounded-xl px-3 py-1.5 text-sm`} />
                  <p className="text-xs text-[#5b6b85] mt-1">{includedPeople(headcountPlan)} included, then {formatPrice(headcountTotal(headcountPlan, currency, 'monthly', includedPeople(headcountPlan) + 1) - headcountTotal(headcountPlan, currency, 'monthly', 1), currency)} each a month.</p>
                </div>
              )}
              {/* Per-unit plans: the headline is one unit, so spell out the
                  floor and what it actually comes to. */}
              {tier.perSeat && (
                <p className="text-xs text-[#5b6b85] mt-1 font-[family-name:var(--font-dm-mono)]">
                  From {formatPrice(tier.seatFloor ? tier.seatFloor[isAnnual ? 'annual' : 'monthly'][currency] : 0, currency)}
                  {isAnnual ? '/yr' : '/mo'} — minimum {tier.perSeat.minQuantity}{' '}
                  {tier.perSeat.unitPlural}
                  {tier.perSeat.volumeTiers && tier.perSeat.volumeTiers.length > 1 && (
                    <>
                      {'. '}Volume pricing from{' '}
                      {tier.perSeat.volumeTiers[1].upTo === null
                        ? tier.perSeat.volumeTiers[0].upTo! + 1
                        : tier.perSeat.volumeTiers[0].upTo! + 1}{' '}
                      {tier.perSeat.unitPlural}
                    </>
                  )}
                </p>
              )}
              {/* First month free (lib/billing/trial.ts) — monthly only, new
                  subscribers only. Worded so it is never untrue for someone
                  who has already had theirs. */}
              {/* Price after the free month, automatic renewal and how to
                  avoid paying sit NEXT TO the claim, not only in the Terms
                  (CPA s41; ECT Act s43 disclosure). */}
              {!isAnnual && promo && (
                <p className="text-xs text-[#0b6b52] mt-2">
                  <span className="font-semibold">First month free</span> for new subscribers who sign up by{' '}
                  {promotionEndLabel(promo)}, then{' '}
                  {tier.perSeat && tier.seatFloor
                    ? `from ${formatPrice(tier.seatFloor.monthly[currency], currency)}/mo`
                    : `${formatPrice(price, currency)}/mo`}
                  , renewing monthly until you cancel. Card required; cancel before the month ends and you pay nothing.
                </p>
              )}
            </>
          )}
        </div>

        {/* CTA */}
        <button
          onClick={() => {
            if (isSchool && custom) { window.location.href = 'mailto:support@sormalitics.com?subject=SORMALITICS%20School%20plan%20custom%20pricing%20(600%2B%20learners)'; return; }
            onSubscribe(tier, isSchool ? (countOk ? learnerCount : undefined) : headcountPlan && people >= 1 ? people : undefined);
          }}
          className={`${styles.cta} w-full py-3 rounded-2xl font-semibold text-sm mb-6`}
        >
          <span className="flex flex-wrap items-center justify-center gap-2">
            {isSchool && custom ? 'Contact support' : tier.cta}
            <ArrowRight className="w-4 h-4" />
          </span>
        </button>

        {/* Features */}
        <div className="flex-1">
          <p className="text-xs font-semibold text-[#6b7a93] uppercase tracking-wider mb-3">
            What&rsquo;s included
          </p>
          <ul className="space-y-2.5">
            {planFeatures(tier.id, currency).map((f, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <Check className={`${styles.tick} w-4 h-4 mt-0.5 flex-shrink-0`} />
                <span className="text-sm text-[#33455f]">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const Pillars: React.FC = () => {
  const items = [
    { icon: <Receipt className="w-5 h-5" />, label: 'Invoicing', color: 'text-[#8a6a12]' },
    { icon: <Calculator className="w-5 h-5" />, label: 'Accounting', color: 'text-[#4B71A0]' },
    { icon: <Users className="w-5 h-5" />, label: 'Payroll', color: 'text-[#2b5480]' },
    { icon: <Scale className="w-5 h-5" />, label: 'Agreements', color: 'text-[#4B71A0]' },
    { icon: <FileText className="w-5 h-5" />, label: 'Tax Compliance', color: 'text-[#0369a1]' },
    { icon: <Globe className="w-5 h-5" />, label: `Payroll in ${LIVE_COUNT} countries`, color: 'text-[#4B71A0]' },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {items.map((item, i) => (
        <div key={i} className={`${styles.glass} ${styles.pill} flex items-center gap-2 rounded-full px-4 py-2 text-sm`}>
          <span className={item.color}>{item.icon}</span>
          <span className="text-[#33455f]">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      q: 'Can I change plans later?',
      a: 'Yes — upgrade or downgrade any time. Changes take effect immediately with prorated billing.',
    },
    {
      q: 'What payment methods do you accept?',
      a: 'All major credit/debit cards and digital wallets via Stripe secure processing.',
    },
    {
      q: 'Do I need a credit card for the free plan?',
      a: 'No. Starter needs no card. It gives your business 3 invoices, 2 quotations, 1 payslip and 1 agreement to try SORMALITICS on real work — once, not every month. Upgrade when you\'re ready to keep going.',
    },
    {
      q: 'How does Practitioner pricing work?',
      a: 'You pay per active client you manage on the platform, with a minimum of 2 clients. Subscribe online and your billed client count adjusts automatically as you add or remove clients — changes are prorated. Volume discounts are available for 20+ clients.',
    },
    {
      q: 'Which jurisdictions are supported?',
      a: `Payroll is live for ${JURISDICTIONS.filter(j => j.status === 'live').map(j => j.name).join(', ')}. More are in development. Companies elsewhere can use invoicing, accounting and agreements.`,
    },
    {
      q: 'Can I cancel any time?',
      a: 'Absolutely. Cancel from your account settings — access continues until the end of your billing period.',
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-24">
      <h2 className="text-3xl font-bold text-[#0f2540] text-center mb-12 font-[family-name:var(--font-syne)]">
        Questions & Answers
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className={`${styles.glass} ${styles.pill} rounded-2xl p-5`}>
            <h3 className="font-semibold text-[#0f2540] mb-1.5">{faq.q}</h3>
            <p className="text-sm text-[#5b6b85] leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ────────────────────────────────────────────
   Page
   ──────────────────────────────────────────── */
export default function LightPricing() {
  const [currency, setCurrency] = useState<SupportedCurrency>('ZAR');
  const [isAnnual, setIsAnnual] = useState(false);
  const [promo, setPromo] = useState<TrialPromotion | null>(null);
  useEffect(() => { setPromo(activeTrialPromotion()); }, []);
  // Open in the visitor's likely billing currency; the selector stays.
  useEffect(() => {
    const guess = likelyCountry();
    if (!guess) return;
    const c = billingCurrencyFor(guess.primary.iso);
    if (OFFERED_CURRENCIES.includes(c)) setCurrency(c);
  }, []);

  const handleSubscribe = (tier: PricingTier, count?: number) => {
    // A plan on the price list that is quoted rather than bought here.
    if (tier.id !== 'free' && !isSelfServe(tier.id)) {
      window.location.href = `mailto:support@sormalitics.com?subject=${encodeURIComponent(`SORMALITICS ${tier.name} plan`)}`;
      return;
    }
    if (tier.id === 'school' && !count) {
      document.getElementById('school-learners')?.focus();
      return;
    }
    if (isHeadcountPlan(tier.id) && !count) {
      document.getElementById(`headcount-${tier.id}`)?.focus();
      return;
    }
    const extra = !count ? '' : tier.id === 'school' ? `&learners=${count}` : `&employees=${count}`;
    window.location.href = `${checkoutHref(tier.id, isAnnual ? 'yearly' : 'monthly', currency)}${extra}`;
  };

  return (
    <div className={styles.page}>
      <div aria-hidden="true">
        <span className={`${styles.blob} ${styles.b1}`} />
        <span className={`${styles.blob} ${styles.b2}`} />
        <span className={`${styles.blob} ${styles.b3}`} />
        <span className={`${styles.blob} ${styles.b4}`} />
      </div>
      {/* Hero */}
      <div className="pt-24 pb-12 text-center px-4">
      
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 font-[family-name:var(--font-syne)] tracking-tight">
          <span className={styles.headline}>From quote to financial statements.<br /> One subscription.</span>
        </h1>
        <p className="text-lg text-[#4a5d7a] max-w-xl mx-auto mb-10">
          Invoicing, accounting, payroll, agreements and tax returns — priced for how your business works.
        </p>

        <Pillars />

        {OFFERED_CURRENCIES.length > 1 && <CurrencySelector selected={currency} onChange={setCurrency} />}
        <BillingToggle isAnnual={isAnnual} onToggle={() => setIsAnnual(!isAnnual)} />
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto px-4 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Co-operative is South African and billed in rand only. */}
          {TIERS.filter((tier) => !['cooperative', 'school'].includes(tier.id) || currency === 'ZAR').map((tier) => (
            <PricingCard
              key={tier.id}
              tier={tier}
              currency={currency}
              isAnnual={isAnnual}
              promo={promo}
              onSubscribe={handleSubscribe}
            />
          ))}
        </div>

        <AddonsSection currency={currency} />

        {/* Trust line */}
        <div className="flex flex-wrap justify-center items-center gap-6 mt-16 text-xs text-[#6b7a93]">
          <div className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" />
            <span>256-bit SSL</span>
          </div>
          <span>·</span>
          <span>POPIA & GDPR Compliant</span>
          <span>·</span>
          <span>Stripe Secured Payments</span>
        </div>
        <p className="mt-4 text-xs text-[#6b7a93] text-center max-w-2xl mx-auto">
          Cards in other currencies are converted by your card provider, who may charge a fee. SORMALITICS produces reports and schedules to support your tax filings — you review them, and you remain responsible for what you submit.
        </p>
      </div>

      {/* FAQ */}
      <div className="border-t border-[#0f2540]/[0.07]">
        <FAQ />
      </div>

      {/* Bottom CTA */}
      <div className="border-t border-[#0f2540]/[0.07] py-20 text-center px-4">
        <h2 className="text-3xl font-bold text-[#0f2540] mb-3 font-[family-name:var(--font-syne)]">
          Ready to simplify your finances?
        </h2>
        <p className="text-[#5b6b85] mb-8 max-w-md mx-auto">
          Start free — upgrade when your business demands it.
        </p>
        <button
          onClick={() => { window.location.href = app('/auth/register'); }}
          className={`${styles.cta} inline-flex items-center gap-2 font-semibold px-8 py-3.5 rounded-2xl`}
        >
          Start free
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}