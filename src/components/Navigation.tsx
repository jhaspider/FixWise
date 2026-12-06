import { useState } from 'react';
import { ArrowRightIcon, BoltIcon } from './Icon';
import { trackEvent } from '../lib/analytics';

const LINKS = [
  { href: '#learn', label: 'Skill tree' },
  { href: '#how', label: 'How it works' },
  { href: '#why', label: 'Why FixWise' },
  { href: '#faq', label: 'FAQ' },
];

export function Logo() {
  return (
    <>
      <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-amber-brand text-ink">
        <BoltIcon size={20} strokeWidth={2.4} />
      </span>
      <span className="font-display text-[22px] font-extrabold tracking-tight text-white">
        FixWise
      </span>
    </>
  );
}

export function Navigation() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  const onCtaClick = () => {
    trackEvent('cta_request_demo_click', { location: 'nav' });
    closeMenu();
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#222B47] bg-ink">
      <nav className="container-tight flex items-center justify-between gap-4 py-3.5">
        <a href="#top" className="flex items-center gap-2.5" aria-label="FixWise home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-[#C9D0E4] transition hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* The demo CTA stays visible at every width, so it is always one tap away. */}
          <a
            href="#demo"
            className="btn-primary px-4 sm:px-5"
            onClick={onCtaClick}
          >
            <span className="sm:hidden">Free demo</span>
            <span className="hidden sm:inline">Book my free demo</span>
            <ArrowRightIcon size={16} strokeWidth={2.4} />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation"
            className="grid h-11 w-11 place-items-center rounded-xl border border-ink-line text-white md:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {open ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-[#222B47] bg-ink md:hidden">
          <div className="container-tight flex flex-col gap-1 py-3">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-base font-medium text-white hover:bg-ink-soft"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
