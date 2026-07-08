import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Jahirat Bazi" },
      {
        name: "description",
        content:
          "Jahirat Bazi is a digital marketing agency in Pune. We combine strategy, creative and performance under one roof.",
      },
      { property: "og:title", content: "About — Jahirat Bazi" },
      {
        property: "og:description",
        content:
          "A Pune-based digital marketing studio combining strategy, creative and performance under one roof.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  { t: "Taste as a discipline", d: "We treat aesthetics like data — measurable, opinionated, worth defending." },
  { t: "Rigor over theatre", d: "Every recommendation traces back to a metric that shows up in a monthly review." },
  { t: "Small teams, senior work", d: "Every account has a strategist. No junior babysitting the biggest lever in your business." },
  { t: "Long games", d: "SEO, brand, community — we plan for months 12 and 24, not just launch week." },
];

function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-[1440px] px-6 pt-10 pb-16 md:px-10 md:pt-20">
        <SectionHeading
          eyebrow="About the studio"
          title={
            <>
              A Pune studio for brands
              <br />
              that want to <em className="text-primary">compound</em>.
            </>
          }
          intro="Jahirat Bazi is a full-service digital marketing agency working with founders, category leaders and challenger brands across India. We combine strategy, creative and performance under one roof so the same team designs the plan, ships the work and reports the numbers."
        />
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-6 pb-16 md:grid-cols-3 md:px-10">
        {[
          { k: "2019", v: "Founded in Pune" },
          { k: "18", v: "Full-time strategists, designers, editors and marketers" },
          { k: "60+", v: "Brands served across India and the diaspora" },
        ].map((s) => (
          <div key={s.k} className="border-t border-border pt-5">
            <p className="font-display text-5xl">{s.k}</p>
            <p className="mt-3 text-sm text-muted-foreground">{s.v}</p>
          </div>
        ))}
      </section>

      <section className="border-t border-border bg-cream py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <SectionHeading
            eyebrow="What we believe"
            title={
              <>
                Four things we
                <br />
                <em className="text-primary">refuse</em> to compromise.
              </>
            }
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {values.map((v, i) => (
              <div
                key={v.t}
                className="flex gap-6 rounded-3xl border border-border bg-background p-8"
              >
                <span className="font-display text-4xl text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-2xl">{v.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
