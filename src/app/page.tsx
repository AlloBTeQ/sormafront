import React from 'react';
import { ArrowRight } from 'lucide-react';
import { JURISDICTIONS } from '@/lib/payroll/jurisdictionStatus';
import { app } from '@/lib/site';
import { COUNTRY_PAGES } from '@/lib/payroll/countryPages';
import { PricingSection } from '@/components/PricingSection';
import { HeroPhone, WhatsAppSnippets } from '@/components/home/WhatsApp';
import { RecordFlow } from '@/components/home/RecordFlow';
import { softwareLd, ld } from '@/lib/seo';

const NAVY = '#143152';
const DEEP = '#0E2540';
const TEXT = '#FBF7EA';
const BODY = '#ADC4DC';
const MUTED = '#8FA9C8';
const RULE = '#2B4A70';
const EDGE = '#4B71A0';
const GOLD = '#C9A227';
const CREAM = '#FBF7EA';
const CREAM_RULE = '#D9D2BC';
const INK_SOFT = '#3A5575';
const GOLD_ON_CREAM = '#7A600C';

const DISPLAY: React.CSSProperties = { fontFamily: 'var(--font-syne), ui-sans-serif, system-ui, sans-serif' };
const MONO: React.CSSProperties = { fontFamily: 'var(--font-dm-mono), ui-monospace, monospace' };
const WRAP = 'max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-12';

// Everything here is live on main. Lessor leases stay "coming soon" until the
// flag flips; nothing is claimed for the backup key vault while it is off.
const TILES: { tag: string; title: string; body: string; dark?: boolean }[] = [
  { tag: 'INVOICING',        title: 'Quote to invoice, one click', body: 'The accepted quote becomes an editable draft invoice.' },
  { tag: 'INVOICING',        title: 'Recurring and statements',    body: 'Monthly invoices that raise themselves, statements that count every payment.' },
  { tag: 'INVOICING',        title: 'Aging you can click',         body: 'Every overdue amount opens the invoice behind it.' },
  { tag: 'PAYROLL',          title: 'Payroll for your country',    body: 'Tax, payslips and filings for where your company is registered.' },
  { tag: 'HR',               title: 'Employee File Cabinet',       body: 'Contracts and payslips per employee, behind a second password.' },
  { tag: 'ACCOUNTING',       title: 'Approve before it posts',     body: 'Journals, VAT and the trial balance, with a finance manager’s sign-off.' },
  { tag: 'EXECUTIVE',        title: 'The view for exco',           body: 'Month, quarter or year, with the ratios, and nothing to break.' },
  { tag: 'AGREEMENTS',       title: 'Sign it in the app',          body: 'Employment, NDA, SLA, lease and more, e-signed and frozen once sent.' },
  { tag: 'LEASES · ADD-ON',  title: 'IFRS 16 for lessees',         body: 'Right-of-use assets, liabilities and monthly journals into your TB. Lessor side coming soon.' },
  { tag: 'SCHOOLS',          title: 'School fee billing',          body: 'Bill by grade, a parent portal, and the SASA s48(6) subsidy reports.' },
  { tag: 'PRACTICES',        title: 'Every client, one invoice',   body: 'Client slots and per-client add-ons, billed to the practice once.' },
  { tag: 'SECURITY',         title: 'Sealed with your key',        body: 'Salaries and personal details encrypted under your company’s own key. Two-factor sign-in.', dark: true },
];

// Server component: PricingSection is the only client island.
export default function SORMALITICSLanding() {
  const live = JURISDICTIONS.filter(j => j.status === 'live');
  return (
    <div style={{ ...DISPLAY, color: TEXT, background: NAVY }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(softwareLd) }} />

      <section aria-labelledby="intro-h">
        <div className={`${WRAP} pt-14 pb-16 lg:pt-20 lg:pb-24 flex flex-wrap items-center gap-14`}>
          <div className="flex-[999_1_520px] min-w-0">
            <p className="mb-5 text-[13px] tracking-[0.1em]" style={{ ...MONO, color: GOLD }}>MADE IN JOHANNESBURG · FOR AFRICA</p>
            <h1 id="intro-h" className="font-extrabold"
              style={{ fontSize: 'clamp(40px, 5.4vw, 70px)', lineHeight: 1.02, letterSpacing: '-0.03em' }}>
              Month-end catch-up is <span style={{ color: GOLD }}>a thing of the past.</span>
            </h1>
            <p className="mt-7 max-w-[580px] text-lg lg:text-[19px] leading-relaxed" style={{ color: BODY }}>
              From the first agreement to the annual financial statements, every transaction is complete the
              moment it&rsquo;s recorded. The quote becomes the invoice, the invoice is already in the ledger, and
              the trial balance is current today, not on the 7th of next month.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <a href={app('/auth/register')} className="inline-flex items-center gap-2 px-6 py-4 font-bold"
                style={{ background: GOLD, color: NAVY }}>
                Start free — no card <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#flow" className="px-6 py-4 font-semibold" style={{ border: `1px solid ${EDGE}`, color: TEXT }}>
                See how it flows
              </a>
            </div>
          </div>
          <div className="flex-[1_1_320px] max-w-[360px] mx-auto">
            <HeroPhone />
          </div>
        </div>
      </section>

      <section id="flow" aria-labelledby="flow-h" style={{ background: DEEP, borderTop: `1px solid ${RULE}`, borderBottom: `1px solid ${RULE}` }}>
        <div className={`${WRAP} py-16 lg:py-24`}>
          <p className="text-xs tracking-[0.1em]" style={{ ...MONO, color: GOLD }}>RECORDED ONCE · REPORTED ANY DAY</p>
          <h2 id="flow-h" className="mt-3.5 mb-3 max-w-[860px] font-bold"
            style={{ fontSize: 'clamp(30px, 3.8vw, 46px)', lineHeight: 1.06, letterSpacing: '-0.025em' }}>
            From the signed agreement to the AFS, without retyping a thing.
          </h2>
          <p className="mb-12 max-w-[680px] text-lg leading-relaxed" style={{ color: BODY }}>
            Each step carries the last one forward. Payroll posts into the same ledger, so the trial balance is
            always the whole picture.
          </p>
          <RecordFlow />
        </div>
      </section>

      <section id="whatsapp" aria-labelledby="wa-h">
        <div className={`${WRAP} py-16 lg:py-24`}>
          <p className="text-xs tracking-[0.1em]" style={{ ...MONO, color: GOLD }}>NEW · ON WHATSAPP</p>
          <h2 id="wa-h" className="mt-3.5 mb-11 font-bold"
            style={{ fontSize: 'clamp(30px, 3.6vw, 44px)', lineHeight: 1.08, letterSpacing: '-0.025em' }}>
            What your customers, staff and parents see.
          </h2>
          <WhatsAppSnippets />
        </div>
      </section>

      <section id="features" aria-labelledby="features-h" style={{ background: CREAM, color: NAVY }}>
        <div className={`${WRAP} py-16 lg:py-24`}>
          <h2 id="features-h" className="font-bold" style={{ fontSize: 'clamp(30px, 3.6vw, 44px)', letterSpacing: '-0.025em', lineHeight: 1.05 }}>
            Everything in the product today.
          </h2>
          <p className="mt-3 mb-10 text-lg" style={{ color: INK_SOFT }}>Not a roadmap.</p>
          <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-4" style={{ background: CREAM_RULE, border: `1px solid ${CREAM_RULE}` }}>
            {TILES.map(t => (
              <div key={t.title} className="p-7" style={{ background: t.dark ? NAVY : '#FFFFFF', color: t.dark ? TEXT : NAVY }}>
                <p className="mb-3.5 text-[11px] tracking-[0.1em]" style={{ ...MONO, color: t.dark ? '#E5C55E' : GOLD_ON_CREAM }}>{t.tag}</p>
                <h3 className="mb-2 text-[21px] font-bold leading-tight">{t.title}</h3>
                <p className="text-[15px] leading-normal" style={{ color: t.dark ? BODY : INK_SOFT }}>{t.body}</p>
              </div>
            ))}
          </div>
          <a href="/services" className="mt-8 inline-flex items-center gap-2 font-semibold" style={{ color: NAVY }}>
            Every feature, module by module <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="jurisdictions" style={{ borderBottom: `1px solid ${RULE}` }}>
        <div className={`${WRAP} py-6 flex flex-wrap items-center justify-between gap-4`}>
          <p className="max-w-[520px] text-[15px] leading-normal" style={{ color: BODY }}>
            Payroll follows the country your company is registered in. Live today in:
          </p>
          <div className="flex flex-wrap gap-2 text-[13px]" style={MONO}>
            {live.map(j => {
              const page = COUNTRY_PAGES.find(c => c.iso === j.code);
              const box = { border: `1px solid ${GOLD}`, color: TEXT };
              return page
                ? <a key={j.code} href={`/payroll/${page.slug}`} title={`${j.name} · ${j.taxAuthority}`} className="px-2.5 py-1.5" style={box}>{j.code}</a>
                : <span key={j.code} title={`${j.name} · ${j.taxAuthority}`} className="px-2.5 py-1.5" style={box}>{j.code}</span>;
            })}
          </div>
        </div>
      </section>

      <PricingSection />

      <section style={{ borderTop: `1px solid ${RULE}` }}>
        <div className={`${WRAP} py-20 lg:py-28`}>
          <h2 className="font-bold" style={{ fontSize: 'clamp(38px, 5.4vw, 70px)', letterSpacing: '-0.03em', lineHeight: 1 }}>
            Record it once.<br /><span style={{ color: GOLD }}>Report any day.</span>
          </h2>
          <a href={app('/auth/register')} className="mt-9 inline-flex items-center gap-2 px-6 py-4 font-bold"
            style={{ background: GOLD, color: NAVY }}>
            Create an account <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
