import { useState } from 'react';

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
    <section id="faq" className="scroll-mt-20 py-20 md:py-28">
      <div className="container-tight grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">FAQ</p>
          <h2 className="heading-xl mt-4">Questions, answered.</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Still unsure? The demo is free — ask us anything there.
          </p>
        </div>

        <ul className="flex flex-col gap-3 lg:col-span-8">
          {QA.map((item, idx) => {
            const open = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <li key={item.q} className="rounded-2xl border-2 border-ink bg-white">
                <button
                  type="button"
                  className="flex min-h-[64px] w-full items-center justify-between gap-6 px-5 py-4 text-left sm:px-6"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? null : idx)}
                >
                  <span className="text-[17px] font-bold text-ink">{item.q}</span>
                  <span
                    aria-hidden
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink text-xl font-bold leading-none transition-transform ${
                      open ? 'rotate-45 bg-amber-brand' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  id={panelId}
                  className={`grid overflow-hidden px-5 transition-all duration-300 ease-out sm:px-6 ${
                    open ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="min-h-0">
                    <p className="text-base leading-relaxed text-ink-muted">{item.a}</p>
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
