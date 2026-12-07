import { useId, useState, type ReactNode } from 'react';
import { BoltIcon, ChevronIcon, DropletIcon, ShieldCheckIcon } from './Icon';

// Each course card shows this many topics until "Show all" is pressed.
const PREVIEW_COUNT = 5;

const plumbing = [
  'Plumbing basics: shut-off valves, tools and how your home’s water lines run',
  'Taps: repair, replace or add accessories',
  'Showerheads: install, repair, add filters and fix diverters',
  'Jet spray (health faucet) repair',
  'Toilets: flush tank and toilet repairs, seat cover fitting',
  'Replacing an external flush tank',
  'Clearing blockages: toilet, wash basin and floor drains',
  'Wash basin leaks, connection hoses and water couplings',
  'Bathroom fittings: soap and towel holders, shelves, drain covers',
  'Fixing leaks at geysers, shut-off valves and external PVC pipes',
  'Water tank repairs and motor installation',
  'Knowing when to call a plumber',
];

const electrical = [
  'Electrical basics and safety: switching off at the MCB, testing for live wires, warning signs',
  'Switches and sockets: repair, replace or install',
  'Installing an external (surface-mounted) switch box',
  'Plugs and fan regulators: replace or install',
  'Bulbs, tube lights and bulb holders: replace, repair or install',
  'Ceiling and outdoor lights: replace or install',
  'Fans: installing ceiling, wall-mount and exhaust fans',
  'External wiring in casing and conduit',
  'Doorbells and video door phones: replace or install',
  'TV, soundbar and home theatre setup',
  'Inverter care and stabiliser installation',
  'MCBs and EV chargers: how they work, and when to call a licensed electrician',
];

export function Learn() {
  return (
    <section id="learn" className="scroll-mt-20 bg-ink py-20 text-white md:py-28">
      <div className="container-tight">
        <div className="max-w-3xl">
          <p className="eyebrow-dark">Course content · 24 skills</p>
          <h2 className="heading-xl mt-4">Practical skills for everyday life.</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-mist">
            A focused curriculum covering the things that come up most often in
            an urban apartment — and the awareness to recognise what should be
            left to a professional.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-2">
          <PowerSet
            tone="leaf"
            label="Power set 01"
            title="Plumbing Basics"
            icon={<DropletIcon size={30} strokeWidth={2.2} />}
            topics={plumbing}
          />
          <PowerSet
            tone="amber"
            label="Power set 02"
            title="Electrical Safety & Basics"
            icon={<BoltIcon size={30} strokeWidth={2.2} />}
            topics={electrical}
          />
        </div>

        <aside
          aria-label="Safety note"
          className="mt-6 flex flex-col gap-5 rounded-3xl border-[3px] border-amber-brand bg-cream p-7 text-ink sm:flex-row sm:items-center sm:gap-6 sm:px-8"
        >
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-ink text-amber-brand">
            <ShieldCheckIcon size={30} strokeWidth={2.2} aria-hidden />
          </span>
          <div>
            <p className="font-display text-2xl font-extrabold tracking-tight">
              The hero code: real heroes know their limits.
            </p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#3A4260]">
              Training covers only clearly defined, safe household maintenance
              activities. Electrical repairs involving wiring, distribution
              boards or fixed electrical circuits must be handled by qualified
              professionals. We do not encourage customers to undertake
              hazardous electrical or plumbing work.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function PowerSet({
  tone,
  label,
  title,
  icon,
  topics,
}: {
  tone: 'leaf' | 'amber';
  label: string;
  title: string;
  icon: ReactNode;
  topics: string[];
}) {
  const accentBg = tone === 'leaf' ? 'bg-leaf' : 'bg-amber-brand';
  const accentText = tone === 'leaf' ? 'text-leaf' : 'text-amber-brand';
  const accentBorder = tone === 'leaf' ? 'border-leaf' : 'border-amber-brand';
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const hiddenCount = Math.max(0, topics.length - PREVIEW_COUNT);
  const visible = expanded ? topics : topics.slice(0, PREVIEW_COUNT);

  return (
    <article className="flex flex-col gap-6 rounded-[28px] border-2 border-ink-line bg-ink-soft p-7 sm:p-8">
      <div className="flex items-center gap-4">
        <span className={`grid h-[60px] w-[60px] shrink-0 place-items-center rounded-2xl text-ink ${accentBg}`} aria-hidden>
          {icon}
        </span>
        <div>
          <p className={`text-xs font-bold uppercase tracking-[0.1em] ${accentText}`}>{label}</p>
          <h3 className="text-[28px] tracking-tight sm:text-[30px]">{title}</h3>
        </div>
      </div>
      <ol id={listId} className="flex flex-col gap-2 text-base">
        {visible.map((t, i) => {
          // The last topic in each set is "know when to call a pro" — flag it with a dashed outline.
          const last = i === topics.length - 1;
          return (
            <li
              key={t}
              className={`flex items-center gap-3.5 rounded-xl bg-ink px-3.5 py-3 ${last ? `border-[1.5px] border-dashed ${accentBorder}` : ''}`}
            >
              <span className={`w-7 shrink-0 font-display font-extrabold ${accentText}`}>{String(i + 1).padStart(2, '0')}</span>
              {t}
            </li>
          );
        })}
      </ol>
      {hiddenCount > 0 && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((v) => !v)}
          className={`inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border-[1.5px] px-5 text-[15px] font-bold transition hover:bg-white/5 ${accentBorder} ${accentText}`}
        >
          {expanded ? 'Show fewer' : `Show all ${topics.length} topics`}
          <ChevronIcon size={16} strokeWidth={2.6} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
      )}
    </article>
  );
}
