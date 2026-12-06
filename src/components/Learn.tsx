import { BoltIcon, CheckIcon, ShieldIcon, WrenchIcon } from './Icon';

const plumbing = [
  'Understanding taps and fittings',
  'Cleaning tap aerators',
  'Replacing showerheads',
  'Understanding flush tank mechanisms',
  'Identifying minor accessible leaks',
  'Recognising when a plumber is required',
];

const electrical = [
  'Replacing household light bulbs',
  'Understanding common electrical components',
  'Safe visual inspection of plugs and cords',
  'Understanding MCBs and circuit breakers',
  'Recognising common electrical warning signs',
  'Knowing when to call a qualified electrician',
];

export function Learn() {
  return (
    <section id="learn" className="bg-cream-warm py-20 md:py-28">
      <div className="container-tight">
        <div className="max-w-2xl">
          <span className="pill">What you'll learn</span>
          <h2 className="mt-4 text-3xl font-semibold text-ink sm:text-4xl">
            Practical skills for everyday life.
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            A focused curriculum covering the things that come up most often in
            an urban apartment — and the awareness to recognise what should be
            left to a professional.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <LearnCard
            colour="leaf"
            label="Module 1"
            title="Plumbing Basics"
            icon={<WrenchIcon size={22} />}
            topics={plumbing}
          />
          <LearnCard
            colour="amber"
            label="Module 2"
            title="Electrical Safety & Basics"
            icon={<BoltIcon size={22} />}
            topics={electrical}
          />
        </div>

        <div className="mt-10 rounded-2xl border border-amber-brand/30 bg-amber-soft/40 p-6">
          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-brand text-ink">
              <ShieldIcon size={20} />
            </div>
            <p className="text-sm leading-relaxed text-ink">
              <strong className="font-semibold">A note on safety.</strong>{' '}
              Training covers only clearly defined, safe household maintenance
              activities. Electrical repairs involving wiring, distribution
              boards or fixed electrical circuits must be handled by qualified
              professionals. We do not encourage customers to undertake
              hazardous electrical or plumbing work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function LearnCard({
  colour,
  label,
  title,
  icon,
  topics,
}: {
  colour: 'leaf' | 'amber';
  label: string;
  title: string;
  icon: React.ReactNode;
  topics: string[];
}) {
  const iconBg = colour === 'leaf' ? 'bg-leaf-soft' : 'bg-amber-soft';
  const stripe = colour === 'leaf' ? 'bg-leaf' : 'bg-amber-brand';

  return (
    <article className="card relative overflow-hidden">
      <span className={`absolute inset-y-0 left-0 w-1.5 ${stripe}`} aria-hidden />
      <div className="flex items-center gap-3 pl-3">
        <div className={`grid h-11 w-11 place-items-center rounded-xl ${iconBg} text-ink`}>
          {icon}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {label}
          </p>
          <h3 className="text-xl font-semibold text-ink">{title}</h3>
        </div>
      </div>
      <ul className="mt-6 space-y-3 pl-3">
        {topics.map((t) => (
          <li key={t} className="flex items-start gap-3 text-sm text-ink">
            <CheckIcon size={18} className="mt-0.5 shrink-0 text-leaf" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
