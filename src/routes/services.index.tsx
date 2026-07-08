import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services, type Service } from "@/data/services";
import { groupImage, groupGradient } from "@/data/serviceImages";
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

const groupOrder: Service["group"][] = ["Strategy", "Creative", "Growth", "Web", "Reach"];

const groupIntro: Record<Service["group"], string> = {
  Strategy: "Decisions before assets — market maps, positioning, and 90-day plans.",
  Creative: "Design, video, brand — the craft that carries the story on every surface.",
  Growth: "SEO, AEO, performance marketing, marketplaces — compounding, measurable growth.",
  Web: "Websites and stores built to sell — fast, on-brand, easy to run.",
  Reach: "PR, influencer, podcast, social — earned attention where your buyers already are.",
};

function ServicesPage() {
  return (
    <div>
      <section className="relative overflow-hidden pt-10 pb-16 md:pt-20">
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
            intro="At Jahirat Bazi, we deliver strategic digital marketing solutions tailored to help small, medium and large businesses build a stronger online presence, attract the right audience, and achieve sustainable growth."
          />
        </div>
      </section>

      {groupOrder.map((g, gi) => {
        const list = services.filter((s) => s.group === g);
        if (list.length === 0) return null;
        const img = groupImage[g];
        const grad = groupGradient[g];
        return (
          <section
            key={g}
            className={`border-t border-border py-16 ${gi % 2 === 1 ? "bg-cream" : ""}`}
          >
            <div className="mx-auto max-w-[1440px] px-6 md:px-10">
              <div className="grid gap-8 md:grid-cols-[1fr_1.5fr]">
                <div className="relative">
                  <div
                    className="absolute -inset-3 -z-10 blob opacity-70"
                    style={{ background: grad }}
                  />
                  <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-border shadow-xl">
                    <img
                      src={img}
                      alt={`${g} services`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="absolute bottom-4 left-4 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-white shadow-md"
                      style={{ background: grad }}
                    >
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
                    <span className="text-xs text-muted-foreground">
                      {String(list.length).padStart(2, "0")} services
                    </span>
                  </div>
                  <p className="mb-6 max-w-lg text-lg text-muted-foreground">
                    {groupIntro[g]}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {list.map((s) => (
                      <Link
                        key={s.slug}
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        className="group relative flex items-start justify-between gap-3 rounded-2xl border border-border bg-background p-5 transition-all hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lg"
                      >
                        <div>
                          <h3 className="font-display text-xl leading-tight">
                            {s.title}
                          </h3>
                          <p className="mt-1.5 text-xs text-muted-foreground">
                            {s.short}
                          </p>
                        </div>
                        <span
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-foreground transition-all group-hover:border-transparent group-hover:text-white"
                          style={{ background: `linear-gradient(transparent, transparent)` }}
                        >
                          <span
                            aria-hidden
                            className="absolute inset-0 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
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
    </div>
  );
}
