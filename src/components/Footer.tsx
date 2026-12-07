import { ArrowRightIcon } from './Icon';
import { BrandStamp } from './BrandMark';
import { trackEvent } from '../lib/analytics';

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Course content', href: '#learn' },
      { label: 'How it works', href: '#how' },
      { label: 'Why SelfClap', href: '#why' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Courses',
    links: [
      { label: 'Plumbing basics', href: '#learn' },
      { label: 'Electrical basics', href: '#learn' },
      { label: 'What’s included', href: '#how' },
    ],
  },
];

/**
 * Brand + promise, link columns, a "talk to us" block, a legal strip and an
 * oversized faint wordmark. Only real facts: no invented address, phone or socials.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const onCta = () => trackEvent('cta_request_demo_click', { location: 'footer' });

  return (
    <footer className="overflow-hidden border-t-[3px] border-amber-brand bg-[#070B17] text-ink-mist">
      <div className="container-tight flex flex-wrap gap-12 pt-16 md:pt-20">
        <div className="flex flex-[2_1_340px] flex-col gap-5">
          <div className="flex items-center gap-4">
            <BrandStamp size={88} />
            <div>
              <p className="font-display text-3xl font-extrabold tracking-tight text-white">
                Self<span className="text-amber-brand">Clap</span>
              </p>
              <p className="mt-1 text-[13px]">Home repair training, at your home</p>
            </div>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-[#C9D0E4]">
            Hands-on plumbing and electrical basics, taught in your own home
            with tools you keep. Currently running as a pilot in Bengaluru.
          </p>
          <a href="#demo" onClick={onCta} className="btn-primary self-start rounded-xl">
            Book a free demo
            <ArrowRightIcon size={16} strokeWidth={2.6} />
          </a>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex-[1_1_150px]">
            <p className="mb-3.5 text-xs font-bold uppercase tracking-[0.14em] text-amber-brand">
              {col.title}
            </p>
            <ul className="flex flex-col gap-1">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="flex min-h-[32px] items-center text-[15px] text-[#C9D0E4] transition hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="flex-[1_1_200px]">
          <p className="mb-3.5 text-xs font-bold uppercase tracking-[0.14em] text-amber-brand">
            Talk to us
          </p>
          <p className="mb-3.5 text-[15px] leading-relaxed text-[#C9D0E4]">
            Questions about the course or the pilot? Send a demo request and
            we’ll call you back.
          </p>
          <a
            href="#demo"
            onClick={onCta}
            className="text-[15px] font-semibold text-white underline-offset-4 hover:underline"
          >
            Request a call back →
          </a>
        </div>
      </div>

      <div className="container-tight mt-14 flex flex-wrap justify-between gap-3 border-t border-[#1E2744] py-5 text-[13px] text-[#8F98B3]">
        <span>&copy; {year} SelfClap. All rights reserved.</span>
        <span>Teaching safe household maintenance, not professional trade work.</span>
        <span>Your details are used only to contact you about the pilot.</span>
      </div>

      <div
        aria-hidden
        className="-mb-[0.08em] select-none whitespace-nowrap text-center font-display text-[clamp(5rem,17vw,15.5rem)] font-extrabold leading-[0.78] tracking-[-0.05em] text-[#0F1630]"
      >
        SELFCLAP
      </div>
    </footer>
  );
}
