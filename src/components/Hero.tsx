import { ArrowRightIcon, CheckIcon } from './Icon';
import { BrandStamp } from './BrandMark';
import { trackEvent } from '../lib/analytics';

const TRUST = ['Free, no-obligation demo', 'Beginners welcome', 'Safety-first curriculum'];

const PASS_PERKS = [
  '1-on-1 training, at your home',
  'A toolkit that’s yours to keep',
  'Optional yearly expert backup',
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

          {/* Line one carries the core idea at full size; the promise and payoff sit a step smaller. */}
          <h1 className="mt-7 tracking-[-0.04em]">
            <span className="block text-[clamp(2.75rem,6vw,5rem)] leading-[0.95] [text-wrap:balance]">
              Learn to fix your home, at home.
            </span>
            <span className="mt-4 block text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.1] tracking-[-0.02em] text-[#C9D0E4]">
              We bring the tools and the trainer.
              <br />
              <span className="text-amber-brand">You earn the clap.</span>
            </span>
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
              See the course content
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

/**
 * A printed "member pass" that frames the visitor as an apprentice whose first
 * unlock is the demo. Deliberately has nothing that looks like a form field
 * (no outlined boxes) and is tilted like a sticker, so nobody tries to type in it.
 */
function ApprenticeCard() {
  return (
    <div className="mx-auto max-w-[400px] -rotate-3">
      <div className="relative">
        <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[26px] bg-amber-brand" />
        <div className="relative overflow-hidden rounded-[26px] border-[3px] border-ink bg-cream text-ink">
          <div className="flex items-center justify-between bg-ink px-5 py-3 font-display text-[13px] font-extrabold uppercase tracking-[0.15em] text-amber-brand">
            <span>Home hero pass</span>
            <span className="text-white">Lvl 01</span>
          </div>

          <div className="flex items-center gap-3.5 px-5 pb-2 pt-4">
            <BrandStamp size={116} className="shrink-0 -rotate-[8deg]" />
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-amber-deep">Issued to</span>
              <span className="font-display text-[44px] font-extrabold leading-[0.9] tracking-tight">YOU</span>
              <span className="text-sm text-ink-muted">Hero of your own home, in training</span>
            </div>
          </div>

          <ul className="px-6 pb-1.5 pt-1 text-[15px]">
            {PASS_PERKS.map((perk) => (
              <li key={perk} className="flex items-center gap-3 border-b-[1.5px] border-dashed border-[#D9CBAE] py-2.5">
                <PerkTick />
                {perk}
              </li>
            ))}
            <li className="flex items-center gap-3 py-2.5">
              <PerkTick />
              <span>
                Safety code: <strong>always on</strong>
              </span>
            </li>
          </ul>

          <div aria-hidden className="mt-1.5 border-t-[3px] border-dotted border-ink" />
          <div className="flex flex-col gap-2 px-6 pb-4 pt-3.5">
            <div className="flex justify-between text-[13px] font-bold">
              <span>Skills to unlock</span>
              <span>12</span>
            </div>
            <div className="flex gap-1" aria-hidden>
              {Array.from({ length: 6 }, (_, i) => (
                <span
                  key={i}
                  className={`h-2 flex-1 rounded-full ${i === 0 ? 'bg-amber-brand' : 'bg-[#E6DAC2]'}`}
                />
              ))}
            </div>
            <p className="text-xs text-ink-muted">First unlock: your free demo</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PerkTick() {
  return (
    <span className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-leaf text-ink" aria-hidden>
      <CheckIcon size={13} strokeWidth={3.2} />
    </span>
  );
}
