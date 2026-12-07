import { useId } from 'react';

type BrandMarkProps = {
  size?: number;
  className?: string;
};

/**
 * SelfClap mark (logo option C): a caped "home hero" seen from behind, with a
 * water drop holding a lightning bolt on the cape: plumbing + electrical.
 * The amber rim keeps the navy disc visible on the dark nav and footer.
 */
export function BrandMark({ size = 40, className }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden
      focusable="false"
    >
      <circle cx="50" cy="50" r="47" fill="#0A0F1F" stroke="#FFB800" strokeWidth="3" />
      <g transform="translate(9 5) scale(0.82)">
        <rect x="41" y="74" width="7" height="16" rx="2.5" fill="#FFB800" /><rect x="52" y="74" width="7" height="16" rx="2.5" fill="#FFB800" /><path d="M40 34 Q50 30 60 34 L68 39 Q71 58 78 80 Q71 77 65 82 Q58 77 50 82 Q42 77 35 82 Q29 77 22 80 Q29 58 32 39 Z" fill="#FFB800" /><circle cx="50" cy="23" r="8" fill="#FFB800" /><g transform="translate(40 44) scale(0.85)"><path d="M12 2.5c-.6 2.9-2.4 5.6-4.6 7.5C5.7 11.6 5 13.4 5 15.3a7 7 0 0 0 14 0c0-1.9-.7-3.7-2.4-5.3C14.4 8.1 12.6 5.4 12 2.5z" fill="#0A0F1F" /><path d="M12.9 9.6 9.3 15.2h2.8l-.9 4.3 3.7-5.6h-2.8z" fill="#FFB800" /></g>
      </g>
    </svg>
  );
}

/**
 * The full SelfClap stamp: the mark inside a navy badge with
 * "HOME HERO • SELF CLAP" running round the ring. Use it large (≥ 100px)
 * so the ring text stays legible; below that, use BrandMark.
 */
export function BrandStamp({ size = 116, className }: BrandMarkProps) {
  // Unique per instance: the stamp appears more than once on the page.
  const ringId = `stamp-ring-${useId().replace(/:/g, '')}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden
      focusable="false"
    >
      <defs>
        <path id={ringId} d="M50,50 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
      </defs>
      <circle cx="50" cy="50" r="49" fill="#0A0F1F" />
      <circle cx="50" cy="50" r="34" fill="none" stroke="#FFB800" strokeWidth="1.2" />
      <text fontFamily="'Bricolage Grotesque', 'Arial Black', sans-serif" fontWeight="800" fontSize="7.6" fill="#FFF6E5">
        <textPath href={`#${ringId}`} textLength="254" lengthAdjust="spacing">
          HOME HERO • SELF CLAP • HOME HERO • SELF CLAP •
        </textPath>
      </text>
      <g transform="translate(21 19) scale(0.58)">
        <rect x="41" y="74" width="7" height="16" rx="2.5" fill="#FFB800" /><rect x="52" y="74" width="7" height="16" rx="2.5" fill="#FFB800" /><path d="M40 34 Q50 30 60 34 L68 39 Q71 58 78 80 Q71 77 65 82 Q58 77 50 82 Q42 77 35 82 Q29 77 22 80 Q29 58 32 39 Z" fill="#FFB800" /><circle cx="50" cy="23" r="8" fill="#FFB800" /><g transform="translate(40 44) scale(0.85)"><path d="M12 2.5c-.6 2.9-2.4 5.6-4.6 7.5C5.7 11.6 5 13.4 5 15.3a7 7 0 0 0 14 0c0-1.9-.7-3.7-2.4-5.3C14.4 8.1 12.6 5.4 12 2.5z" fill="#0A0F1F" /><path d="M12.9 9.6 9.3 15.2h2.8l-.9 4.3 3.7-5.6h-2.8z" fill="#FFB800" /></g>
      </g>
    </svg>
  );
}
