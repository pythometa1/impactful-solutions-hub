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
        <linearGradient id="jb-gradient" x1="8" y1="6" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFD16A" />
          <stop offset="0.48" stopColor="#FF7A45" />
          <stop offset="1" stopColor="#E84A67" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="52" height="52" rx="16" fill="#17130F" />
      <rect x="2.75" y="2.75" width="50.5" height="50.5" rx="15.25" stroke="url(#jb-gradient)" strokeWidth="1.5" />
      <path d="M13 18.5C13 15.462 15.462 13 18.5 13H37.5C40.538 13 43 15.462 43 18.5V30C43 33.038 40.538 35.5 37.5 35.5H24L17 41V35.5C14.515 35.5 13 33.985 13 31.5V18.5Z" fill="url(#jb-gradient)" />
      <path d="M21.5 19.5V29.25C21.5 31.459 19.709 33.25 17.5 33.25" stroke="#17130F" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M27.5 19.5V29.25C27.5 31.459 29.291 33.25 31.5 33.25H34.5C36.709 33.25 38.5 31.459 38.5 29.25V26.5C38.5 24.291 36.709 22.5 34.5 22.5H30" stroke="#17130F" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="43" cy="13" r="4.5" fill="#FFF8EE" />
      <circle cx="43" cy="13" r="2" fill="#FF7A45" />
    </svg>
  );
}
