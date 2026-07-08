import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services, type Service } from "@/data/services";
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

function ServicesPage() {
  return (
    <div>
      <section className="mx-auto max-w-[1440px] px-6 pt-10 pb-16 md:px-10 md:pt-20">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Strategic services designed to
              <br />
              <em className="text-primary">elevate</em> your brand.
            </>
          }
          intro="At Jahirat Bazi, we deliver strategic digital marketing solutions tailored to help small, medium and large businesses build a stronger online presence, attract the right audience, and achieve sustainable growth."
        />
      </section>

      {groupOrder.map((g) => {
        const list = services.filter((s) => s.group === g);
        if (list.length === 0) return null;
        return (
          <section
            key={g}
            className="border-t border-border py-14 first-of-type:border-t-0"
          >
            <div className="mx-auto max-w-[1440px] px-6 md:px-10">
              <div className="mb-8 flex items-baseline gap-4">
                <span className="text-xs uppercase tracking-[0.24em] text-primary">
                  {g}
                </span>
                <span className="h-px flex-1 bg-border" />
                <span className="text-xs text-muted-foreground">
                  {String(list.length).padStart(2, "0")} services
                </span>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {list.map((s) => (
                  <Link
                    key={s.slug}
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="group relative flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-foreground/30"
                  >
                    <div className="flex items-start justify-between">
                      <h3 className="font-display text-3xl leading-tight">
                        {s.title}
                      </h3>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">{s.short}</p>
                    <div className="mt-6 flex items-center gap-2 text-xs text-foreground/70">
                      <span className="h-px w-6 bg-primary" />
                      Learn more
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
