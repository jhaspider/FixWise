import { useEffect, useState } from 'react';
import { trackEvent } from '../lib/analytics';

const LINKS = [
  { href: '#learn', label: "What You'll Learn" },
  { href: '#how', label: 'How It Works' },
  { href: '#why', label: 'Why FixWise' },
  { href: '#faq', label: 'FAQ' },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  const onCtaClick = () => {
    trackEvent('cta_request_demo_click', { location: 'nav' });
    closeMenu();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors ${
        scrolled
          ? 'border-b border-ink/10 bg-cream/85 backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-tight flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-2" aria-label="FixWise home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-amber-brand font-display font-bold">
            F
          </span>
          <span className="text-lg font-display font-semibold text-ink">FixWise</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-ink/80 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#demo"
          className="hidden md:inline-flex btn-primary"
          onClick={onCtaClick}
        >
          Request a Free Demo
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
          className="md:hidden rounded-lg border border-ink/15 bg-white/70 p-2 text-ink"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-ink/10 bg-cream">
          <div className="container-tight flex flex-col gap-1 py-3">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-white"
              >
                {l.label}
              </a>
            ))}
            <a href="#demo" onClick={onCtaClick} className="btn-primary mt-2">
              Request a Free Demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
