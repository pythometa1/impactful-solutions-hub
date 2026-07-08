export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="jb-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FF7A2E" />
          <stop offset="0.55" stopColor="#FF3D68" />
          <stop offset="1" stopColor="#8A7CFF" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="14" fill="url(#jb-grad)" />
      <path
        d="M17 13h4v14.5c0 2.6-1.9 4.3-4.6 4.3-1.9 0-3.4-.8-4.4-2.2l2.6-2.2c.5.7 1.1 1.1 1.9 1.1.9 0 1.5-.6 1.5-1.7V13Z"
        fill="#FFF8EE"
      />
      <path
        d="M24 13h6.6c3.4 0 5.6 1.8 5.6 4.6 0 1.8-1 3.1-2.6 3.7 2.1.5 3.4 2.1 3.4 4.2 0 3-2.4 5-6 5H24V13Zm3.7 7.4h2.6c1.4 0 2.2-.7 2.2-1.9 0-1.1-.8-1.8-2.2-1.8h-2.6v3.7Zm0 7.5h3c1.5 0 2.4-.8 2.4-2s-.9-2-2.4-2h-3v4Z"
        fill="#FFF8EE"
      />
      <circle cx="38" cy="12" r="3" fill="#FFF8EE" />
    </svg>
  );
}
