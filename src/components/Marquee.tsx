const SKILLS = [
  'Taps & fittings',
  'Tap aerators',
  'Showerheads',
  'Flush tanks',
  'Light bulbs',
  'MCBs',
  'Warning signs',
  'Know when to call a pro',
];

/** Decorative scrolling strip of skills. Hidden from screen readers; the course content section lists them properly. */
export function Marquee() {
  const row = SKILLS.flatMap((s) => [s, '✦']);
  return (
    <div aria-hidden className="overflow-hidden border-y-[3px] border-ink bg-amber-brand py-4">
      <div className="flex w-max animate-marquee gap-9 whitespace-nowrap font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
        {[...row, ...row].map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </div>
    </div>
  );
}
