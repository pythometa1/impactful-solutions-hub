import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Sparkles,
  TrendingUp,
  Layout,
  Megaphone,
  Search,
  PenTool,
  Rocket,
  BarChart3,
  Clock,
  Users,
  Award,
} from "lucide-react";
import { services, type Service } from "@/data/services";
import { groupGradient } from "@/data/serviceImages";
import { serviceImage } from "@/data/serviceCardImages";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Service not found — Jahirat Bazi" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { service } = loaderData;
    const title = `${service.title} — Jahirat Bazi`;
    return {
      meta: [
        { title },
        { name: "description", content: service.short },
        { property: "og:title", content: title },
        { property: "og:description", content: service.short },
        { property: "og:image", content: serviceImage[service.slug] },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-32 text-center">
      <h1 className="font-display text-4xl">Service not found</h1>
      <p className="mt-3 text-muted-foreground">
        That service isn't part of our current lineup.
      </p>
      <Link
        to="/services"
        className="mt-6 inline-flex rounded-full bg-foreground px-5 py-3 text-sm text-background"
      >
        See all services
      </Link>
    </div>
  ),
  component: ServiceDetail,
});

const groupIcon: Record<Service["group"], React.ComponentType<{ className?: string }>> = {
  Strategy: Compass,
  Creative: Sparkles,
  Growth: TrendingUp,
  Web: Layout,
  Reach: Megaphone,
};

const processSteps = [
  {
    n: "01",
    t: "Discover",
    d: "Kick-off, audit and problem framing. We map what's working, what's leaking and where the biggest lift lives.",
    icon: Search,
  },
  {
    n: "02",
    t: "Design",
    d: "Turn insights into a plan. Positioning, creative direction, channel mix and a measurable roadmap.",
    icon: PenTool,
  },
  {
    n: "03",
    t: "Deploy",
    d: "Ship into market with a weekly cadence. Copy, creative, tracking and QA — done together, not in silos.",
    icon: Rocket,
  },
  {
    n: "04",
    t: "Compound",
    d: "Review results, kill what's not working, double down on what is. Growth becomes a rhythm, not a scramble.",
    icon: BarChart3,
  },
];

function ServiceDetail() {
  const { service } = Route.useLoaderData() as { service: Service };
  const idx = services.findIndex((s) => s.slug === service.slug);
  const next = services[(idx + 1) % services.length];
  const img = serviceImage[service.slug];
  const grad = groupGradient[service.group];
  const Icon = groupIcon[service.group];

  const related = services
    .filter((s) => s.group === service.group && s.slug !== service.slug)
    .slice(0, 3);

  return (
    <div>
      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 -right-20 h-[500px] w-[500px] glow-orange opacity-70" />
        <div className="pointer-events-none absolute top-40 -left-20 h-96 w-96 glow-violet opacity-50" />
        <div className="mx-auto max-w-[1440px] px-6 py-14 md:px-10 md:py-20">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted-foreground"
          >
            <Link to="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-foreground">Services</Link>
            <span>/</span>
            <span className="text-foreground/80">{service.group}</span>
          </nav>

          <div className="mt-8 grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-center">
            <div className="fade-up">
              <div
                className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white shadow-md"
                style={{ background: grad }}
              >
                <Icon className="h-3.5 w-3.5" />
                {service.group}
              </div>
              <h1 className="font-display text-5xl leading-[0.98] tracking-tight md:text-7xl">
                {service.title}
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                {service.intent}
              </p>

              {/* Quick facts */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
                <QuickFact icon={Clock} k="3–5 wks" l="Typical sprint" />
                <QuickFact icon={Users} k="Senior team" l="No handoffs" />
                <QuickFact icon={Award} k="Fixed scope" l="No surprises" />
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-white shadow-xl transition-transform hover:-translate-y-0.5"
                  style={{ background: grad }}
                >
                  Brief us on {service.title}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm hover:border-foreground/40"
                >
                  See related work
                </Link>
              </div>
            </div>

            <div className="relative">
              <div
                className="absolute -inset-6 -z-10 blob opacity-60"
                style={{ background: grad }}
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-border shadow-2xl grain">
                <img
                  src={img}
                  alt={`${service.title} visual`}
                  loading="eager"
                  width={1024}
                  height={1280}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/40 to-transparent" />
                <div
                  className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white shadow-lg"
                  style={{ background: grad }}
                >
                  <Icon className="h-3 w-3" />
                  {service.group} · Signature service
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== DELIVERABLES ===================== */}
      <section className="border-t border-border bg-cream/50 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 md:grid-cols-[1fr_1.4fr] md:px-10">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-primary">
              What you get
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl leading-[1.05]">
              Every engagement, <em className="text-gradient">opinionated</em> by default.
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              A concrete deliverables list — signed off before we start, so
              there's no scope drift and no vague hand-waving.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {service.deliverables.map((d, i) => (
              <li
                key={d}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-background p-6 transition-all hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lg"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity group-hover:opacity-70"
                  style={{ background: grad }}
                />
                <div className="relative flex items-start gap-3">
                  <span
                    className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white shadow-md"
                    style={{ background: grad }}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-medium leading-relaxed">{d}</span>
                </div>
                <span className="mt-6 font-display text-4xl tracking-tight text-muted-foreground/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===================== PROCESS ===================== */}
      <section className="border-t border-border bg-ink py-16 text-background md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="mb-12 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-primary">
                How we work
              </p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">
                Four steps from <em className="text-gradient">brief</em> to
                <br />
                <em className="text-gradient">business impact</em>.
              </h2>
            </div>
            <p className="text-sm text-background/70">
              The same rhythm powers every engagement — whether it's a 4-week
              sprint or a year-long retainer. Discover, design, deploy, compound.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-3xl bg-background/10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((p) => {
              const PIcon = p.icon;
              return (
                <div
                  key={p.n}
                  className="group relative bg-ink p-8 transition-colors hover:bg-background/[0.04]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-display text-xs tracking-[0.24em] text-primary">
                      {p.n}
                    </span>
                    <span
                      className="grid h-9 w-9 place-items-center rounded-full text-white transition-transform group-hover:scale-110"
                      style={{ background: grad }}
                    >
                      <PIcon className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="font-display text-2xl">{p.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-background/70">
                    {p.d}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== VISUAL COLLAGE / WHY US ===================== */}
      <section className="border-t border-border py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-center">
            {/* Collage */}
            <div className="relative">
              <div className="grid grid-cols-6 grid-rows-6 gap-3 md:gap-4">
                <div className="col-span-4 row-span-4 overflow-hidden rounded-3xl border border-border shadow-xl">
                  <img
                    src={img}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div
                  className="col-span-2 row-span-3 col-start-5 grid place-items-center overflow-hidden rounded-3xl p-6 text-white shadow-xl"
                  style={{ background: grad }}
                >
                  <div className="text-center">
                    <div className="font-display text-5xl leading-none">
                      {String(service.deliverables.length).padStart(2, "0")}
                    </div>
                    <div className="mt-2 text-[10px] uppercase tracking-[0.22em] opacity-90">
                      Deliverables
                    </div>
                  </div>
                </div>
                <div className="col-span-2 row-span-3 col-start-5 row-start-4 overflow-hidden rounded-3xl border border-border bg-cream p-6">
                  <Icon className="h-6 w-6 text-primary" />
                  <p className="mt-3 font-display text-xl leading-tight">
                    {service.group} discipline
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Part of our {service.group.toLowerCase()} practice.
                  </p>
                </div>
                <div className="col-span-4 col-start-1 row-start-5 row-span-2 overflow-hidden rounded-3xl border border-border bg-background p-6">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    In one line
                  </p>
                  <p className="mt-2 font-display text-2xl leading-tight">
                    {service.short}
                  </p>
                </div>
              </div>
            </div>

            {/* Why us */}
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-primary">
                Why brands pick us
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[1.05] md:text-5xl">
                Craft, cadence and <em className="text-gradient">candour</em>.
              </h2>
              <div className="mt-8 space-y-6">
                {[
                  {
                    t: "Senior teams, not junior hand-offs",
                    d: "The person you pitch is the person who ships. No account-manager telephone game.",
                  },
                  {
                    t: "Fixed scope, weekly rituals",
                    d: "You know what's being built, by when, and what a good week looks like — before we start.",
                  },
                  {
                    t: "Numbers over vibes",
                    d: "Every campaign ladders to a metric your CFO already cares about.",
                  },
                ].map((p) => (
                  <div key={p.t} className="flex gap-4">
                    <span
                      className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-xl text-white shadow-md"
                      style={{ background: grad }}
                    >
                      <Check className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg">{p.t}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section className="border-t border-border bg-cream py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <p className="text-xs uppercase tracking-[0.24em] text-primary">FAQ</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl">
            Things founders usually ask.
          </h2>
          <div className="mt-8 divide-y divide-border rounded-3xl border border-border bg-background">
            {service.faqs.map((f) => (
              <details key={f.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl">
                  {f.q}
                  <span className="text-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== RELATED SERVICES ===================== */}
      {related.length > 0 && (
        <section className="border-t border-border py-16 md:py-20">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-primary">
                  Pair it with
                </p>
                <h2 className="mt-3 font-display text-3xl md:text-4xl">
                  More {service.group.toLowerCase()} services
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm hover:border-foreground/40"
              >
                All services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s) => (
                <Link
                  key={s.slug}
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group relative overflow-hidden rounded-3xl border border-border bg-background transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={serviceImage[s.slug]}
                      alt={s.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg">{s.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {s.short}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===================== CTA / NEXT ===================== */}
      <section className="border-t border-border py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-ink px-8 py-16 text-background md:px-16 md:py-20">
            <div
              className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full opacity-40 blur-3xl"
              style={{ background: grad }}
            />
            <div className="relative grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-primary">
                  Ready to start?
                </p>
                <h2 className="mt-3 font-display text-4xl leading-[1.05] md:text-6xl">
                  Let's ship your {service.title.toLowerCase()}
                  <br />
                  <em className="text-gradient">the right way</em>.
                </h2>
                <p className="mt-5 max-w-xl text-sm text-background/70">
                  Tell us your goal in a few lines. We'll respond within 24 hours
                  with a first read and how we'd structure the engagement.
                </p>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-medium text-white shadow-xl"
                  style={{ background: grad }}
                >
                  Brief us
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/services/$slug"
                  params={{ slug: next.slug }}
                  className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/5 px-7 py-4 text-sm hover:bg-background/10"
                >
                  Next: {next.title}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function QuickFact({
  icon: I,
  k,
  l,
}: {
  icon: React.ComponentType<{ className?: string }>;
  k: string;
  l: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <I className="h-4 w-4 text-primary" />
      <div className="font-display text-lg leading-none">{k}</div>
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        {l}
      </div>
    </div>
  );
}
