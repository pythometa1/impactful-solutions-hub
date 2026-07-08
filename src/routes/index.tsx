import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

import hero from "@/assets/hero-collage.jpg";
import { services } from "@/data/services";
import { reels } from "@/data/reels";
import { testimonials } from "@/data/testimonials";
import { groupImage, groupGradient } from "@/data/serviceImages";
import { serviceImage } from "@/data/serviceCardImages";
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
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 -right-20 h-[560px] w-[560px] glow-orange float-slow" />
        <div className="pointer-events-none absolute top-40 -left-32 h-[420px] w-[420px] glow-violet float-slow" style={{ animationDelay: "-3s" }} />
        <div className="pointer-events-none absolute right-1/3 top-8 hidden h-24 w-24 blob md:block" style={{ background: "linear-gradient(135deg,#FF7A2E,#FF3D68)" }} />
        <div className="pointer-events-none absolute bottom-10 left-8 hidden h-20 w-20 blob md:block" style={{ background: "linear-gradient(135deg,#8A7CFF,#4FB6E6)", animationDelay: "-6s" }} />

        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 pt-8 pb-16 md:grid-cols-[1.15fr_1fr] md:gap-14 md:px-10 md:pt-16 md:pb-24">
          <div className="fade-up relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 backdrop-blur-md px-3 py-1.5 text-xs text-muted-foreground shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              24/7 dedicated support · Pune, India
            </div>
            <h1 className="font-display text-[13vw] leading-[0.9] tracking-[-0.03em] md:text-[6.8rem]">
              Marketing that <em className="text-gradient not-italic font-normal italic">earns</em>
              <br />
              attention.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Strategy, creative, SEO, performance and reels — under one roof.
              We build systems that grow the numbers you actually put in a P&L.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium text-white shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg, oklch(0.70 0.19 42), oklch(0.58 0.24 15) 60%, oklch(0.58 0.18 285))" }}
              >
                <Sparkles className="h-4 w-4" />
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 backdrop-blur px-6 py-3.5 text-sm font-medium hover:border-foreground/40"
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
            <div className="absolute -inset-6 -z-10 blob opacity-70" style={{ background: "linear-gradient(135deg,#FF7A2E,#FF3D68,#8A7CFF)" }} />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-cream grain shadow-2xl">
              <img
                src={hero}
                alt="Editorial marketing collage"
                width={1408}
                height={1712}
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
            <div className="absolute -right-4 top-6 hidden rotate-3 rounded-2xl px-4 py-3 text-white shadow-xl md:block" style={{ background: "linear-gradient(135deg,#FF5B2E,#C24BFF)" }}>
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
            {featured.map((s, i) => {
              const grad = groupGradient[s.group];
              const img = serviceImage[s.slug] ?? groupImage[s.group];
              const span = i === 0 ? "md:col-span-3" : i === 3 ? "md:col-span-3" : "md:col-span-2";
              return (
                <Link
                  key={s.slug}
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className={`group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-3xl border border-border bg-background p-7 transition-all hover:-translate-y-1 hover:shadow-2xl ${span}`}
                >
                  <img
                    src={img}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="absolute inset-0 h-full w-full scale-105 object-cover opacity-90 blur-[2px] transition-all duration-500 group-hover:opacity-100 group-hover:blur-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/55 to-background/20" />
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-70 blur-2xl transition-all duration-500 group-hover:scale-125 group-hover:opacity-90"
                    style={{ background: grad }}
                  />

                  <div className="relative flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    <span
                      className="rounded-full px-2.5 py-1 text-white"
                      style={{ background: grad }}
                    >
                      {s.group}
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background transition-all group-hover:border-transparent group-hover:text-white" style={{ background: "transparent" }}>
                      <span
                        aria-hidden
                        className="absolute inset-0 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
                        style={{ background: grad }}
                      />
                      <ArrowUpRight className="relative h-4 w-4" />
                    </span>
                  </div>
                  <div className="relative mt-16">
                    <h3 className="font-display text-3xl leading-tight md:text-4xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                      {s.short}
                    </p>
                  </div>
                </Link>
              );
            })}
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
