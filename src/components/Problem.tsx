import { CoinIcon, ClockIcon, ShieldIcon } from './Icon';

const items = [
  {
    icon: CoinIcon,
    title: 'Recurring maintenance expenses',
    body: 'Small jobs add up over the year, especially in older apartments where fittings need regular attention.',
  },
  {
    icon: ClockIcon,
    title: 'Waiting for technicians for minor issues',
    body: 'A dripping tap or a slow drain can mean half a day lost coordinating a visit.',
  },
  {
    icon: ShieldIcon,
    title: 'Not knowing what can safely be fixed yourself',
    body: 'Most people are unsure where safe home maintenance ends and professional work begins.',
  },
];

export function Problem() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-tight">
        <div className="max-w-2xl">
          <span className="pill bg-leaf-soft text-ink">The problem</span>
          <h2 className="mt-4 text-3xl font-semibold text-ink sm:text-4xl">
            Why call someone for every little thing?
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            A dripping tap, a showerhead that needs replacing or a basic
            household maintenance issue. These little things can add up over
            time. What if you knew how to handle many of them yourself?
          </p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map(({ icon: Icon, title, body }) => (
            <li key={title} className="card">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-amber-soft text-ink">
                <Icon size={22} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
