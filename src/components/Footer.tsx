export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ink/10 bg-cream-warm py-10">
      <div className="container-tight flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-amber-brand font-display font-bold">
            F
          </span>
          <span className="font-display font-semibold text-ink">FixWise</span>
          <span className="ml-2 text-xs text-ink-muted">
            Bengaluru pilot programme
          </span>
        </div>
        <p className="text-xs text-ink-muted">
          &copy; {year} FixWise. Teaching safe household maintenance, not
          professional trade work.
        </p>
      </div>
    </footer>
  );
}
