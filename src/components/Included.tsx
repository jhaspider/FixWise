import { HomeIcon, SparkIcon, ToolboxIcon } from './Icon';

const items = [
  {
    icon: HomeIcon,
    title: 'Hands-on Training',
    body: 'Practical instruction delivered at your doorstep.',
  },
  {
    icon: ToolboxIcon,
    title: 'Your Personal Toolkit',
    body: 'A curated collection of essential household maintenance tools.',
  },
  {
    icon: SparkIcon,
    title: 'Ongoing Expert Support',
    body: 'Optional annual support plan for guidance and access to qualified professionals when a problem is beyond your expertise.',
  },
];

export function Included() {
  return (
    <section id="why" className="bg-cream-warm py-20 md:py-28">
      <div className="container-tight">
        <div className="max-w-2xl">
          <span className="pill">What's included</span>
          <h2 className="mt-4 text-3xl font-semibold text-ink sm:text-4xl">
            Everything you need to get started.
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            A single, upfront package designed to leave you with real skills
            and the tools to put them to use at home.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map(({ icon: Icon, title, body }) => (
            <li key={title} className="card">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-amber-brand">
                <Icon size={22} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
