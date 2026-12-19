interface BotanicalProps {
  className?: string;
}

/**
 * Delicate olive-leaf sprig echoing the left botanical arc of the brand logo.
 */
export function OliveSprig({ className = '' }: BotanicalProps) {
  return (
    <svg
      viewBox="0 0 120 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M84 206C62 170 46 124 42 74C40 48 42 28 46 12"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Left leaves */}
      <path
        d="M44 42C29 36 19 25 18 14C30 16 40 27 44 42Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M43 78C26 70 15 56 14 43C28 46 39 60 43 78Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M47 118C28 110 17 95 16 80C31 84 42 98 47 118Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M57 158C38 151 27 137 26 124C41 127 52 140 57 158Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.1"
      />
      {/* Right leaves */}
      <path
        d="M44 58C59 48 70 36 74 24C61 28 50 41 44 58Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M45 96C62 87 74 73 78 58C64 63 52 77 45 96Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M52 138C69 128 82 114 86 98C72 103 59 117 52 138Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M66 176C82 167 93 154 96 140C84 144 73 157 66 176Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.08"
      />
    </svg>
  );
}

/**
 * Refined four-point diamond star & hairline divider inspired by the logo signature.
 */
export function HairlineDivider({ className = '' }: BotanicalProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4A387]/55 to-[#D4A387]/80" />
      <svg
        viewBox="0 0 18 18"
        className="h-3 w-3 shrink-0 text-[#D4A387]"
        fill="currentColor"
      >
        <path d="M9 1L11 7L17 9L11 11L9 17L7 11L1 9L7 7L9 1Z" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D4A387]/55 to-[#D4A387]/80" />
    </div>
  );
}
