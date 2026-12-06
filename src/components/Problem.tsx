import { ClockIcon, CoinIcon, HelpIcon } from './Icon';

const villains = [
  {
    icon: CoinIcon,
    name: 'The Drip',
    title: 'Recurring maintenance expenses.',
    body: 'Small jobs add up over the year, especially in older apartments where fittings need regular attention.',
  },
  {
    icon: ClockIcon,
    name: 'The Wait',
    title: 'Waiting for technicians for minor issues.',
    body: 'A dripping tap or a slow drain can mean half a day lost coordinating a visit.',
  },
  {
    icon: HelpIcon,
    name: 'The Guesswork',
    title: 'Not knowing what can safely be fixed yourself.',
    body: 'Most people are unsure where safe home maintenance ends and professional work begins.',
  },
];

export function Problem() {
  return (
    <section id="why" className="scroll-mt-20 py-20 md:py-28">
      <div className="container-tight">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">The everyday villains</p>
            <h2 className="heading-xl mt-4">Why call someone for every little thing?</h2>
          </div>
          <p className="max-w-md text-[17px] leading-relaxed text-ink-muted">
            A dripping tap, a showerhead that needs replacing or a basic
            household maintenance issue. These little things add up over time.
            What if you knew how to handle many of them yourself?
          </p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {villains.map(({ icon: Icon, name, title, body }, i) => (
            <li key={name} className="card-pop flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-display text-[15px] font-extrabold uppercase tracking-wide text-amber-deep">
                  Villain 0{i + 1}
                </span>
                <Icon size={32} strokeWidth={2} aria-hidden />
              </div>
              <h3 className="text-[32px] tracking-tight">{name}</h3>
              <p className="text-base leading-relaxed text-ink-muted">
                <strong className="text-ink">{title}</strong> {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
