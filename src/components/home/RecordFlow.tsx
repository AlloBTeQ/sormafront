import React from 'react';

const CARD = '#183A5F';
const NAVY = '#143152';
const BODY = '#ADC4DC';
const MUTED = '#8FA9C8';
const EDGE = '#4B71A0';
const GOLD = '#C9A227';
const MONO: React.CSSProperties = { fontFamily: 'var(--font-dm-mono), ui-monospace, monospace' };

const SALES = [
  { n: '01', t: 'Agreement',     d: 'E-signed by both parties' },
  { n: '02', t: 'Quote',         d: 'Sent and accepted' },
  { n: '03', t: 'Invoice',       d: 'One click from the quote. Out on WhatsApp' },
  { n: '04', t: 'Transactions',  d: 'Journal posted, VAT split out' },
  { n: '05', t: 'Ledger',        d: 'Sales and payroll meet here', key: true },
  { n: '06', t: 'Trial balance', d: 'Current today, approved to post' },
  { n: '07', t: 'AFS',           d: 'PDF and Word, IFRS for SMEs or full IFRS', end: true },
];

const PAYROLL = [
  { t: 'Run',      d: 'On your country’s rules' },
  { t: 'Released', d: 'By a second person' },
  { t: 'Payslips', d: 'Locked PDFs on WhatsApp' },
  { t: 'Journal',  d: 'Posted with the filing schedule' },
];

const COLS = 'grid grid-cols-7 gap-x-7';

function Arrow({ top }: { top: number }) {
  return <span aria-hidden="true" className="absolute text-xl" style={{ right: -24, top, color: GOLD }}>→</span>;
}

/**
 * The record-once story as a diagram: the sales chain from the agreement to the
 * AFS, with the payroll lane posting into the same ledger. Scrolls sideways on a
 * phone rather than wrapping, so the arrows always point at the next step.
 */
export function RecordFlow() {
  return (
    <div className="overflow-x-auto pb-2">
      <ol className="min-w-[1100px] list-none p-0 m-0" aria-label="From agreement to annual financial statements">
        <li>
          <p className="mb-3 text-xs tracking-[0.08em]" style={{ ...MONO, color: MUTED }}>SALES</p>
          <div className={COLS}>
            {SALES.map(s => (
              <div key={s.t} className="relative min-h-[124px] px-4 py-[18px]"
                style={s.end
                  ? { background: GOLD, color: NAVY, border: `1px solid ${GOLD}` }
                  : { background: CARD, border: s.key ? `2px solid ${GOLD}` : `1px solid ${EDGE}` }}>
                <p className="text-[11px]" style={{ ...MONO, color: s.end ? NAVY : GOLD }}>{s.n}</p>
                <h3 className="mt-2 mb-1.5 text-lg font-bold">{s.t}</h3>
                <p className="text-[13px] leading-snug" style={{ color: s.end ? NAVY : BODY }}>{s.d}</p>
                {!s.end && <Arrow top={44} />}
              </div>
            ))}
          </div>
        </li>
        <li aria-hidden="true" className={`${COLS} h-11`}>
          <span className="col-start-5 flex justify-center"><span className="w-0.5" style={{ background: GOLD }} /></span>
        </li>
        <li>
          <div className={`${COLS} items-center`}>
            {PAYROLL.map(p => (
              <div key={p.t} className="relative min-h-[108px] px-4 py-[18px]" style={{ background: NAVY, border: `1px solid ${EDGE}` }}>
                <p className="text-[11px]" style={{ ...MONO, color: GOLD }}>PAYROLL</p>
                <h3 className="mt-2 mb-1.5 text-lg font-bold">{p.t}</h3>
                <p className="text-[13px] leading-snug" style={{ color: BODY }}>{p.d}</p>
                <Arrow top={40} />
              </div>
            ))}
            {/* An L under the Ledger column: in from the Journal, then up to meet the line from Ledger. */}
            <span aria-hidden="true" className="relative self-stretch">
              <span className="absolute left-0 right-1/2 top-1/2 h-0.5" style={{ background: GOLD }} />
              <span className="absolute left-1/2 -ml-px top-0 bottom-1/2 w-0.5" style={{ background: GOLD }} />
            </span>
            <p className="col-span-2 pl-2 text-xs leading-relaxed" style={{ ...MONO, color: MUTED }}>
              The payroll journal joins the ledger above. Nobody re-enters it.
            </p>
          </div>
        </li>
      </ol>
    </div>
  );
}
