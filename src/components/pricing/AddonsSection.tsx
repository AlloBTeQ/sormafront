'use client';

// The app's add-on cards (sormalitics: src/components/pricing/AddonsSection.tsx)
// without the purchase window: "Add" opens it on the app's pricing page.
import { Check } from 'lucide-react';
import { ADDONS, addonPrice, isAddonCurrency, isOnSale, type AddonDefinition } from '@/config/addons';
import { app } from '@/lib/site';
import styles from './pricing.module.css';

const SYMBOL: Record<string, string> = { ZAR: 'R', GBP: '£', USD: '$', KES: 'KSh ', ZMW: 'K' };

function priceOf(a: AddonDefinition, cur: string): { price: string; per: string } {
  const fmt = (n: number | null) => (n == null ? 'On request' : `${SYMBOL[cur]}${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`);
  if (a.billing.kind === 'credits') return { price: fmt(addonPrice(a, cur)), per: 'per workspace' };
  if (a.billing.kind === 'tiered') return { price: `From ${fmt(addonPrice(a, cur, 1))}`, per: 'per month' };
  return { price: fmt(addonPrice(a, cur)), per: `per ${a.billing.interval}` };
}

/** `currency` is the page's selector; add-ons are not sold in EUR, which shows rand. */
export default function AddonsSection({ currency = 'ZAR' }: { currency?: string }) {
  const cur = isAddonCurrency(currency) ? currency : 'ZAR';
  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold text-[#0f2540] mb-1 font-[family-name:var(--font-syne)]">Add-ons</h2>
      <p className="text-sm text-[#6b7a93] mb-6">
        Buy on their own or with any plan. Professional, Business and Practitioner already include AFS workspaces. Charged in your company's billing currency, like the plans.
      </p>
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
        {Object.values(ADDONS).map(a => {
          const { price, per } = priceOf(a, cur);
          const onSale = isOnSale(a);
          // The IFRS 16 Module is chosen on its own page: Lessee, Lessor or both, each with its tier.
          if (a.key === 'leases') {
            return (
              <div key={a.key} className={`${styles.card} ${styles.glass} ${styles.business} flex flex-col p-6`}>
                <h3 className="text-[#0f2540] font-semibold">IFRS 16 Module</h3>
                <p className="mt-2 text-2xl font-bold text-[#0f2540]">{price} <span className="text-sm font-normal text-[#6b7a93]">{per}</span></p>
                <p className="mt-2 text-sm text-[#5b6b85]">Lease accounting as lessee, as lessor, or both. Priced by the leases you hold on each side.</p>
                <ul className="mt-4 space-y-1.5 text-sm text-[#33455f] flex-1">
                  {a.features.map(f => <li key={f} className="flex gap-2"><Check className="h-4 w-4 mt-0.5 text-[#4B71A0] shrink-0" aria-hidden="true" />{f}</li>)}
                </ul>
                <a href={`/pricing/ifrs16?currency=${cur}`}
                  className="mt-5 relative inline-flex items-center justify-center gap-2 rounded-2xl border border-[#4B71A0] bg-white/70 px-4 py-2.5 text-sm font-semibold text-[#1b3f66] hover:bg-white">
                  See the options →
                </a>
              </div>
            );
          }
          return (
            <div key={a.key} className={`${styles.card} ${styles.glass} ${styles.business} flex flex-col p-6`}>
              <h3 className="text-[#0f2540] font-semibold">{a.name}</h3>
              <p className="mt-2 text-2xl font-bold text-[#0f2540]">{price} <span className="text-sm font-normal text-[#6b7a93]">{per}</span></p>
              <p className="mt-2 text-sm text-[#5b6b85]">{a.summary}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-[#33455f] flex-1">
                {a.features.map(f => <li key={f} className="flex gap-2"><Check className="h-4 w-4 mt-0.5 text-[#4B71A0] shrink-0" aria-hidden="true" />{f}</li>)}
              </ul>
              {onSale ? (
                <a href={app(`/pricing?addon=${a.key}`)}
                  className="mt-5 relative inline-flex items-center justify-center gap-2 rounded-2xl border border-[#4B71A0] bg-white/70 px-4 py-2.5 text-sm font-semibold text-[#1b3f66] hover:bg-white">
                  Add →
                </a>
              ) : (
                <a href="mailto:support@sormalitics.com?subject=IFRS%2016%20Leases" className="mt-5 inline-flex justify-center rounded-2xl border border-[#c9d6e8] px-4 py-2.5 text-sm font-semibold text-[#5b6b85] hover:bg-white">
                  Coming soon — talk to us
                </a>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
