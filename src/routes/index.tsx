import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

import hero from "@/assets/hero-collage.jpg";
import { services } from "@/data/services";
import { reels } from "@/data/reels";
import { testimonials } from "@/data/testimonials";
import { Marquee } from "@/components/site/Marquee";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PortfolioGallery } from "@/components/site/PortfolioGallery";
import { ReelsStrip } from "@/components/site/Reels";

export const Route = createFileRoute("/")({
  component: Home,
});

const pillars = [
  { n: "01", t: "Get more leads", d: "Reach the right audience at the right time with strategies built to convert — not just attract clicks." },
  { n: "02", t: "Make more sales", d: "Boost ROI with targeted campaigns that turn browsers into loyal customers." },
  { n: "03", t: "Build brand awareness", d: "Create a distinct digital presence that makes your brand impossible to ignore." },
  { n: "04", t: "Upskill your team", d: "Empower your internal marketing team with the latest tools and growth insights." },
];

const stats = [
  { k: "180+", v: "Campaigns shipped" },
  { k: "3.4x", v: "Median paid ROAS" },
  { k: "60+", v: "Brands served" },
  { k: "12M+", v: "Organic reel views" },
];

const process = [
  { n: "01", t: "Discover", d: "Audit, interviews, and market map." },
  { n: "02", t: "Strategize", d: "Positioning, funnel, and 90-day plan." },
  { n: "03", t: "Create", d: "Design, video, copy, and campaigns." },
  { n: "04", t: "Optimize", d: "Weekly reviews. Monthly compounding." },
];

const featured = services.slice(0, 6);

function Home() {
  return (
    <div className="overflow-x-clip">
      {/* HERO */}
      <section className="relative">
        <div className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] glow-orange" />
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-16 md:grid-cols-[1.15fr_1fr] md:gap-14 md:px-10 md:py-24">
          <div className="fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              24/7 dedicated support · Pune, India
            </div>
            <h1 className="font-display text-[13vw] leading-[0.9] tracking-[-0.03em] md:text-[6.5rem]">
              Marketing that <em className="text-primary">earns</em>
              <br />
              attention.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Strategy, creative, SEO, performance and reels — under one roof.
              We build systems that grow with the numbers you actually put in a P&L.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-medium hover:border-foreground/40"
              >
                See our work
              </Link>
            </div>

            <div className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6">
              {stats.slice(0, 3).map((s) => (
                <div key={s.k}>
                  <p className="font-display text-3xl text-foreground">{s.k}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-cream grain">
              <img
                src={hero}
                alt="Editorial marketing collage"
                width={1600}
                height={1200}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden max-w-[240px] rotate-[-4deg] rounded-2xl border border-border bg-background p-4 shadow-xl md:block">
              <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Now booking
              </p>
              <p className="mt-1 font-display text-lg leading-tight">
                Q3 retainers open — 3 slots left.
              </p>
            </div>
            <div className="absolute -right-4 top-6 hidden rotate-3 rounded-2xl border border-border bg-primary px-4 py-3 text-primary-foreground shadow-xl md:block">
              <p className="font-display text-lg italic">Since 2019.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-border bg-cream py-7">
        <Marquee
          items={[
            "Strategy",
            "Performance Marketing",
            "SEO",
            "Reels",
            "Websites",
            "Brand Design",
            "PR",
            "Influencer",
          ]}
        />
      </section>

      {/* PILLARS */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 md:px-10">
        <SectionHeading
          eyebrow="How we help you grow"
          title={
            <>
              Four pillars.
              <br />
              <em className="text-primary">One playbook.</em>
            </>
          }
          intro="Every engagement anchors on the outcomes that move a business — not the vanity metrics that dress a dashboard."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <div
              key={p.n}
              className="group relative flex flex-col justify-between bg-background p-8 transition-colors hover:bg-cream"
            >
              <p className="font-display text-6xl text-primary">{p.n}</p>
              <div className="mt-10">
                <h3 className="font-display text-2xl leading-tight">{p.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              </div>
              <ArrowUpRight className="absolute right-6 top-6 h-5 w-5 text-foreground/40 transition-all group-hover:right-5 group-hover:top-5 group-hover:text-primary" />
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="border-t border-border bg-cream py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Services"
              title={
                <>
                  A 16-service <em className="text-primary">studio</em>,
                  <br />
                  built for compounding.
                </>
              }
            />
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm font-medium"
            >
              View all 16 services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-6">
            {featured.map((s, i) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-background p-7 transition-all hover:-translate-y-1 hover:border-foreground/30 ${
                  i === 0 ? "md:col-span-3" : i === 3 ? "md:col-span-3" : "md:col-span-2"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span>{s.group}</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-border text-foreground transition-all group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-16">
                  <h3 className="font-display text-3xl leading-tight md:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                    {s.short}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO TEASER */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Our portfolio of impactful solutions"
            title={
              <>
                Great marketing is about
                <br />
                <em className="text-primary">measurable</em> results.
              </>
            }
            intro="A portfolio across industries — from business strategy and social campaigns to digital solutions and creative design. Every project reflects a bias toward innovation, taste, and ROI."
          />
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 text-sm font-medium"
          >
            Explore all work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-12">
          <PortfolioGallery limit={6} />
        </div>
      </section>

      {/* REELS STRIP */}
      <section className="border-y border-border bg-ink py-20 text-paper">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <div className="mb-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-paper/70">
                <span className="h-px w-8 bg-primary" />
                Instagram video gallery
              </div>
              <h2 className="font-display text-4xl leading-[0.98] md:text-6xl">
                Reels that <em className="text-primary">travel</em>.
              </h2>
              <p className="mt-4 max-w-md text-paper/80">
                Original short-form video for brands, creators, and cultural
                moments. Tap any tile to watch on Instagram.
              </p>
            </div>
            <Link
              to="/reels"
              className="group inline-flex items-center gap-2 rounded-full border border-paper/30 px-5 py-3 text-sm text-paper hover:border-paper"
            >
              Open the gallery
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mt-10">
            <ReelsStrip reels={reels} />
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 md:px-10">
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              A repeatable process,
              <br />
              <em className="text-primary">not</em> a black box.
            </>
          }
        />
        <div className="mt-14 grid gap-6 md:grid-cols-4">
          {process.map((p) => (
            <div key={p.n} className="border-t border-border pt-6">
              <p className="text-xs uppercase tracking-[0.22em] text-primary">
                {p.n}
              </p>
              <p className="mt-2 font-display text-2xl leading-tight">{p.t}</p>
              <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border bg-cream py-16">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-8 px-6 md:grid-cols-4 md:px-10">
          {stats.map((s) => (
            <div key={s.k}>
              <p className="font-display text-5xl md:text-6xl">{s.k}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 md:px-10">
        <SectionHeading
          eyebrow="What partners say"
          title={
            <>
              Kind words from
              <br />
              <em className="text-primary">stubborn</em> founders.
            </>
          }
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t.author}
              className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8"
            >
              <blockquote className="font-display text-2xl leading-snug md:text-3xl">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-primary font-display text-primary-foreground">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium">{t.author}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA BAND */}
      <section className="relative overflow-hidden border-t border-border bg-ink py-24 text-paper">
        <div className="pointer-events-none absolute -bottom-40 left-1/2 h-96 w-[80%] -translate-x-1/2 glow-orange opacity-70" />
        <div className="relative mx-auto max-w-[1440px] px-6 text-center md:px-10">
          <h2 className="mx-auto max-w-4xl font-display text-5xl leading-[0.98] md:text-8xl">
            Let's build your <em className="text-primary">next</em> campaign.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-paper/70">
            Tell us where you are and where you'd like to be. We'll draft the map.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Start a project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="mailto:hello@jahiratbazi.com"
              className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-4 text-sm font-medium hover:border-paper"
            >
              hello@jahiratbazi.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
