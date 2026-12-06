import { ArrowRightIcon, CheckIcon, WrenchIcon } from './Icon';
import { trackEvent } from '../lib/analytics';

const TRUST = ['Free, no-obligation demo', 'Beginners welcome', 'Safety-first curriculum'];

const LOADOUT = [
  { k: 'Training', v: '1-on-1, at your home' },
  { k: 'Toolkit', v: 'Yours to keep' },
  { k: 'Backup', v: 'Optional yearly support' },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(#1D2747_1.2px,transparent_1.2px)] [background-size:22px_22px]" />
        <div className="absolute -right-40 -top-32 h-[620px] w-[620px] rounded-full bg-amber-brand/10" />
      </div>

      <div className="container-tight relative grid items-center gap-14 pb-20 pt-14 md:pb-24 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap gap-2.5">
            <span className="pill">
              <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden />
              Exploring our Bengaluru pilot programme
            </span>
            <span className="inline-flex items-center rounded-full bg-amber-brand px-3.5 py-2 text-[13px] font-bold uppercase tracking-wide text-ink">
              Apprentice intake open
            </span>
          </div>

          <h1 className="mt-7 text-[clamp(3.25rem,8.2vw,7rem)] leading-[0.92] tracking-[-0.04em]">
            Your home.
            <br />
            Your tools.
            <br />
            <span className="text-amber-brand">Your skills.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#C9D0E4]">
            Learn basic electrical safety and plumbing maintenance through
            practical, hands-on training at your home. Save on everyday
            maintenance, develop useful life skills and become the person your
            home can count on.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#demo"
              className="btn-hero shadow-pop-white"
              onClick={() => trackEvent('cta_request_demo_click', { location: 'hero_primary' })}
            >
              Request a Free Demo
              <ArrowRightIcon size={18} strokeWidth={2.6} />
            </a>
            <a
              href="#learn"
              className="inline-flex min-h-[56px] items-center rounded-2xl border-2 border-ink-line px-6 font-semibold text-white transition hover:bg-white hover:text-ink"
              onClick={() => trackEvent('cta_explore_learn_click', { location: 'hero_secondary' })}
            >
              See the skill tree
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm text-ink-mist">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckIcon size={18} strokeWidth={2.6} className="text-leaf" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <ApprenticeCard />
        </div>
      </div>
    </section>
  );
}

/** "Player card" that frames the visitor as an apprentice whose first unlock is the demo. */
function ApprenticeCard() {
  return (
    <div className="relative mx-auto max-w-[420px]">
      <div aria-hidden className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-[28px] bg-amber-brand" />
      <div className="relative flex flex-col gap-5 rounded-[28px] border-[3px] border-ink bg-cream p-6 text-ink sm:p-7">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.1em]">
          <span>SelfClap apprentice</span>
          <span className="rounded-full bg-ink px-2.5 py-1 text-amber-brand">Level 01</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="grid h-24 w-24 shrink-0 place-items-center rounded-full border-4 border-amber-brand bg-ink text-amber-brand">
            <WrenchIcon size={48} strokeWidth={2} aria-hidden />
          </div>
          <div>
            <p className="font-display text-[40px] font-extrabold leading-none tracking-tight">YOU</p>
            <p className="mt-1 text-sm font-medium text-ink-muted">Hero of your own home, in training</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-ink-muted">Your loadout</p>
          <dl className="mt-2.5 flex flex-col gap-2 text-sm">
            {LOADOUT.map(({ k, v }) => (
              <div key={k} className="flex justify-between gap-3 rounded-xl border-[1.5px] border-ink bg-white px-3.5 py-3">
                <dt className="font-semibold">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-3 rounded-xl bg-ink px-3.5 py-3 text-white">
              <dt className="font-semibold">Safety code</dt>
              <dd className="font-bold text-leaf">Always on</dd>
            </div>
          </dl>
        </div>

        <div>
          <div className="flex justify-between text-[13px] font-semibold">
            <span>Skills to unlock</span>
            <span>12</span>
          </div>
          <div className="mt-2 flex gap-1" aria-hidden>
            {Array.from({ length: 6 }, (_, i) => (
              <span
                key={i}
                className={`h-2.5 flex-1 rounded-[3px] border-[1.5px] border-ink ${i === 0 ? 'bg-amber-brand' : 'bg-white'}`}
              />
            ))}
          </div>
          <p className="mt-2 text-xs text-ink-muted">First unlock: your free demo</p>
        </div>
      </div>
    </div>
  );
}
