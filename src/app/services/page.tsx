import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { app } from '@/lib/site';
import { JURISDICTIONS } from '@/lib/payroll/jurisdictionStatus';
import { getProductsByCategory, type ProductCategory } from '@/lib/store/product-catalog';

const NAVY = '#143152';
const CARD = '#183A5F';
const TEXT = '#FBF7EA';
const BODY = '#ADC4DC';
const MUTED = '#8FA9C8';
const RULE = '#2B4A70';
const GOLD = '#C9A227';
const MONO: React.CSSProperties = { fontFamily: 'var(--font-dm-mono), ui-monospace, monospace' };
const WRAP = 'max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-12';

type Capability = { name: string; body: string; tag?: string };
type Module = { id: string; n: string; name: string; line: string; usedBy: string; items: Capability[]; note?: string };

const liveCodes = JURISDICTIONS.filter(j => j.status === 'live').map(j => j.code).join(' · ');

const MODULES_RAW: Omit<Module, 'n'>[] = [
  {
    id: 'accounting',
    name: 'Accounting',
    line: 'From the first quote to signed financial statements, on one double-entry ledger.',
    usedBy: 'Finance team · finance manager approves posting',
    items: [
      { name: 'Quotations', body: 'Quotes you can edit until the customer answers, then convert to an editable draft invoice in one click — nothing re-typed.' },
      { name: 'Invoicing', body: 'Invoices, credit notes and recurring schedules, with customer statements and an aging that opens the invoice behind each amount. Send by e-mail, WhatsApp or both, in your company’s name.', tag: 'Posts itself' },
      { name: 'Budgets', body: 'The year set by account and month, then actual against budget with the variance shown.' },
      { name: 'Ledger & VAT', body: 'Chart of accounts, journals and a trial balance. Accountants prepare and review; the finance manager approves before anything posts. VAT schedules to help you complete your VAT return.' },
      { name: 'Financial reporting', body: 'Income statement, balance sheet, cash flow and changes in equity — straight from the ledger, for any period.' },
      { name: 'AFS generation', body: 'Annual financial statements under IFRS for SMEs or full IFRS, with notes that only show what exists and the engagement report for compiled, reviewed or audited sets. Export to PDF or Word, and work in a separate AFS workspace without touching the books.', tag: 'IFRS for SMEs · full IFRS' },
    ],
  },
  {
    id: 'payroll',
    name: 'Payroll',
    line: 'Run it, review it, release it — and the journals post themselves.',
    usedBy: 'Payroll team · a different person releases',
    items: [
      { name: 'Employees', body: 'Employee records, with bulk upload from a template for take-on. Mid-month starters and leavers are prorated.' },
      { name: 'Payroll runs', body: 'Monthly runs with bonus and commission, a review step, and release by someone other than the person who ran it.', tag: 'Run ≠ release' },
      { name: 'Payslips', body: 'Payslips for every employee when the run is released: by e-mail, and as password-protected PDFs on WhatsApp for staff who replied YES.', tag: 'WhatsApp' },
      { name: 'Employee File Cabinet', body: 'Each employee’s contracts and payslips in one place, behind a second password.' },
      { name: 'Filing schedules', body: 'Monthly and year-end schedules with the figures for your employer filings — in South Africa the EMP201, EMP501 and IRP5, in Kenya the P9, and each live country’s own returns.', tag: liveCodes },
    ],
    note: `Payroll follows the country your company is registered in, and is live in ${liveCodes}. Our reports and schedules support your filings — you review them and submit to the authority yourself.`,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    line: 'Sent where people actually look — and only to people who agreed.',
    usedBy: 'Every plan',
    items: [
      { name: 'Invoices & statements', body: 'The invoice PDF and the customer statement go to your customer’s WhatsApp, in your company’s name.' },
      { name: 'Payslips', body: 'Each employee is asked first and replies YES. Payslips arrive as password-protected PDFs, and the employer decides whether WhatsApp is switched on.', tag: 'Consent first' },
      { name: 'School statements', body: 'On the School plan, every family’s fee statement goes to guardians who agreed.' },
      { name: 'STOP means stop', body: 'Anyone can reply STOP to opt out of WhatsApp messages.' },
    ],
  },
  {
    id: 'agreements',
    name: 'Agreements',
    line: 'Contracts that sit next to the books they affect.',
    usedBy: 'Finance and payroll teams',
    items: [
      { name: 'Templates', body: 'Employment contracts, NDAs, leases, SLAs, partnership and service agreements, ready to edit.' },
      { name: 'Clause builder', body: 'Write your own clauses once and reuse them across agreements.' },
      { name: 'E-signature', body: 'Multi-party signing with a time-stamped, tamper-evident record of who signed what, and when. Frozen once sent.', tag: 'Audit trail' },
    ],
  },
  {
    id: 'leases',
    name: 'IFRS 16 Leases',
    line: 'Lease accounting that posts into the books it belongs in.',
    usedBy: 'Add-on · any plan',
    items: [
      { name: 'Lessee accounting', body: 'Right-of-use assets and lease liabilities, with take-on balances at inception and every change recomputed.' },
      { name: 'Journals to the TB', body: 'Each month’s lease journals post to your trial balance when you lock the period.' },
      { name: 'Period report', body: 'A period report as a PDF, laid out for your auditor, with the audit trail behind it.' },
      { name: 'Lessor accounting', body: 'Finance and operating leases you let out, straight-line income and lease debtors.', tag: 'Coming soon' },
    ],
  },
  {
    id: 'exco',
    name: 'Exco dashboard',
    line: 'The same numbers, for the people who answer for them.',
    usedBy: 'Exco · read-only',
    items: [
      { name: 'Executive view', body: 'Revenue against budget, payroll cost and cash by month, quarter or year — updated the moment a posting is approved.' },
      { name: 'Ratios', body: 'Liquidity, profitability and efficiency ratios from the same ledger the accountants keep.' },
      { name: 'Read-only by design', body: 'Exco sees everything and can change nothing — no accidental postings from the boardroom.' },
    ],
  },
  {
    id: 'controls',
    name: 'Teams, controls & security',
    line: 'Access follows the job, not the org chart.',
    usedBy: 'Business and Practitioner plans',
    items: [
      { name: 'Finance, Payroll and Exco teams', body: 'Invite each team after sign-up. Each gets its own dashboard and sees only its modules — payroll cannot post a supplier invoice, accounting never sees a payslip.' },
      { name: 'Segregation of duties', body: 'Preparer and approver are different people, enforced by the app rather than by policy documents.' },
      { name: 'Audit trail', body: 'Who raised it, who checked it, who approved it, and when — carried into the trial balance and the AFS.' },
      { name: 'Sealed data', body: 'Salaries and personal details are encrypted field by field under your company’s own key, held in Cape Town.', tag: 'Per-company key' },
      { name: 'Sign-in', body: 'Two-factor sign-in with an authenticator app, and automatic sign-out after inactivity.' },
    ],
  },
  {
    id: 'practices',
    name: 'For practices',
    line: 'Your clients’ books, from your own login.',
    usedBy: 'Accountants and bookkeepers · Practitioner plan',
    items: [
      { name: 'Client books', body: 'Add a client, switch into their books, and run their invoicing, payroll and statements without a second login.' },
      { name: 'Priced per client', body: 'Client slots instead of seats, with add-ons per client — all on the practice’s one invoice.' },
      { name: 'Processing agreement first', body: 'A written data processing agreement is in place before any client data arrives.' },
    ],
  },
  {
    id: 'schools',
    name: 'For schools',
    line: 'The fees office and the subsidy reports, from the same family accounts.',
    usedBy: 'Independent schools in South Africa · School plan',
    items: [
      { name: 'Fee billing', body: 'A billing run charges each learner by grade, with sibling and standing discounts, plus scheduled charges like registration.' },
      { name: 'Statements & parent portal', body: 'Statements by e-mail and WhatsApp. Parents sign in with an e-mailed code to see what is owed and send proof of payment.' },
      { name: 'Payments', body: 'Import the bank statement and payments match to families by reference; cash is receipted too. Oldest fees clear first.' },
      { name: 'Reports to the Department', body: 'The SASA s48(6)(a) quarterly subsidy report, the s48(6)(b) subsidy financial statements and the NPO s18(1) annual report.', tag: 'SASA s48(6)' },
    ],
  },
  {
    id: 'cooperatives',
    name: 'For co-operatives',
    line: 'The Prudential Authority returns, from your own books.',
    usedBy: 'SACCOs and co-operative banks in South Africa · Co-operative plan',
    items: [
      { name: 'Regulatory returns', body: 'The CFI001 to CFI005 returns for co-operative financial institutions.', tag: 'CFI001–CFI005' },
      { name: 'Members & loans', body: 'Member and loan registers alongside the ledger.' },
      { name: 'Everything in Business', body: 'Accounting, payroll, agreements and the AFS, with management accounts.' },
    ],
  },
];

const MODULES: Module[] = MODULES_RAW.map((m, i) => ({ ...m, n: String(i + 1).padStart(2, '0') }));
const PPD_N = String(MODULES.length + 1).padStart(2, '0');

const SHELVES: { category: ProductCategory; label: string }[] = [
  { category: 'payslip', label: 'Payslips' },
  { category: 'invoice', label: 'Invoices' },
  { category: 'agreement', label: 'Agreements' },
  { category: 'schedule', label: 'Schedules' },
];
const fromPrice = (c: ProductCategory) => {
  const prices = getProductsByCategory(c).map(p => p.price.ZAR).filter(n => n > 0);
  return prices.length ? `from R${Math.min(...prices).toFixed(2)}` : '';
};

export default function ServicesPage() {
  return (
    <div style={{ fontFamily: 'var(--font-syne), ui-sans-serif, system-ui, sans-serif', color: TEXT, background: NAVY }}>

      <section>
        <div className={`${WRAP} pt-16 pb-12 lg:pt-24`}>
          <p className="text-xs tracking-[0.18em] mb-6" style={{ ...MONO, color: GOLD }}>FEATURES</p>
          <h1 className="font-extrabold mb-6 max-w-[900px]" style={{ fontSize: 'clamp(40px, 6vw, 80px)', lineHeight: 1, letterSpacing: '-0.03em' }}>
            Every module.<br /><span style={{ color: GOLD }}>One ledger.</span>
          </h1>
          <p className="text-lg sm:text-[19px] leading-relaxed max-w-[620px] mb-10" style={{ color: BODY }}>
            Accounting, payroll, agreements and WhatsApp delivery for the whole finance department — each team
            in its own workspace, every posting approved, every figure traceable from the invoice to the AFS.
          </p>
          <nav aria-label="Modules" className="flex flex-wrap gap-x-6 gap-y-3 text-sm" style={MONO}>
            {MODULES.map(m => (
              <a key={m.id} href={`#${m.id}`} className="py-1 transition-colors hover:text-[#E5C55E]" style={{ color: BODY }}>
                <span style={{ color: GOLD }}>{m.n}</span> {m.name}
              </a>
            ))}
            <a href="#pay-per-document" className="py-1 transition-colors hover:text-[#E5C55E]" style={{ color: BODY }}>
              <span style={{ color: GOLD }}>{PPD_N}</span> Pay per document
            </a>
          </nav>
        </div>
      </section>

      {MODULES.map(m => (
        <section key={m.id} id={m.id} aria-labelledby={`${m.id}-h`} className="scroll-mt-20" style={{ borderTop: `1px solid ${RULE}` }}>
          <div className={`${WRAP} py-14 lg:py-20 grid lg:grid-cols-12 gap-10`}>
            <div className="lg:col-span-4">
              <p className="text-xs mb-4" style={{ ...MONO, color: GOLD }}>{m.n}</p>
              <h2 id={`${m.id}-h`} className="font-extrabold mb-4" style={{ fontSize: 'clamp(32px, 3.6vw, 48px)', letterSpacing: '-0.025em', lineHeight: 1.05 }}>
                {m.name}
              </h2>
              <p className="text-[17px] leading-relaxed mb-5" style={{ color: BODY }}>{m.line}</p>
              <p className="text-xs" style={{ ...MONO, color: MUTED }}>{m.usedBy}</p>
            </div>

            <div className="lg:col-span-8">
              <ul style={{ borderTop: `2px solid ${GOLD}` }}>
                {m.items.map(c => (
                  <li key={c.name} className="grid sm:grid-cols-[220px_minmax(0,1fr)] gap-x-8 gap-y-2 py-5" style={{ borderBottom: `1px solid ${RULE}` }}>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-lg font-semibold">{c.name}</h3>
                      {c.tag && <span className="text-[11px]" style={{ ...MONO, color: GOLD }}>{c.tag}</span>}
                    </div>
                    <p className="text-[15px] leading-relaxed" style={{ color: BODY }}>{c.body}</p>
                  </li>
                ))}
              </ul>
              {m.note && <p className="mt-5 text-xs leading-relaxed" style={{ ...MONO, color: MUTED }}>{m.note}</p>}
            </div>
          </div>
        </section>
      ))}

      <section id="pay-per-document" aria-labelledby="ppd-h" className="scroll-mt-20" style={{ background: CARD, borderTop: `1px solid ${RULE}` }}>
        <div className={`${WRAP} py-14 lg:py-20 grid lg:grid-cols-12 gap-10`}>
          <div className="lg:col-span-4">
            <p className="text-xs mb-4" style={{ ...MONO, color: GOLD }}>{PPD_N}</p>
            <h2 id="ppd-h" className="font-extrabold mb-4" style={{ fontSize: 'clamp(32px, 3.6vw, 48px)', letterSpacing: '-0.025em', lineHeight: 1.05 }}>
              Pay per document
            </h2>
            <p className="text-[17px] leading-relaxed" style={{ color: BODY }}>
              Need one payslip or one invoice, not a subscription? Fill it in, preview it, pay once and download.
            </p>
          </div>
          <div className="lg:col-span-8">
            <ul style={{ borderTop: `2px solid ${GOLD}` }}>
              {SHELVES.map(s => (
                <li key={s.category} style={{ borderBottom: `1px solid ${RULE}` }}>
                  <Link href={`/store?category=${s.category}`} className="flex items-baseline justify-between gap-4 py-5 group">
                    <span className="text-lg font-semibold group-hover:text-[#E5C55E] transition-colors">{s.label}</span>
                    <span className="flex items-baseline gap-3 text-sm" style={{ ...MONO, color: BODY }}>
                      {fromPrice(s.category)} <ArrowRight className="w-4 h-4 self-center" style={{ color: GOLD }} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section style={{ borderTop: `1px solid ${RULE}` }}>
        <div className={`${WRAP} py-16 lg:py-24 flex flex-wrap items-end justify-between gap-8`}>
          <h2 className="font-extrabold max-w-[700px]" style={{ fontSize: 'clamp(32px, 4.6vw, 64px)', letterSpacing: '-0.03em', lineHeight: 1 }}>
            Bring the whole finance department in.
          </h2>
          <div className="flex flex-wrap gap-3">
            <a href={app('/auth/register')} className="inline-flex items-center gap-2 px-6 py-4 text-[15px] font-semibold" style={{ background: GOLD, color: NAVY }}>
              Start free — no card <ArrowRight className="w-4 h-4" />
            </a>
            <Link href="/pricing" className="inline-flex items-center px-6 py-4 text-[15px] font-medium underline underline-offset-[6px] decoration-1" style={{ color: TEXT, textDecorationColor: GOLD }}>
              See pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
