import { ArrowRightIcon } from './Icon';
import { trackEvent } from '../lib/analytics';

export function Savings() {
  return (
    <section className="border-y-[3px] border-ink bg-amber-brand py-20 text-ink md:py-24">
      <div className="container-tight grid items-center gap-10 lg:grid-cols-12">
        <h2 className="text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[0.95] tracking-[-0.04em] [text-wrap:balance] lg:col-span-7">
          A useful skill that stays with you.
        </h2>
        <div className="flex flex-col gap-5 lg:col-span-5">
          <p className="text-lg leading-relaxed">
            The goal isn't just to fix one problem. It's to help you become more
            confident and independent in managing everyday household
            maintenance. You could save on recurring service visits while
            learning skills that remain useful wherever you live.
          </p>
          <p className="text-sm leading-relaxed text-[#3A2A00]">
            Our working hypothesis is that households pay around
            ₹5,000&ndash;6,000 a year on basic jobs that could be learned
            safely. It's unproven — we're talking to Bengaluru homes to find
            out.
          </p>
          <a
            href="#demo"
            className="inline-flex min-h-[56px] items-center gap-2.5 self-start rounded-2xl border-2 border-ink bg-ink px-6 font-bold text-white transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#FFFFFF]"
            onClick={() => trackEvent('cta_request_demo_click', { location: 'savings' })}
          >
            Help us test it — book a demo
            <ArrowRightIcon size={18} strokeWidth={2.6} />
          </a>
        </div>
      </div>
    </section>
  );
}
