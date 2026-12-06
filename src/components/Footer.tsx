import { Logo } from './Navigation';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#222B47] bg-ink py-8 text-ink-mist">
      <div className="container-tight flex flex-col gap-4 text-[13px] md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5">
          <Logo />
          <span className="ml-1">Bengaluru pilot programme</span>
        </div>
        <p>
          &copy; {year} SelfClap. Teaching safe household maintenance, not
          professional trade work.
        </p>
      </div>
    </footer>
  );
}
