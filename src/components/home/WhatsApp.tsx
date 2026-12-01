import React from 'react';
import { Lock } from 'lucide-react';

// WhatsApp's own chat colours, so the mockups read as the real thing. The
// conversations are illustrative: the businesses, people and amounts are made up.
export const WA = {
  green: '#008069',
  bg: '#EFEAE2',
  bubble: '#FFFFFF',
  out: '#D9FDD3',
  ink: '#111B21',
  meta: '#667781',
  file: '#F5F6F6',
  tick: '#53BDEB',
};

const SYS: React.CSSProperties = { fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' };

function In({ children, time }: { children: React.ReactNode; time?: string }) {
  return (
    <div className="self-start max-w-[86%] rounded-lg rounded-tl-none px-2 py-1.5 shadow-sm" style={{ background: WA.bubble }}>
      {children}
      {time && <div className="text-right text-[11px]" style={{ color: WA.meta }}>{time}</div>}
    </div>
  );
}

function Out({ children, time }: { children: React.ReactNode; time?: string }) {
  return (
    <div className="self-end rounded-lg rounded-tr-none px-2.5 py-1.5 shadow-sm font-semibold" style={{ background: WA.out }}>
      {children}
      {time && <span className="ml-2 text-[11px] font-normal" style={{ color: WA.meta }}>{time}</span>}
      {time && <span className="ml-1 text-xs" style={{ color: WA.tick }} aria-label="read">✓✓</span>}
    </div>
  );
}

function Pdf({ name, sub }: { name: string; sub: string }) {
  return (
    <div className="mb-1.5 flex items-center gap-2.5 rounded-md p-2.5" style={{ background: WA.file }}>
      <span className="rounded-[3px] px-1 py-1.5 text-[10px] font-bold text-white" style={{ background: '#E53935' }}>PDF</span>
      <div className="min-w-0"><p className="truncate font-semibold">{name}</p><p className="text-[11px]" style={{ color: WA.meta }}>{sub}</p></div>
    </div>
  );
}

function LockedPdf({ name }: { name: string }) {
  return (
    <div className="mb-1.5 flex items-center gap-2.5 rounded-md p-2.5" style={{ background: WA.file }}>
      <Lock className="h-[18px] w-[18px] flex-shrink-0" style={{ color: WA.green }} aria-hidden="true" />
      <div className="min-w-0"><p className="truncate font-semibold">{name}</p><p className="text-[11px]" style={{ color: WA.meta }}>Password protected</p></div>
    </div>
  );
}

function Chat({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden" style={{ background: WA.bg, ...SYS }}>
      <div className="flex items-center gap-3 px-4 py-3 text-white" style={{ background: WA.green }}>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white font-extrabold" style={{ color: WA.green }} aria-hidden="true">{title[0]}</div>
        <div><p className="text-[15px] font-bold leading-tight">{title}</p>{sub && <p className="text-xs leading-tight opacity-85">{sub}</p>}</div>
      </div>
      <div className="flex flex-col gap-2.5 px-3 py-4 text-sm leading-snug" style={{ color: WA.ink }}>{children}</div>
    </div>
  );
}

/** Hero phone: an invoice, the payslip consent question, YES, and the locked payslip. */
export function HeroPhone() {
  return (
    <figure className="mx-auto w-full max-w-[360px]" aria-label="An invoice and a payslip arriving on WhatsApp">
      <div className="overflow-hidden rounded-[40px] border-[10px]" style={{ borderColor: '#0E2540', boxShadow: '12px 12px 0 #0E2540' }}>
        <Chat title="Mokoena Plumbing" sub="via SORMALITICS">
          <div className="self-center rounded-md px-2.5 py-1 text-[11px]" style={{ background: WA.bubble, color: '#54656F' }}>TODAY</div>
          <In time="09:12"><Pdf name="INV-0412.pdf" sub="1 page · PDF" />Hi Thabo, your invoice for R18 400.00 is attached. Due 30 November.</In>
          <In time="16:02">Would you like your payslips sent here? Reply YES to agree.</In>
          <Out time="16:03">YES</Out>
          <In time="16:05"><LockedPdf name="Payslip-Nov-2026.pdf" />Your November payslip.</In>
        </Chat>
      </div>
    </figure>
  );
}

const SNIPPETS = [
  {
    who: 'Businesses', line: 'Invoices and customer statements, in your company’s name.',
    chat: (
      <Chat title="Mokoena Plumbing">
        <In time="08:30"><Pdf name="Statement-Nov-2026.pdf" sub="1 page · PDF" />Your November statement. Balance owing R7 250.00.</In>
        <Out>Thanks, paying today</Out>
      </Chat>
    ),
  },
  {
    who: 'Staff', line: 'Password-protected payslips, only after the employee says YES.',
    chat: (
      <Chat title="Mokoena Plumbing · Payroll">
        <In>Would you like your payslips on WhatsApp? Reply YES to agree.</In>
        <Out>YES</Out>
        <In time="16:05"><LockedPdf name="Payslip-Nov-2026.pdf" /></In>
      </Chat>
    ),
  },
  {
    who: 'Schools', line: 'Every family’s fee statement, to guardians who agreed.',
    chat: (
      <Chat title="Riverside Primary · Fees">
        <In time="07:45"><Pdf name="Fee-statement.pdf" sub="1 page · PDF" />Dear Mrs Dube, the fee statement for account ending 0417 is attached. Reply STOP to opt out.</In>
      </Chat>
    ),
  },
];

/** Three short conversations: what customers, staff and parents see. */
export function WhatsAppSnippets() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {SNIPPETS.map(s => (
        <figure key={s.who} className="m-0">
          <div className="overflow-hidden rounded-2xl">{s.chat}</div>
          <figcaption className="mt-3.5">
            <span className="block text-lg font-bold">{s.who}</span>
            <span className="text-[15px] leading-relaxed" style={{ color: '#ADC4DC' }}>{s.line}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
