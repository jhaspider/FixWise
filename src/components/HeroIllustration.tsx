// A hand-tuned SVG scene: a homeowner learning plumbing basics under a
// kitchen sink alongside an instructor. Avoids stock photography and
// guarantees no broken image URLs.

export function HeroIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 560 520"
      role="img"
      aria-label="An instructor showing a homeowner how to work on an under-sink pipe in their kitchen."
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="hero-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF8ED" />
          <stop offset="1" stopColor="#F5EFE6" />
        </linearGradient>
        <linearGradient id="hero-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FEF3C7" stopOpacity="0.6" />
          <stop offset="1" stopColor="#FDE68A" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id="hero-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E7E0D1" />
          <stop offset="1" stopColor="#D9D1BE" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="560" height="520" rx="32" fill="url(#hero-bg)" />
      <rect x="40" y="40" width="480" height="340" rx="20" fill="url(#hero-wall)" />
      <rect x="40" y="380" width="480" height="100" rx="20" fill="url(#hero-floor)" />

      {/* Window */}
      <g>
        <rect x="80" y="80" width="140" height="120" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <line x1="150" y1="80" x2="150" y2="200" stroke="#0F172A" strokeWidth="2" />
        <line x1="80" y1="140" x2="220" y2="140" stroke="#0F172A" strokeWidth="2" />
        {/* plant */}
        <rect x="100" y="210" width="40" height="30" rx="4" fill="#0F172A" />
        <path d="M120 210 C 110 190 95 190 95 170 C 100 180 115 180 120 205 Z" fill="#16A34A" />
        <path d="M120 210 C 130 190 150 185 148 165 C 138 180 128 185 120 205 Z" fill="#16A34A" />
      </g>

      {/* Kitchen counter + sink */}
      <g>
        <rect x="260" y="250" width="240" height="24" rx="4" fill="#0F172A" />
        <rect x="260" y="274" width="240" height="106" rx="4" fill="#1E293B" />
        <rect x="290" y="300" width="80" height="40" rx="4" fill="#0F172A" />
        <rect x="390" y="300" width="80" height="40" rx="4" fill="#0F172A" />
        {/* sink basin */}
        <rect x="290" y="236" width="180" height="22" rx="4" fill="#CBD5E1" />
        <rect x="300" y="226" width="160" height="14" rx="4" fill="#E2E8F0" />
        {/* tap */}
        <path d="M380 198 v-18 h14 v22" stroke="#0F172A" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="387" cy="178" r="4" fill="#F59E0B" />
        {/* water drop */}
        <path d="M387 215 q-3 6 0 10 q3 -4 0 -10 Z" fill="#60A5FA" />
      </g>

      {/* Pipe under sink */}
      <g stroke="#94A3B8" strokeWidth="6" fill="none" strokeLinecap="round">
        <path d="M400 354 v-14 q0 -10 10 -10 h10" />
      </g>

      {/* Instructor (right) */}
      <g>
        {/* body */}
        <path d="M430 480 l6 -110 q1 -14 15 -14 h6 q14 0 15 14 l6 110 Z" fill="#0F172A" />
        {/* shirt accent */}
        <rect x="438" y="370" width="38" height="18" rx="4" fill="#F59E0B" />
        {/* head */}
        <circle cx="457" cy="340" r="22" fill="#D4A574" />
        {/* hair */}
        <path d="M437 332 q0 -22 20 -22 q22 0 20 22 q-6 -8 -20 -8 q-14 0 -20 8 Z" fill="#1F2937" />
        {/* arm extended with clipboard */}
        <path d="M441 400 q-20 10 -30 30" stroke="#D4A574" strokeWidth="10" fill="none" strokeLinecap="round" />
        <rect x="396" y="418" width="28" height="36" rx="3" fill="#FAF7F2" stroke="#0F172A" strokeWidth="2" />
        <line x1="402" y1="428" x2="418" y2="428" stroke="#0F172A" strokeWidth="1.5" />
        <line x1="402" y1="434" x2="418" y2="434" stroke="#0F172A" strokeWidth="1.5" />
        <line x1="402" y1="440" x2="414" y2="440" stroke="#0F172A" strokeWidth="1.5" />
      </g>

      {/* Learner (left, crouched toward pipe) */}
      <g>
        {/* leg */}
        <path d="M250 480 q-6 -40 20 -70 l40 -10 l4 20 l-30 10 q-18 10 -14 50 Z" fill="#1E293B" />
        <path d="M312 480 q-20 -40 0 -80 l20 -6 l6 20 l-14 6 q-12 30 4 60 Z" fill="#1E293B" />
        {/* torso */}
        <path d="M300 390 q20 -40 50 -40 q30 0 36 24 q4 18 -10 30 q-20 16 -46 10 Z" fill="#16A34A" />
        {/* head */}
        <circle cx="348" cy="340" r="20" fill="#D4A574" />
        {/* hair */}
        <path d="M330 338 q0 -24 18 -24 q22 0 20 22 q-6 -4 -12 -4 q-16 0 -26 6 Z" fill="#0F172A" />
        {/* arm reaching for pipe */}
        <path d="M376 376 q20 -8 30 -16" stroke="#D4A574" strokeWidth="10" fill="none" strokeLinecap="round" />
        {/* wrench */}
        <g transform="translate(395 355) rotate(30)">
          <rect x="0" y="-3" width="26" height="6" rx="2" fill="#F59E0B" />
          <path d="M26 -6 a6 6 0 0 1 0 12 l-4 -2 l2 -4 l-2 -4 Z" fill="#F59E0B" />
        </g>
      </g>

      {/* Floating "Learning" tag */}
      <g transform="translate(70 400)">
        <rect width="150" height="48" rx="24" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
        <circle cx="26" cy="24" r="10" fill="#16A34A" />
        <path d="M22 24 l3 3 l6 -6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <text x="46" y="29" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="#0F172A">
          Hands-on session
        </text>
      </g>

      {/* Floating toolkit tag */}
      <g transform="translate(360 70)">
        <rect width="150" height="48" rx="24" fill="#0F172A" />
        <rect x="18" y="16" width="22" height="16" rx="3" fill="#F59E0B" />
        <path d="M24 16 v-3 a3 3 0 0 1 3 -3 h4 a3 3 0 0 1 3 3 v3" stroke="#F59E0B" strokeWidth="1.5" fill="none" />
        <text x="50" y="29" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="#FAF7F2">
          Toolkit included
        </text>
      </g>
    </svg>
  );
}
