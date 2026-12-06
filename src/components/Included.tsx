import { HomeIcon, LifebuoyIcon, ToolboxIcon } from './Icon';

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
    icon: LifebuoyIcon,
    title: 'Ongoing Expert Support',
    body: 'Optional annual support plan for guidance and access to qualified professionals when a problem is beyond your expertise.',
  },
];

export function Included() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="container-tight">
        <div className="max-w-3xl">
          <p className="eyebrow">Your gear</p>
          <h2 className="heading-xl mt-4">Everything you need to get started.</h2>
        </div>

        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {items.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-3 border-t-[3px] border-ink pt-6">
              <Icon size={40} strokeWidth={2} aria-hidden />
              <h3 className="text-[26px]">{title}</h3>
              <p className="text-base leading-relaxed text-ink-muted">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
