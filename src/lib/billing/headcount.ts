// Plans priced by the number of people (owner, 2026-12-24): checkout asks how
// many, that number is the Stripe quantity, and the graduated price charges a
// flat fee for the included people and a fee for each one after. Pure — the
// pricing page uses it too.
import { PLANS, priceFor, employeeOverageRate, type BillingCycle, type SupportedCurrency } from '@/lib/plans';

export const HEADCOUNT_PLANS = ['business', 'time'] as const;
export type HeadcountPlan = (typeof HEADCOUNT_PLANS)[number];
/** A sanity bound on what the form accepts, not a price band. */
export const HEADCOUNT_MAX = 5000;

export const isHeadcountPlan = (plan: string | null | undefined): plan is HeadcountPlan =>
  (HEADCOUNT_PLANS as readonly string[]).includes(plan ?? '');

export const includedPeople = (plan: HeadcountPlan): number => PLANS[plan].limits.employees;

/**
 * The Stripe quantity for a headcount. Up to the included number everything
 * costs the flat fee, so 1 is sent — which is also right on a price that has
 * not been made tiered yet.
 */
export const headcountQuantity = (plan: HeadcountPlan, people: number): number =>
  people > includedPeople(plan) ? Math.floor(people) : 1;

export const extraSeatsOf = (plan: HeadcountPlan, quantity: number): number =>
  Math.max(0, Math.floor(quantity) - includedPeople(plan));

/** What the period costs for `people`. */
export function headcountTotal(plan: HeadcountPlan, currency: SupportedCurrency, cycle: BillingCycle, people: number): number {
  const months = cycle === 'annual' ? PLANS[plan].annualMonths : 1;
  const extra = extraSeatsOf(plan, people) * (employeeOverageRate(plan, currency) ?? 0) * months;
  return Math.round(((priceFor(plan, currency, cycle) ?? 0) + extra) * 100) / 100;
}

/**
 * Pure: does this Stripe Price (in one currency) charge what the price list
 * says? Null = yes. A flat per-unit price would multiply the whole plan fee by
 * the headcount, so nothing above the included number is sent without this.
 */
export function headcountPriceMismatch(plan: HeadcountPlan, cycle: BillingCycle, price: any, currency: SupportedCurrency): string | null {
  if (!price || price.active === false) return 'price is archived or missing';
  if (price.recurring?.interval !== (cycle === 'annual' ? 'year' : 'month')) return `interval is ${price.recurring?.interval}`;
  if (price.billing_scheme !== 'tiered' || price.tiers_mode !== 'graduated') return 'expected tiered pricing in Graduated mode';
  const cur = currency.toLowerCase();
  // Without currency_options checkout falls back to the price's own currency,
  // so that is the currency whose tiers have to be right.
  const base = String(price.currency).toLowerCase();
  const billed = cur !== base && price.currency_options?.[cur] ? cur : base;
  const tiers: any[] = (billed === base ? price.tiers : price.currency_options[billed].tiers) ?? [];
  if (tiers.length !== 2) return `has ${tiers.length} tiers, expected 2`;
  const ccy = billed.toUpperCase() as SupportedCurrency;
  const months = cycle === 'annual' ? PLANS[plan].annualMonths : 1;
  const listed = priceFor(plan, ccy, cycle);
  if (listed === null) return `${ccy} is not on the price list`;
  const flat = Math.round(listed * 100);
  const each = Math.round((employeeOverageRate(plan, ccy) ?? 0) * months * 100);
  const [first, rest] = [...tiers].sort((a, b) => (a.up_to ?? Infinity) - (b.up_to ?? Infinity));
  if (first.up_to !== includedPeople(plan)) return `the first tier ends at ${first.up_to}, expected ${includedPeople(plan)}`;
  if ((first.unit_amount ?? 0) !== 0 || first.flat_amount !== flat) return `the first tier should be a flat ${flat} cents`;
  if ((rest.flat_amount ?? 0) !== 0 || rest.unit_amount !== each) return `the second tier should be ${each} cents a person, with no flat fee`;
  return null;
}
