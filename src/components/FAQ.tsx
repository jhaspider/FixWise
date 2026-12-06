import { useState } from 'react';
import { ChevronIcon } from './Icon';

const QA = [
  {
    q: 'Do I need any previous experience?',
    a: 'No. The training is designed for beginners.',
  },
  {
    q: 'Will someone come to my home?',
    a: 'Yes. Our proposed model is practical, instructor-led training at your home.',
  },
  {
    q: 'Do I get my own toolkit?',
    a: 'Yes. A personal toolkit is planned as part of the training package or an optional bundle.',
  },
  {
    q: 'Is this training intended to make me an electrician or plumber?',
    a: 'No. It covers selected household maintenance skills and safety awareness, not professional trade certification.',
  },
  {
    q: 'What if I encounter a complex problem?',
    a: 'An optional annual support plan is being explored to provide guidance and access to qualified professionals.',
  },
  {
    q: 'Where is the service available?',
    a: 'We are currently exploring a pilot programme in Bengaluru.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="container-tight">
        <div className="max-w-2xl">
          <span className="pill bg-leaf-soft text-ink">FAQ</span>
          <h2 className="mt-4 text-3xl font-semibold text-ink sm:text-4xl">
            Questions, answered.
          </h2>
        </div>

        <ul className="mt-10 divide-y divide-ink/10 overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-ink/5">
          {QA.map((item, idx) => {
            const open = openIndex === idx;
            return (
              <li key={item.q}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : idx)}
                >
                  <span className="text-base font-semibold text-ink">
                    {item.q}
                  </span>
                  <ChevronIcon
                    size={20}
                    className={`shrink-0 text-ink-muted transition-transform ${
                      open ? 'rotate-180 text-amber-brand' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid overflow-hidden px-6 transition-all duration-300 ease-out ${
                    open
                      ? 'grid-rows-[1fr] pb-5 opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="min-h-0">
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
