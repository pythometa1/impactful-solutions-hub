import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Compass,
  Sparkles,
  TrendingUp,
  Layout,
  Megaphone,
  Check,
  Search,
  PenTool,
  Rocket,
  BarChart3,
} from "lucide-react";
import { services, type Service } from "@/data/services";
import { groupImage, groupGradient } from "@/data/serviceImages";
import { serviceImage } from "@/data/serviceCardImages";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — Jahirat Bazi" },
      {
        name: "description",
        content:
          "Sixteen digital marketing services under one roof: strategy, SEO, performance, creative, web, video, PR, influencer and more.",
      },
      { property: "og:title", content: "Services — Jahirat Bazi" },
      {
        property: "og:description",
        content:
          "Sixteen digital marketing services under one roof: strategy, SEO, performance, creative, web, video, PR, influencer and more.",
      },
    ],
  }),
  component: ServicesPage,
});

const groupOrder: Service["group"][] = [
  "Strategy",
  "Creative",
  "Growth",
  "Web",
  "Reach",
];

const groupIntro: Record<Service["group"], string> = {
  Strategy:
    "Decisions before assets — market maps, positioning and 90-day plans.",
  Creative:
    "Design, video, brand — the craft that carries the story on every surface.",
  Growth:
    "SEO, AEO, performance marketing, marketplaces — compounding, measurable growth.",
  Web: "Websites and stores built to sell — fast, on-brand, easy to run.",
  Reach:
    "PR, influencer, podcast, social — earned attention where your buyers already are.",
};

const groupIcon: Record<Service["group"], React.ComponentType<{ className?: string }>> = {
  Strategy: Compass,
  Creative: Sparkles,
  Growth: TrendingUp,
  Web: Layout,
  Reach: Megaphone,
};

const process = [
  { n: "01", t: "Discover", d: "Audit, market map and problem framing.", icon: Search },
  { n: "02", t: "Design", d: "Positioning, creative and channel plan.", icon: PenTool },
  { n: "03", t: "Deploy", d: "Sprint into market with weekly cadence.", icon: Rocket },
  { n: "04", t: "Compound", d: "Measure, refine and scale what wins.", icon: BarChart3 },
];

const stats = [
  { k: "16", l: "Disciplines under one roof" },
  { k: "80+", l: "Brands shipped since 2019" },
  { k: "4.9★", l: "Average client rating" },
  { k: "24 hr", l: "First response, always" },
];

function ServicesPage() {
  const [filter, setFilter] = useState<"All" | Service["group"]>("All");

  const filtered = useMemo(
    () => (filter === "All" ? services : services.filter((s) => s.group === filter)),
    [filter]
  );

  return (
    <div>
      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden pt-10 pb-20 md:pt-20">
        <div className="pointer-events-none absolute -top-20 right-10 h-96 w-96 glow-orange opacity-60" />
        <div className="pointer-events-none absolute top-40 -left-24 h-96 w-96 glow-violet opacity-40" />
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <SectionHeading
            eyebrow="Services · 16 disciplines"
            title={
              <>
                Strategic services designed to
                <br />
                <em className="text-gradient">elevate</em> your brand.
              </>
            }
            intro="At Jahirat Bazi, we deliver strategic digital marketing solutions tailored to help small, medium and large businesses build a stronger online presence, attract the right audience and achieve sustainable growth."
          />

          {/* Stats strip */}
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="bg-background p-6">
                <div className="font-display text-4xl tracking-tight text-gradient">
                  {s.k}
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FILTER + GRID ===================== */}
      <section className="border-t border-border bg-cream/50 py-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                Explore
              </p>
              <h2 className="mt-1 font-display text-3xl md:text-4xl">
                Filter by capability
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["All", ...groupOrder] as const).map((g) => {
                const active = filter === g;
                return (
                  <button
                    key={g}
                    onClick={() => setFilter(g)}
                    className={`rounded-full border px-4 py-2 text-sm transition-all ${
                      active
                        ? "border-transparent bg-foreground text-background shadow-md"
                        : "border-border bg-background text-foreground/80 hover:border-foreground/40"
                    }`}
                  >
                    {g}
                    <span className="ml-2 text-[10px] opacity-70">
                      {g === "All"
                        ? services.length
                        : services.filter((s) => s.group === g).length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s, i) => {
              const grad = groupGradient[s.group];
              const Icon = groupIcon[s.group];
              return (
                <Link
                  key={s.slug}
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-background transition-all duration-500 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-2xl"
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  {/* Always-visible service image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream">
                    <img
                      src={serviceImage[s.slug]}
                      alt={s.title}
                      loading="lazy"
                      width={1024}
                      height={640}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    {/* Bottom fade for legibility */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-background/95 via-background/40 to-transparent" />
                    {/* Category chip */}
                    <span
                      className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white shadow-md"
                      style={{ background: grad }}
                    >
                      <Icon className="h-3 w-3" />
                      {s.group}
                    </span>
                    {/* Floating icon badge (bottom-left, overlaps into body) */}
                    <div
                      className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded-2xl text-white shadow-lg ring-4 ring-background"
                      style={{ background: grad }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 pt-5">
                    <h3 className="font-display text-xl leading-tight">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {s.short}
                    </p>

                    {/* Deliverables preview */}
                    <ul className="mt-4 space-y-1.5">
                      {s.deliverables.slice(0, 3).map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2 text-xs text-foreground/70"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                    <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4">
                      <span className="text-xs font-medium text-foreground/60 transition-colors group-hover:text-foreground">
                        Explore service
                      </span>
                      <span
                        className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-border text-foreground transition-all group-hover:border-transparent group-hover:text-white"
                      >
                        <span
                          aria-hidden
                          className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                          style={{ background: grad }}
                        />
                        <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>

              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== GROUP DETAIL SECTIONS ===================== */}
      {groupOrder.map((g, gi) => {
        const list = services.filter((s) => s.group === g);
        if (list.length === 0) return null;
        const img = groupImage[g];
        const grad = groupGradient[g];
        const Icon = groupIcon[g];
        const flip = gi % 2 === 1;
        return (
          <section
            key={g}
            id={`group-${g.toLowerCase()}`}
            className={`border-t border-border py-20 ${flip ? "bg-cream" : ""}`}
          >
            <div className="mx-auto max-w-[1440px] px-6 md:px-10">
              <div
                className={`grid gap-10 md:grid-cols-[1fr_1.5fr] md:items-center ${
                  flip ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative">
                  <div
                    className="absolute -inset-6 -z-10 blob opacity-70"
                    style={{ background: grad }}
                  />
                  <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-border shadow-xl">
                    <img
                      src={img}
                      alt={`${g} services`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div
                      className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white shadow-md"
                      style={{ background: grad }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {g}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="mb-6 flex items-baseline gap-4">
                    <span
                      className="font-display text-6xl tracking-tight"
                      style={{
                        background: grad,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      0{gi + 1}
                    </span>
                    <div className="h-px flex-1 bg-border" />
                    <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {String(list.length).padStart(2, "0")} services
                    </span>
                  </div>
                  <p className="mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                    {groupIntro[g]}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {list.map((s) => (
                      <Link
                        key={s.slug}
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        className="group relative flex items-start justify-between gap-3 overflow-hidden rounded-2xl border border-border bg-background p-5 transition-all hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lg"
                      >
                        <div className="min-w-0">
                          <h3 className="font-display text-lg leading-tight">
                            {s.title}
                          </h3>
                          <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2">
                            {s.short}
                          </p>
                        </div>
                        <span className="relative grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full border border-border text-foreground transition-all group-hover:border-transparent group-hover:text-white">
                          <span
                            aria-hidden
                            className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                            style={{ background: grad }}
                          />
                          <ArrowUpRight className="relative h-4 w-4" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ===================== PROCESS RIBBON ===================== */}
      <section className="border-t border-border bg-ink py-20 text-background">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="mb-12 max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-primary">
              How we work
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              A rhythm built for <em className="text-gradient">momentum</em>.
            </h2>
            <p className="mt-4 text-sm text-background/70">
              Four repeatable stages that turn ambition into shipped work — every
              engagement, every sprint.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-3xl bg-background/10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.n}
                  className="group relative bg-ink p-8 transition-colors hover:bg-background/[0.04]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-display text-xs tracking-[0.24em] text-primary">
                      {p.n}
                    </span>
                    <Icon className="h-5 w-5 text-background/50 transition-colors group-hover:text-primary" />
                  </div>
                  <h3 className="font-display text-2xl">{p.t}</h3>
                  <p className="mt-2 text-sm text-background/60">{p.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== CTA ===================== */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-cream px-8 py-16 md:px-16 md:py-24">
            <div className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 glow-orange opacity-60" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-96 w-96 glow-violet opacity-40" />
            <div className="relative grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-center">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  Ready when you are
                </p>
                <h2 className="mt-3 font-display text-4xl leading-[1.05] md:text-6xl">
                  Let's build something
                  <br />
                  <em className="text-gradient">worth remembering.</em>
                </h2>
                <p className="mt-5 max-w-xl text-base text-muted-foreground">
                  Tell us where you're stuck. We'll respond within 24 hours with a
                  first read on the problem and how we'd tackle it.
                </p>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-medium text-primary-foreground shadow-xl"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.70 0.19 42), oklch(0.62 0.20 20))",
                  }}
                >
                  Start a project
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-7 py-4 text-sm font-medium hover:border-foreground/40"
                >
                  See our work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
