import { HeroIllustration } from './HeroIllustration';
import { ArrowRightIcon, MapPinIcon } from './Icon';
import { trackEvent } from '../lib/analytics';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -right-20 h-96 w-96 rounded-full bg-amber-soft/40 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-leaf-soft/50 blur-3xl" />
      </div>

      <div className="container-tight relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="pill">
            <MapPinIcon size={14} />
            Exploring our Bengaluru pilot programme
          </span>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl md:text-6xl">
            Your home. Your tools.{' '}
            <span className="relative inline-block">
              <span className="relative z-10">Your skills.</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-1 h-3 rounded-sm bg-amber-brand/40"
              />
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-muted">
            Learn basic electrical safety and plumbing maintenance through
            practical, hands-on training at your home. Save on everyday
            maintenance, develop useful life skills and become more
            self-reliant.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#demo"
              className="btn-primary"
              onClick={() => trackEvent('cta_request_demo_click', { location: 'hero_primary' })}
            >
              Request a Free Demo
              <ArrowRightIcon size={16} />
            </a>
            <a
              href="#learn"
              className="btn-ghost"
              onClick={() => trackEvent('cta_explore_learn_click', { location: 'hero_secondary' })}
            >
              Explore What You'll Learn
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                Format
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                At-home session
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                Toolkit
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                Yours to keep
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                Support
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                Optional yearly plan
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <HeroIllustration className="w-full drop-shadow-sm" />
        </div>
      </div>
    </section>
  );
}
