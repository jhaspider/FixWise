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
    body: 'Your personal toolkit stays with you, along with a quick-reference guide and ongoing support options.',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-20 md:py-28">
      <div className="container-tight">
        <div className="max-w-2xl">
          <span className="pill bg-leaf-soft text-ink">How it works</span>
          <h2 className="mt-4 text-3xl font-semibold text-ink sm:text-4xl">
            Learn by doing. Right at home.
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            A simple, respectful process — no classrooms, no jargon. We come to
            you, and you learn on the fittings you already live with.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.n} className="card relative">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-3xl font-semibold text-amber-brand">
                  {s.n}
                </span>
                {i < STEPS.length - 1 && (
                  <span
                    aria-hidden
                    className="hidden h-px w-10 bg-ink/20 lg:block"
                  />
                )}
              </div>
              <h3 className="mt-3 text-base font-semibold text-ink">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
