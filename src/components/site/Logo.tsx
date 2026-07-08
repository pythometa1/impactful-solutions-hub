export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="jb-grad"
          x1="0"
          y1="0"
          x2="56"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#FFB547" />
          <stop offset="0.45" stopColor="#FF7A2E" />
          <stop offset="0.85" stopColor="#FF3D68" />
          <stop offset="1" stopColor="#8A7CFF" />
        </linearGradient>
        <linearGradient
          id="jb-shine"
          x1="0"
          y1="0"
          x2="56"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#FFF8EE" stopOpacity="0.4" />
          <stop offset="1" stopColor="#FFF8EE" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Rounded gradient tile */}
      <rect x="1" y="1" width="54" height="54" rx="16" fill="url(#jb-grad)" />
      <rect
        x="1"
        y="1"
        width="54"
        height="54"
        rx="16"
        fill="url(#jb-shine)"
      />

      {/* Digital node dots — signal/broadcast motif */}
      <circle cx="44" cy="12" r="3" fill="#FFF8EE" />
      <circle cx="44" cy="12" r="6" fill="none" stroke="#FFF8EE" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="44" cy="12" r="9.5" fill="none" stroke="#FFF8EE" strokeOpacity="0.22" strokeWidth="1" />

      {/* J */}
      <path
        d="M18 14h4.5v16.5c0 3-2.2 5-5.3 5-2.2 0-3.9-.9-5-2.5l2.9-2.5c.6.8 1.2 1.2 2.1 1.2 1 0 1.7-.7 1.7-1.9V14Z"
        fill="#FFF8EE"
      />
      {/* B */}
      <path
        d="M25.5 14h7.6c3.9 0 6.4 2 6.4 5.2 0 2-1.2 3.5-3 4.2 2.4.6 3.9 2.4 3.9 4.8 0 3.4-2.7 5.7-6.8 5.7h-8.1V14Zm4.2 8.4h3c1.6 0 2.5-.8 2.5-2.1 0-1.3-.9-2.1-2.5-2.1h-3v4.2Zm0 8.6h3.4c1.7 0 2.7-.9 2.7-2.3s-1-2.3-2.7-2.3h-3.4v4.6Z"
        fill="#FFF8EE"
      />

      {/* Underline signal bar */}
      <rect x="14" y="41" width="20" height="2" rx="1" fill="#FFF8EE" opacity="0.9" />
      <rect x="14" y="45" width="12" height="2" rx="1" fill="#FFF8EE" opacity="0.55" />
    </svg>
  );
}
