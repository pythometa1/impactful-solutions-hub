import { useState } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { projects, type Project, type ProjectCategory } from "@/data/projects";

const categories: ("All" | ProjectCategory)[] = [
  "All",
  "Creative Design",
  "Website",
  "Reels",
  "SEO",
  "Performance Marketing",
];

export function PortfolioGallery({ limit }: { limit?: number }) {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);

  const filtered = projects.filter((p) => active === "All" || p.category === active);
  const list = typeof limit === "number" ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-6 pb-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`snap-start whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-all ${
              active === c
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-transparent text-foreground/80 hover:border-foreground/40"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid auto-rows-[220px] grid-cols-1 gap-4 md:auto-rows-[280px] md:grid-cols-6">
        {list.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setOpen(p)}
            className={`group relative overflow-hidden rounded-2xl bg-cream text-left transition-transform hover:-translate-y-1 ${spanClass(
              p.size,
              i,
            )}`}
          >
            <img
              src={p.cover}
              alt={p.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent opacity-90" />
            <div className="absolute inset-0 flex flex-col justify-end p-5 text-paper">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-paper/70">
                <span className="h-px w-6 bg-primary" />
                {p.category}
              </div>
              <div className="mt-2 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-2xl leading-tight md:text-3xl">
                    {p.title}
                  </p>
                  <p className="mt-1 text-xs text-paper/70">
                    {p.client} · {p.metric}
                  </p>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {open && <Lightbox project={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

function spanClass(size: Project["size"], i: number) {
  // Broken-grid pattern
  const map: Record<Project["size"], string> = {
    sm: "md:col-span-2 md:row-span-1",
    md: "md:col-span-3 md:row-span-1",
    lg: "md:col-span-4 md:row-span-2",
    wide: "md:col-span-4 md:row-span-1",
    tall: "md:col-span-2 md:row-span-2",
  };
  const shift = i % 4 === 0 ? "" : "";
  return `${map[size]} ${shift}`;
}

function Lightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[80] grid place-items-center bg-ink/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl bg-paper md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-background text-foreground shadow-md hover:bg-primary hover:text-primary-foreground"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="aspect-square w-full overflow-hidden md:aspect-auto md:h-full">
          <img
            src={project.cover}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-between overflow-y-auto p-8 md:p-10">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              <span className="h-px w-6 bg-primary" />
              {project.category}
            </div>
            <h3 className="font-display text-3xl leading-tight md:text-5xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{project.client}</p>
            <p className="mt-6 text-base leading-relaxed text-foreground/85">
              {project.summary}
            </p>
          </div>
          <div className="mt-8 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Result
              </p>
              <p className="mt-1 font-display text-2xl text-primary">
                {project.metric}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Services
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {project.services.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-border px-3 py-1 text-xs"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
