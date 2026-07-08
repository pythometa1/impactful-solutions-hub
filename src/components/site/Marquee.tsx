import { useEffect, useRef } from "react";

export function Marquee({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const doubled = [...items, ...items];
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {}, []);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="flex w-max marquee-track" ref={ref}>
        {doubled.map((label, i) => (
          <div
            key={i}
            className="flex shrink-0 items-center gap-10 pr-10 font-display text-3xl italic text-foreground/80 md:text-4xl"
          >
            <span>{label}</span>
            <span className="inline-block h-2 w-2 rounded-full bg-primary" />
          </div>
        ))}
      </div>
    </div>
  );
}
