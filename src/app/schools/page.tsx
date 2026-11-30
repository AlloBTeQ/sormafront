// /schools — Sormalitics for independent schools: the fees office from the
// billing run to the subsidy report. Public and indexed; the school module
// itself lives behind sign-in on app.sormalitics.com, which is not.
//
// Every feature named here exists in the app (checked 2026-11-30). Prices come
// from the app's plan catalogue through SchoolPricing — never typed here.
import type { Metadata } from 'next';
import React from 'react';
import { FileText, ExternalLink } from 'lucide-react';
import { pageMeta, ld } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { PLANS } from '@/lib/plans';
import { SchoolPricing } from '@/components/schools/SchoolPricing';

const NAVY = '#143152';
const CARD = '#183A5F';
const TEXT = '#FBF7EA';
const BODY = '#ADC4DC';
const MUTED = '#8FA9C8';
const RULE = '#2B4A70';
const GOLD = '#C9A227';
const WA_BG = '#E7DED3';
const WA_BUBBLE = '#FFFFFF';
const WA_GREEN = '#008069';
const WRAP = 'max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-12';

export const metadata: Metadata = pageMeta({
  path: '/schools',
  title: 'School Fees Software for Independent Schools in South Africa',
  description:
    'Bill families by grade, send statements by e-mail and WhatsApp, match parents’ payments from the bank statement, and produce the SASA s48(6) subsidy reports and NPO annual report. From R1,250 a month.',
});

// The fees office, month by month — a real sequence, so it is numbered.
const MONTH = [
  { title: 'Bill every family', body: 'A billing run charges each learner’s fees by grade, with sibling and other standing discounts, on the day you choose.' },
  { title: 'Send statements', body: 'Every family gets a PDF statement by e-mail, and on WhatsApp if a guardian agreed. Parents reply STOP to opt out.' },
  { title: 'Receipt payments', body: 'Import the bank statement and payments are matched to families by their reference. Cash taken at school is receipted too. Parents can upload proof of a payment for you to check.' },
  { title: 'Follow up arrears', body: 'The age analysis shows what is owed by grade and by month. Agree a payment arrangement with a family and track it.' },
  { title: 'Report to the Department', body: 'At quarter end, the subsidy report for SASA section 48(6)(a) comes out as a PDF ready to sign, from the same books.' },
];

const REPORTS = [
  { title: 'Quarterly subsidy report', law: 'South African Schools Act, s48(6)(a)', body: 'How the subsidy was spent this quarter, charged against what it funded.' },
  { title: 'Subsidy financial statements', law: 'South African Schools Act, s48(6)(b)', body: 'The year’s income and expenditure for the subsidy, with notes.' },
  { title: 'NPO annual report', law: 'Nonprofit Organisations Act, s18(1)', body: 'The narrative report and the accounting officer’s report, from your books, when the school is a registered NPO.' },
];

const FAQS = [
  { q: 'Which schools is Sormalitics for?', a: 'Independent schools in South Africa, including NPO schools that receive a provincial subsidy and schools run as private companies.' },
  { q: 'Do parents need to install an app?', a: 'No. Statements arrive by e-mail and WhatsApp. Parents sign in to the parent portal with a code sent to their e-mail address, with no password to remember, to see what is owed, download statements and send proof of a payment.' },
  { q: 'How is a family’s payment allocated across its children?', a: 'The oldest fees are cleared first, and within a month the highest grade first. You can also choose a month from which Grade 12 fees come first, so matrics finish the year with nothing owing.' },
  { q: 'Can we bring our learners across from our current system?', a: 'Yes. Import your learner register and families from a spreadsheet, then run your first billing run.' },
  { q: 'Does it do staff payroll too?', a: `Yes. The School plan includes payroll for up to ${PLANS.school.limits.employees} staff, with payslips by e-mail and, for staff who agree, as password-protected PDFs on WhatsApp.` },
  { q: 'What does it cost?', a: 'R1,250 a month for up to 300 learners and R1,750 a month for 301 to 599. Schools with 600 learners or more are quoted. Paying yearly costs ten months’ fees.' },
];

/** A parent's phone: the statement as it arrives on WhatsApp. */
function StatementOnWhatsApp() {
  return (
    <figure className="mx-auto w-full max-w-[340px]" aria-label="A school statement arriving on WhatsApp">
      <div className="rounded-[34px] p-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]" style={{ background: '#0E2440', border: `1px solid ${RULE}` }}>
        <div className="overflow-hidden rounded-[24px]" style={{ background: WA_BG }}>
          <div className="flex items-center gap-3 px-4 py-3 text-white" style={{ background: WA_GREEN }}>
            <div className="h-8 w-8 rounded-full bg-white/25" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold leading-tight">Sormalitics</p>
              <p className="text-[11px] leading-tight opacity-80">Business account</p>
            </div>
          </div>
          <div className="px-3 py-4">
            <div className="max-w-[88%] rounded-lg rounded-tl-none p-1.5 text-[#111B21] shadow-sm" style={{ background: WA_BUBBLE }}>
              <div className="flex items-center gap-2.5 rounded-md px-2.5 py-2" style={{ background: '#F0F2F5' }}>
                <FileText className="h-7 w-7 flex-shrink-0" style={{ color: '#D93025' }} aria-hidden="true" />
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium">Statement_ABA0001_2026-11.pdf</p>
                  <p className="text-[11px] text-[#667781]">1 page · PDF</p>
                </div>
              </div>
              <div className="px-1.5 pb-1 pt-2 text-[13.5px] leading-snug">
                <p>Hi Nomsa,</p>
                <p className="mt-2">Your AlloB Academy statement for your account ending in 0001 is now available.</p>
                <p className="mt-2 text-[11px] text-[#667781]">Sent by Sormalitics. Reply STOP to opt out.</p>
              </div>
              <div className="mt-1 flex items-center justify-center gap-1.5 border-t border-[#E9EDEF] py-2 text-[13px] font-medium" style={{ color: WA_GREEN }}>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> View statement
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm" style={{ color: MUTED }}>What a parent receives on the 1st of the month.</figcaption>
    </figure>
  );
}

export default function SchoolsPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Sormalitics for Schools',
    url: `${SITE_URL}/schools`,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'School fees and school accounting',
    operatingSystem: 'Web',
    areaServed: 'ZA',
    description: 'School fee billing, statements by e-mail and WhatsApp, bank payment matching, a parent portal, staff payroll, and the SASA s48(6) subsidy reports and NPO annual report for independent schools in South Africa.',
    publisher: { '@id': `${SITE_URL}/#organization` },
    offers: (PLANS.school.learnerTiers ?? []).map((t, i, all) => ({
      '@type': 'Offer',
      name: `School plan, ${i === 0 ? 1 : all[i - 1].upTo + 1}–${t.upTo} learners`,
      price: t.monthly.toFixed(2),
      priceCurrency: 'ZAR',
      url: `${SITE_URL}/schools#pricing`,
      description: 'Per month',
    })),
  };

  return (
    <div style={{ background: NAVY, color: TEXT, fontFamily: 'var(--font-syne), ui-sans-serif, system-ui, sans-serif' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(productLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(faqLd) }} />

      {/* Hero: the statement on a parent's phone */}
      <section className={`${WRAP} grid items-center gap-12 pt-14 pb-20 lg:grid-cols-[1.15fr_1fr] lg:pt-20`}>
        <div>
          <h1 className="font-extrabold" style={{ fontSize: 'clamp(38px, 5.2vw, 64px)', letterSpacing: '-0.03em', lineHeight: 1.02 }}>
            The school fees office, from billing run to subsidy report
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed" style={{ color: BODY }}>
            Sormalitics bills every family by grade, sends statements by e-mail and WhatsApp, matches parents’ payments
            from your bank statement and writes the reports the Department asks for. Built for independent schools in South Africa.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#pricing" className="inline-flex items-center rounded-lg px-6 py-3 text-base font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C55E]" style={{ background: GOLD, color: NAVY }}>
              See School plan prices
            </a>
            <a href="mailto:support@sormalitics.com?subject=SORMALITICS%20for%20our%20school" className="inline-flex items-center rounded-lg px-6 py-3 text-base font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C55E]" style={{ color: TEXT, border: `1px solid ${RULE}` }}>
              Talk to us about your school
            </a>
          </div>
        </div>
        <StatementOnWhatsApp />
      </section>

      {/* The month, in order */}
      <section className="py-20" style={{ background: '#11294A' }}>
        <div className={WRAP}>
          <h2 className="max-w-[640px] font-extrabold" style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', letterSpacing: '-0.025em', lineHeight: 1.08 }}>
            A month in the fees office
          </h2>
          <p className="mt-3 max-w-[38rem]" style={{ color: BODY }}>Each step works from the same family accounts, so the statement, the age analysis and the ledger always agree.</p>
          <ol className="mt-10 grid gap-px sm:grid-cols-2 lg:grid-cols-5" style={{ background: RULE, border: `1px solid ${RULE}` }}>
            {MONTH.map((m, i) => (
              <li key={m.title} className="p-6" style={{ background: CARD }}>
                <span className="grid h-8 w-8 place-items-center rounded-full text-sm font-bold" style={{ background: GOLD, color: NAVY }}>{i + 1}</span>
                <h3 className="mt-5 text-lg font-semibold">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: BODY }}>{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Parents */}
      <section className={`${WRAP} grid gap-10 py-20 lg:grid-cols-2`}>
        <div>
          <h2 className="font-extrabold" style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', letterSpacing: '-0.025em', lineHeight: 1.08 }}>
            Parents see their account without phoning the office
          </h2>
          <p className="mt-4 leading-relaxed" style={{ color: BODY }}>
            The parent portal opens from the statement. Parents sign in with a code sent to their e-mail address, with no password to forget.
          </p>
        </div>
        <ul className="grid gap-4 self-center text-[15px]" style={{ color: TEXT }}>
          <li className="rounded-xl p-5" style={{ background: CARD, border: `1px solid ${RULE}` }}><strong className="font-semibold">What is owed,</strong> <span style={{ color: BODY }}>for each child, and every charge and payment since the last balance.</span></li>
          <li className="rounded-xl p-5" style={{ background: CARD, border: `1px solid ${RULE}` }}><strong className="font-semibold">Statements to download</strong> <span style={{ color: BODY }}>for any dates, for the employer, the bursary or the tax return.</span></li>
          <li className="rounded-xl p-5" style={{ background: CARD, border: `1px solid ${RULE}` }}><strong className="font-semibold">Proof of payment,</strong> <span style={{ color: BODY }}>photographed on the phone and sent straight to the school to receipt.</span></li>
        </ul>
      </section>

      {/* Reports */}
      <section className="py-20" style={{ background: '#11294A' }}>
        <div className={WRAP}>
          <h2 className="max-w-[720px] font-extrabold" style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', letterSpacing: '-0.025em', lineHeight: 1.08 }}>
            The reports a subsidised school owes, from its own books
          </h2>
          <p className="mt-3 max-w-[40rem]" style={{ color: BODY }}>
            Charge spending to the subsidy as you go. At quarter and year end the figures are already in the ledger, so the report is a download, not a spreadsheet.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {REPORTS.map(r => (
              <article key={r.title} className="rounded-2xl p-6" style={{ background: CARD, border: `1px solid ${RULE}` }}>
                <p className="text-sm" style={{ color: GOLD }}>{r.law}</p>
                <h3 className="mt-3 text-xl font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: BODY }}>{r.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm" style={{ color: MUTED }}>Staff payroll is in the same plan: payslips, and the schedules for your PAYE, UIF and SDL returns.</p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className={`${WRAP} py-20 scroll-mt-24`}>
        <h2 className="font-extrabold" style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', letterSpacing: '-0.025em', lineHeight: 1.08 }}>School plan</h2>
        <p className="mt-3 mb-8 max-w-[40rem]" style={{ color: BODY }}>
          Everything above, plus invoicing, accounting and agreements for the school as a business.
        </p>
        <SchoolPricing />
      </section>

      {/* FAQ */}
      <section className="pb-24">
        <div className={WRAP}>
          <h2 className="mb-6 font-extrabold" style={{ fontSize: 'clamp(26px, 3vw, 36px)', letterSpacing: '-0.02em' }}>Questions schools ask</h2>
          <div className="divide-y" style={{ borderTop: `1px solid ${RULE}`, borderBottom: `1px solid ${RULE}`, borderColor: RULE }}>
            {FAQS.map(f => (
              <details key={f.q} className="group py-5" style={{ borderColor: RULE }}>
                <summary className="cursor-pointer list-none text-lg font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C55E]">
                  <span className="mr-3 inline-block transition-transform group-open:rotate-45" style={{ color: GOLD }} aria-hidden="true">+</span>{f.q}
                </summary>
                <p className="mt-3 max-w-[46rem] leading-relaxed" style={{ color: BODY }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
