'use client';

// The public FISI page. The visitor picks what they do and the page becomes
// theirs: the glass (shared with the app's signup), the headline and the example.
// Types and screens come from lib/fisi/config, the price from lib/fisi/price,
// both synced from the app. Every amount here is an example and says so.
import { useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { Bus, Car, Check, HardHat, House, PenTool, Undo2, type LucideIcon } from 'lucide-react';
import { APP_URL } from '@/lib/site';
import { BUSINESS_TYPES, EMPLOYER_TYPE_IDS, navFor, type EmployerType } from '@/lib/fisi/config';
import { FISI_PRICE_ZAR, PRICE_LINES, fisiMonthly, paysPerCar } from '@/lib/fisi/price';
import MorphGlass from '@/components/fisi/MorphGlass';
import './fisi.css';

const SIGN_UP = `${APP_URL}/fisi/signup`;
const SIGN_IN = `${APP_URL}/fisi/login`;

const rand = (n: number) =>
  `${n < 0 ? '−' : ''}R ${Math.abs(n).toFixed(Number.isInteger(n) ? 0 : 2).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}`;

interface Scene {
  icon: LucideIcon;
  short: string;
  headline: string[];
  lead: string;
  example: { title: string; rows: [string, number][]; total: [string, number] };
}

const SCENES: Record<EmployerType, Scene> = {
  fleet: {
    icon: Bus,
    short: 'Taxis',
    headline: ['Know your taxi.', 'Pay your driver right.', 'Save for him.'],
    lead: 'You know what a taxi should bring in and what you agreed to pay. FISI keeps count of both, and of what you put away for the person behind the wheel.',
    example: {
      title: 'One taxi, one week',
      rows: [['Check-ins, 6 days', 4200], ['Bongani’s wage', -1460], ['Your share of his UIF', -14.6]],
      total: ['Left before running costs', 2725.4],
    },
  },
  ehailing: {
    icon: Car,
    short: 'E-hailing',
    headline: ['Your cars earn every week.', 'Have it on paper.'],
    lead: 'Copy each car’s weekly payout from the app’s statement. FISI keeps the fares, the app’s fee and your driver’s pay apart, in your own name or your company’s.',
    example: {
      title: 'One car, one week',
      rows: [['Fares', 6800], ['The app’s fee', -1700], ['Driver’s pay', -2000]],
      total: ['Left before running costs', 3100],
    },
  },
  domestic: {
    icon: House,
    short: 'Household',
    headline: ['They keep your home running.', 'Keep their record right.'],
    lead: 'Record the wage, work out the UIF and put something away for them. When they need to show what they earn, the statement is there.',
    example: {
      title: 'One worker, one month',
      rows: [['Wage', 5200], ['Your share of UIF', 52], ['Paid into savings', 100]],
      total: ['What it cost you', 5352],
    },
  },
  contractor: {
    icon: HardHat,
    short: 'Short jobs',
    headline: ['The job ends.', 'Their proof goes with them.'],
    lead: 'You take people on for a few days at a time. Record what you paid, and give each of them an income statement to keep.',
    example: {
      title: 'One job, four days',
      rows: [['Painter', 1800], ['Tiler', 2200], ['Helper', 1200]],
      total: ['Paid on this job', 5200],
    },
  },
  freelancer: {
    icon: PenTool,
    short: 'Freelance',
    headline: ['You did the work.', 'Keep the record.'],
    lead: 'Write down each client payment as it comes in. When someone asks what you earn, you have a dated statement they can check.',
    example: {
      title: 'One month',
      rows: [['Website, Khoza Foods', 8500], ['Logo, Dube Motors', 2500], ['Software', -300]],
      total: ['Net for the month', 10700],
    },
  },
};

const TOOLS = [
  ['Know your week', 'Each driver’s check-in, day by day: what is in, who is short, and what is left for you after pay.'],
  ['Pay people right', 'Record wages, give a payslip, work out UIF, and see privately where you stand on the minimum wage. Commission does not change that minimum.'],
  ['Put something away', 'Set your own monthly amount for someone who works for you, pay it into their own account, and keep count. They choose what it goes into.'],
  ['Show what was earned', 'A dated income statement with a reference anyone can check. A lender may still ask for bank statements, and the decision is theirs.'],
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const CHECK_IN = 700, WAGE = 1460, UIF_SHARE = WAGE * 0.01;

export default function FisiLandingPage() {
  const [kind, setKind] = useState<EmployerType>('fleet');
  const [days, setDays] = useState([true, true, true, false, false, false]);
  const [cars, setCars] = useState(3);
  const scene = SCENES[kind];
  const inCount = days.filter(Boolean).length;
  const takings = inCount * CHECK_IN;
  const left = takings - WAGE - UIF_SHARE;

  return (
    <div className="fl font-outfit" data-kind={kind}>
      <div className="fl-sky" aria-hidden="true"><i /><i /><i /></div>

      <header className="fl-nav fl-glass">
        <Link href="/fisi" className="fl-logo" aria-label="FISI home">FI<span>SI</span></Link>
        <nav aria-label="FISI">
          <a href="#week" className="fl-wide">Try a week</a>
          <a href="#what" className="fl-wide">What it does</a>
          <a href="#price" className="fl-wide">Price</a>
          <a href={SIGN_IN}>Sign in</a>
          <a href={SIGN_UP} className="fl-btn fl-small">Create your account</a>
        </nav>
      </header>

      <main>
        <section className="fl-hero">
          <div className="fl-say" key={kind}>
            <h1>{scene.headline.map((line) => <span key={line}>{line} </span>)}</h1>
            <p>{scene.lead}</p>
          </div>

          <fieldset className="fl-pick fl-glass" style={{ '--i': EMPLOYER_TYPE_IDS.indexOf(kind), '--n': EMPLOYER_TYPE_IDS.length } as CSSProperties}>
            <legend className="sr-only">What do you do?</legend>
            <span className="fl-lens" aria-hidden="true" />
            {EMPLOYER_TYPE_IDS.map((id) => {
              const { icon: Icon, short } = SCENES[id];
              return (
                <label key={id}>
                  <input type="radio" name="kind" value={id} checked={kind === id} onChange={() => setKind(id)} />
                  <Icon size={21} aria-hidden="true" /><span>{short}</span>
                </label>
              );
            })}
          </fieldset>

          <div className="fl-show">
            <MorphGlass shape={kind} />
            <div className="fl-slip fl-glass" key={kind}>
              <p className="fl-slip-top"><b>{scene.example.title}</b><span>Example</span></p>
              <dl>
                {scene.example.rows.map(([label, amount], i) => (
                  <div key={label} style={{ '--d': i } as CSSProperties}><dt>{label}</dt><dd>{rand(amount)}</dd></div>
                ))}
                <div className="fl-total" style={{ '--d': 3 } as CSSProperties}><dt>{scene.example.total[0]}</dt><dd>{rand(scene.example.total[1])}</dd></div>
              </dl>
            </div>
          </div>

          <div className="fl-act">
            <a href={SIGN_UP} className="fl-btn">Create your account</a>
            <p className="fl-fine">No money moves through FISI. You pay the way you always have, then record it.</p>
          </div>
        </section>

        <section className="fl-why">
          <h2>The work is real. Nobody wrote it down.</h2>
          <div>
            <p>A driver can bring in the full check-in for ten years and leave with nothing to show for it: no record of what he earned, no UIF, nothing put away.</p>
            <p>The owner loses too. A good driver has no reason to stay, and there is no record when a question comes from SARS, the bank or the CCMA.</p>
          </div>
        </section>

        <section className="fl-week" id="week">
          <div className="fl-week-say">
            <h2>Try a week</h2>
            <p>Bongani’s check-in is {rand(CHECK_IN)} a day and his wage is {rand(WAGE)} a week. Tap a day when the money comes in.</p>
            <p className="fl-fine">An example. Fuel, repairs and other running costs still come off, and FISI records those too.</p>
          </div>
          <div className="fl-week-do">
            <div className="fl-days">
              {DAYS.map((d, i) => (
                <button key={d} type="button" aria-pressed={days[i]} aria-label={`${d}, check-in ${days[i] ? 'in' : 'not in yet'}`} onClick={() => setDays((v) => v.map((on, j) => (j === i ? !on : on)))}>
                  <i><Check size={20} strokeWidth={3} /></i>{d}
                </button>
              ))}
            </div>
            <div className="fl-bar" aria-hidden="true"><i style={{ transform: `scaleX(${inCount / DAYS.length})` }} /></div>
            <dl aria-live="polite">
              <div><dt>Brought in, {inCount} of {DAYS.length} days</dt><dd>{rand(takings)}</dd></div>
              <div><dt>Bongani’s wage</dt><dd>{rand(-WAGE)}</dd></div>
              <div><dt>Your 1% for his UIF</dt><dd>{rand(-UIF_SHARE)}</dd></div>
              <div className="fl-total"><dt>{left < 0 ? 'Short, before running costs' : 'Left before running costs'}</dt><dd key={left}>{rand(Math.abs(left))}</dd></div>
            </dl>
            <button type="button" className="fl-undo" onClick={() => setDays(DAYS.map(() => inCount !== DAYS.length))}>
              {inCount === DAYS.length ? <><Undo2 size={16} /> Start the week again</> : 'Fill in the whole week'}
            </button>
          </div>
        </section>

        <section className="fl-what" id="what">
          <h2>Four things, done properly</h2>
          <dl className="fl-glass">
            {TOOLS.map(([name, body]) => <div key={name}><dt>{name}</dt><dd>{body}</dd></div>)}
          </dl>
        </section>

        <section className="fl-fit">
          <h2>You only see what fits you</h2>
          <p>One question at signup, and FISI is set up around the answer.</p>
          <ul>
            {EMPLOYER_TYPE_IDS.map((id) => {
              const { icon: Icon } = SCENES[id];
              return (
                <li key={id}>
                  <Icon size={24} aria-hidden="true" />
                  <div><h3>{BUSINESS_TYPES[id].label}</h3><p>{BUSINESS_TYPES[id].blurb}</p></div>
                  <p className="fl-screens">{navFor(id).filter((n) => n.key !== 'hub').map((n) => <span key={n.key}>{n.label}</span>)}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="fl-price fl-glass" id="price">
          <div>
            <h2>FISI is R{FISI_PRICE_ZAR}</h2>
            <p>One number for everyone. What it covers depends on what you do. FISI is not charging yet, and we will ask before it does.</p>
            <dl className="fl-prices">
              {EMPLOYER_TYPE_IDS.filter((id) => id !== 'ehailing').map((id) => (
                <div key={id} data-on={id === kind || (paysPerCar(id) && paysPerCar(kind)) || undefined}>
                  <dt>{paysPerCar(id) ? 'Taxis and e-hailing' : SCENES[id].short}</dt>
                  <dd><b>{PRICE_LINES[id].price}</b>{PRICE_LINES[id].covers}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="fl-cars">
            <label htmlFor="cars">Have cars? Count the ones on the road <b>{cars}</b></label>
            <input id="cars" type="range" min={1} max={20} value={cars} onChange={(e) => setCars(Number(e.target.value))} style={{ '--p': `${((cars - 1) / 19) * 100}%` } as CSSProperties} />
            <output htmlFor="cars">{rand(fisiMonthly(cars))}{' '}<small>a month</small></output>
          </div>
        </section>

        <section className="fl-end">
          <h2>FISI never holds or moves your money</h2>
          <p>It is a record, not a wallet. Your money stays where it is. We never tell anyone what to invest in, or how much.</p>
          <a href={SIGN_UP} className="fl-btn fl-light">Create your account</a>
        </section>
      </main>

      <footer className="fl-foot">
        <p>&copy; {new Date().getFullYear()} SORMALITICS. FISI keeps the record. It does not move money or give financial advice.</p>
        <nav aria-label="SORMALITICS">
          <Link href="/">SORMALITICS</Link><Link href="/legal/privacy">Privacy</Link><Link href="/legal/terms">Terms</Link><a href={SIGN_IN}>Sign in</a>
        </nav>
      </footer>
    </div>
  );
}
