import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { services, type Service } from "@/data/services";
import { groupImage, groupGradient } from "@/data/serviceImages";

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

function ServiceDetail() {
  const { service } = Route.useLoaderData() as { service: Service };
  const idx = services.findIndex((s) => s.slug === service.slug);
  const next = services[(idx + 1) % services.length];
  const img = groupImage[service.group];
  const grad = groupGradient[service.group];

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 -right-20 h-[500px] w-[500px] glow-orange opacity-70" />
        <div className="pointer-events-none absolute top-40 -left-20 h-96 w-96 glow-violet opacity-50" />
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-24">
          <Link
            to="/services"
            className="text-xs uppercase tracking-[0.24em] text-muted-foreground hover:text-foreground"
          >
            ← All services
          </Link>
          <div className="mt-6 grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div className="fade-up">
              <div
                className="mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-white"
                style={{ background: grad }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                {service.group}
              </div>
              <h1 className="font-display text-5xl leading-[0.98] tracking-tight md:text-7xl">
                {service.title}
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                {service.intent}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                  style={{ background: grad }}
                >
                  Brief us
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm hover:border-foreground/40"
                >
                  See related work
                </Link>
              </div>
            </div>
            <div className="relative">
              <div
                className="absolute -inset-4 -z-10 blob opacity-60"
                style={{ background: grad }}
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border shadow-2xl grain">
                <img
                  src={img}
                  alt={`${service.title} visual`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 md:grid-cols-[1fr_1.4fr] md:px-10">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-primary">
              What you get
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Every engagement, opinionated by default.
            </h2>
          </div>
          <ul className="grid gap-4 md:grid-cols-2">
            {service.deliverables.map((d: string) => (
              <li
                key={d}
                className="group flex items-start gap-3 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-foreground/30"
              >
                <span
                  className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white"
                  style={{ background: grad }}
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-cream py-16">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <p className="text-xs uppercase tracking-[0.24em] text-primary">FAQ</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl">
            Things founders usually ask.
          </h2>
          <div className="mt-8 divide-y divide-border rounded-3xl border border-border bg-background">
            {service.faqs.map((f: { q: string; a: string }) => (
              <details key={f.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between font-display text-xl">
                  {f.q}
                  <span className="text-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-6 md:px-10">
          <p className="font-display text-3xl md:text-4xl">
            Next service · <em className="text-primary">{next.title}</em>
          </p>
          <Link
            to="/services/$slug"
            params={{ slug: next.slug }}
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm text-background"
          >
            Continue
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
