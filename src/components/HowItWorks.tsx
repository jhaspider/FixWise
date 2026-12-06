import { ArrowRightIcon } from './Icon';
import { trackEvent } from '../lib/analytics';

const STEPS = [
  {
    n: '01',
    title: 'Request a demonstration',
    body: 'Tell us about your home and the maintenance questions you run into most often.',
  },
  {
    n: '02',
    title: 'Choose your learning programme',
    body: 'Pick plumbing, electrical safety or both — tailored to your household setup.',
  },
  {
    n: '03',
    title: 'Learn through hands-on training at your home',
    body: 'An instructor walks you through real tasks on your own fittings, in your own kitchen.',
  },
  {
    n: '04',
    title: 'Take home your toolkit and practical knowledge',
    body: 'Your personal toolkit stays with you, with a quick-reference guide and optional ongoing support.',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 py-20 md:py-28">
      <div className="container-tight">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Your apprentice journey</p>
            <h2 className="heading-xl mt-4">Learn by doing. Right at home.</h2>
          </div>
          <p className="max-w-md text-[17px] leading-relaxed text-ink-muted">
            No classrooms, no jargon. We come to you, and you level up on the
            fittings you already live with.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => {
            const first = i === 0;
            const last = i === STEPS.length - 1;
            const tone = first
              ? 'bg-amber-brand text-ink'
              : last
                ? 'bg-ink text-white'
                : 'bg-white text-ink';
            return (
              <li
                key={s.n}
                className={`flex min-h-[260px] flex-col gap-3.5 rounded-3xl border-[3px] border-ink p-6 ${tone}`}
              >
                <span className={`font-display text-[56px] font-extrabold leading-none tracking-tighter ${last ? 'text-leaf' : ''}`}>
                  {s.n}
                </span>
                <h3 className="text-[22px] leading-tight">{s.title}</h3>
                <p className={`flex-1 text-[15px] leading-relaxed ${first ? '' : last ? 'text-[#C9D0E4]' : 'text-ink-muted'}`}>
                  {s.body}
                </p>
                {first && (
                  <a
                    href="#demo"
                    className="inline-flex items-center gap-2 font-bold underline underline-offset-4"
                    onClick={() => trackEvent('cta_request_demo_click', { location: 'how_step_1' })}
                  >
                    Start here
                    <ArrowRightIcon size={16} strokeWidth={2.6} />
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
