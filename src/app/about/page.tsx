import React from 'react';
import { ArrowRight } from 'lucide-react';
import { JURISDICTIONS } from '@/lib/payroll/jurisdictionStatus';
import { app } from '@/lib/site';

const NAVY = '#143152';
const DEEP = '#0E2540';
const CARD = '#183A5F';
const TEXT = '#FBF7EA';
const BODY = '#ADC4DC';
const MUTED = '#8FA9C8';
const RULE = '#2B4A70';
const EDGE = '#4B71A0';
const GOLD = '#C9A227';

const DISPLAY: React.CSSProperties = { fontFamily: 'var(--font-syne), ui-sans-serif, system-ui, sans-serif' };
const MONO: React.CSSProperties = { fontFamily: 'var(--font-dm-mono), ui-monospace, monospace' };
const WRAP = 'max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-12';

const BELIEFS = [
  { t: 'Record it once', b: 'A quote becomes the invoice, the invoice becomes the journal, the journal is already in the trial balance. Nothing is typed twice, so nothing has to be reconciled at month-end.' },
  { t: 'Two people, on record', b: 'The person who prepares is not the person who approves. Payroll is run by one person and released by another, and the app keeps the trail rather than a policy document.' },
  { t: 'Local rules, not a template', b: 'Payroll is calculated on the rules of the country your company is registered in, with that authority’s filings. Billing is in your own currency.' },
  { t: 'Where people actually look', b: 'Invoices, statements and payslips go out on WhatsApp as well as e-mail, and only to people who agreed. Anyone can reply STOP.' },
];

const FOR = [
  { t: 'Business owners', b: 'Quote, invoice and pay staff without a bookkeeper in the room every day.' },
  { t: 'Finance teams', b: 'Each team sees its own module; exco sees the numbers and can’t change them.' },
  { t: 'Accounting practices', b: 'Every client’s books from one login, billed to the practice once.' },
  { t: 'Independent schools', b: 'Fee billing, a parent portal and the SASA s48(6) subsidy reports.' },
  { t: 'Co-operatives', b: 'SACCOs and co-operative banks, with the Prudential Authority returns.' },
];

const PROMISES = [
  'We call a feature live when customers can use it, and “coming soon” until then.',
  'Salaries and personal details are sealed with your company’s own encryption key.',
  'Our payroll reports support your filings; you review them and submit to the authority yourself.',
  'When a record has to go, you choose whether it is deleted or archived.',
];

export default function AboutPage() {
  const live = JURISDICTIONS.filter(j => j.status === 'live');
  return (
    <div style={{ ...DISPLAY, color: TEXT, background: NAVY }}>
      <section aria-labelledby="about-h">
        <div className={`${WRAP} pt-16 pb-20 lg:pt-24 lg:pb-28`}>
          <p className="mb-5 text-[13px] tracking-[0.1em]" style={{ ...MONO, color: GOLD }}>ABOUT SORMALITICS</p>
          <h1 id="about-h" className="max-w-[980px] font-extrabold"
            style={{ fontSize: 'clamp(42px, 6vw, 80px)', lineHeight: 1, letterSpacing: '-0.035em' }}>
            Made in Johannesburg, <span style={{ color: GOLD }}>for Africa.</span>
          </h1>
          <p className="mt-8 max-w-[680px] text-lg lg:text-xl leading-relaxed" style={{ color: BODY }}>
            Across the continent people are building businesses faster than the paperwork can keep up. We build
            the software that keeps it up: invoicing, payroll, accounting, agreements and financial statements on
            one ledger, so month-end stops being a catch-up and year-end stops being a rebuild.
          </p>
        </div>
      </section>

      <section style={{ background: DEEP, borderTop: `1px solid ${RULE}`, borderBottom: `1px solid ${RULE}` }}>
        <div className={`${WRAP} py-16 lg:py-24 grid gap-12 lg:grid-cols-[1fr_1.4fr]`}>
          <div>
            <p className="text-xs tracking-[0.1em]" style={{ ...MONO, color: GOLD }}>THE NAME</p>
            <h2 className="mt-3.5 font-bold" style={{ fontSize: 'clamp(28px, 3.4vw, 42px)', lineHeight: 1.08, letterSpacing: '-0.025em' }}>
              Summa de Arithmetica
            </h2>
          </div>
          <p className="text-lg leading-relaxed" style={{ color: BODY }}>
            In 1494 Luca Pacioli printed the first full description of double-entry bookkeeping in his
            <em> Summa de Arithmetica</em>. Five centuries later the method hasn&rsquo;t changed: every debit has its
            credit, and the books balance. What has changed is how fast the transactions arrive. SORMALITICS keeps
            Pacioli&rsquo;s discipline and drops the catch-up.
          </p>
        </div>
      </section>

      <section aria-labelledby="believe-h">
        <div className={`${WRAP} py-16 lg:py-24`}>
          <h2 id="believe-h" className="mb-10 font-bold" style={{ fontSize: 'clamp(30px, 3.6vw, 44px)', letterSpacing: '-0.025em' }}>What we build on</h2>
          <div className="grid gap-px md:grid-cols-2" style={{ background: RULE, border: `1px solid ${RULE}` }}>
            {BELIEFS.map((x, i) => (
              <div key={x.t} className="p-8" style={{ background: CARD }}>
                <p className="text-[13px]" style={{ ...MONO, color: GOLD }}>{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 mb-3 text-2xl font-bold">{x.t}</h3>
                <p className="leading-relaxed" style={{ color: BODY }}>{x.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ borderTop: `1px solid ${RULE}` }}>
        <div className={`${WRAP} py-16 lg:py-24`}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-bold" style={{ fontSize: 'clamp(30px, 3.6vw, 44px)', letterSpacing: '-0.025em', lineHeight: 1.05 }}>
              Payroll live in {live.length} countries
            </h2>
            <p className="max-w-[460px] leading-relaxed" style={{ color: BODY }}>
              Each company runs payroll for the country it is registered in, on that country&rsquo;s rules.
            </p>
          </div>
          <div className="grid gap-px grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" style={{ background: RULE, border: `1px solid ${RULE}` }}>
            {live.map(j => (
              <div key={j.code} className="p-5" style={{ background: CARD }}>
                <p className="text-xl" style={{ ...MONO, color: GOLD }}>{j.code}</p>
                <p className="mt-2 font-bold">{j.name}</p>
                <p className="mt-1 text-[13px]" style={{ color: MUTED }}>{j.taxAuthority}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: DEEP, borderTop: `1px solid ${RULE}`, borderBottom: `1px solid ${RULE}` }}>
        <div className={`${WRAP} py-16 lg:py-24 grid gap-14 lg:grid-cols-2`}>
          <div>
            <h2 className="mb-8 font-bold" style={{ fontSize: 'clamp(28px, 3.2vw, 40px)', letterSpacing: '-0.025em' }}>Who it&rsquo;s for</h2>
            <ul className="space-y-5">
              {FOR.map(f => (
                <li key={f.t} className="pb-5" style={{ borderBottom: `1px solid ${RULE}` }}>
                  <p className="text-lg font-bold">{f.t}</p>
                  <p className="mt-1 leading-relaxed" style={{ color: BODY }}>{f.b}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-8 font-bold" style={{ fontSize: 'clamp(28px, 3.2vw, 40px)', letterSpacing: '-0.025em' }}>What we promise</h2>
            <ul className="space-y-4">
              {PROMISES.map(p => (
                <li key={p} className="flex gap-3.5 leading-relaxed">
                  <span aria-hidden="true" className="mt-1 flex h-[22px] w-[22px] flex-none items-center justify-center text-[13px] font-extrabold" style={{ background: GOLD, color: NAVY }}>✓</span>
                  <span style={{ color: BODY }}>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className={`${WRAP} py-20 lg:py-28`}>
          <p className="mb-4 text-[13px]" style={{ ...MONO, color: MUTED }}>AlloBTeQ (Pty) Ltd · Midrand, Johannesburg</p>
          <h2 className="font-bold" style={{ fontSize: 'clamp(36px, 5vw, 64px)', letterSpacing: '-0.03em', lineHeight: 1 }}>
            Record it once.<br /><span style={{ color: GOLD }}>Report any day.</span>
          </h2>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <a href={app('/auth/register')} className="inline-flex items-center gap-2 px-6 py-4 font-bold" style={{ background: GOLD, color: NAVY }}>
              Start free — no card <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="/contact" className="px-6 py-4 font-semibold" style={{ border: `1px solid ${EDGE}`, color: TEXT }}>Talk to us</a>
          </div>
        </div>
      </section>
    </div>
  );
}
