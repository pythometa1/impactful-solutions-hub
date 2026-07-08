import { Play } from "lucide-react";
import type { Reel } from "@/data/reels";

export function ReelsGrid({ reels }: { reels: Reel[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {reels.map((r) => (
        <a
          key={r.id}
          href={r.permalink}
          target="_blank"
          rel="noreferrer"
          className="group relative block aspect-[9/16] overflow-hidden rounded-2xl bg-cream"
        >
          <img
            src={r.cover}
            alt={r.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
          <div className="absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-ink">
            {r.category}
          </div>
          <div className="absolute inset-0 grid place-items-center opacity-90 transition-opacity">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform group-hover:scale-110">
              <Play className="h-5 w-5 translate-x-0.5" />
            </span>
          </div>
          <div className="absolute inset-x-3 bottom-3 text-paper">
            <p className="font-display text-lg leading-tight">{r.title}</p>
          </div>
        </a>
      ))}
    </div>
  );
}

export function ReelsStrip({ reels }: { reels: Reel[] }) {
  return (
    <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2">
      {reels.map((r) => (
        <a
          key={r.id}
          href={r.permalink}
          target="_blank"
          rel="noreferrer"
          className="group relative block aspect-[9/16] w-52 shrink-0 snap-start overflow-hidden rounded-2xl bg-cream"
        >
          <img
            src={r.cover}
            alt={r.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground">
              <Play className="h-4 w-4 translate-x-0.5" />
            </span>
          </div>
          <div className="absolute inset-x-3 bottom-3 text-paper">
            <p className="text-[10px] uppercase tracking-[0.2em] text-paper/70">
              {r.category}
            </p>
            <p className="mt-1 font-display text-base leading-tight">{r.title}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
