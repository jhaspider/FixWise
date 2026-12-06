export function Savings() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-tight">
        <div className="grid items-center gap-10 rounded-3xl bg-ink p-8 text-cream md:p-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3 py-1 text-xs font-semibold text-amber-brand">
              Independence
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-cream sm:text-4xl">
              A useful skill that stays with you.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-cream/80">
              The goal isn't just to fix one problem. It's to help you become
              more confident and independent in managing everyday household
              maintenance. You could save on recurring service visits while
              learning skills that remain useful wherever you live.
            </p>
            <p className="mt-6 text-sm text-cream/60">
              Our working hypothesis is that households pay{' '}
              <span className="text-amber-brand">
                ₹5,000&ndash;₹6,000 a year
              </span>{' '}
              on basic jobs that could be learned safely. We're talking to
              Bengaluru homes to find out whether that holds up — join the
              pilot and help us learn.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              <Stat label="At-home" value="1-on-1" />
              <Stat label="Safety-first" value="Curriculum" />
              <Stat label="Toolkit" value="Included" />
              <Stat label="Support" value="Optional" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-cream/5 p-5 ring-1 ring-cream/10">
      <p className="text-xs font-medium uppercase tracking-wide text-cream/60">
        {label}
      </p>
      <p className="mt-1 font-display text-xl font-semibold text-cream">
        {value}
      </p>
    </div>
  );
}
