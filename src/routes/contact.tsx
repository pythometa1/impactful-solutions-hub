import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { services } from "@/data/services";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — JahiratBazi" },
      {
        name: "description",
        content:
          "Tell us about your brand. We'll come back within one business day with a plan for a first conversation.",
      },
      { property: "og:title", content: "Contact — JahiratBazi" },
      {
        property: "og:description",
        content:
          "Brief the studio. We reply within one business day with a plan for a first conversation.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [service, setService] = useState<string>(services[0].title);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(
      `New project · ${data.get("name") || "Unnamed"} · ${service}`,
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nCompany: ${data.get(
        "company",
      )}\nService: ${service}\nBudget: ${data.get("budget")}\n\n${data.get("brief")}`,
    );
    window.location.href = `mailto:aikahoaikajahirat@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div>
      <section className="mx-auto max-w-[1440px] px-6 pt-10 pb-10 md:px-10 md:pt-20">
        <SectionHeading
          eyebrow="Start a project"
          title={
            <>
              Tell us where you are,
              <br />
              we'll draft the <em className="text-primary">map</em>.
            </>
          }
          intro="Share a few lines about your brand and goals. We reply within one business day with a plan for a first conversation."
        />
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-6 pb-24 md:grid-cols-[1.4fr_1fr] md:px-10">
        <form
          onSubmit={onSubmit}
          className="grid gap-4 rounded-3xl border border-border bg-card p-6 md:p-10"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Your name" name="name" required />
            <Field label="Email" name="email" type="email" required />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Company" name="company" />
            <div className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Service you're interested in
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
              >
                {services.map((s) => (
                  <option key={s.slug}>{s.title}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              Monthly budget
            </label>
            <div className="flex flex-wrap gap-2">
              {["< ₹1L", "₹1–3L", "₹3–7L", "₹7L+"].map((b) => (
                <label key={b} className="cursor-pointer">
                  <input type="radio" name="budget" value={b} className="peer sr-only" />
                  <span className="rounded-full border border-border bg-background px-4 py-2 text-sm peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground">
                    {b}
                  </span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              Brief
            </label>
            <textarea
              name="brief"
              rows={6}
              required
              placeholder="Tell us what you're building, where you are today, and what a great outcome looks like."
              className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <button
              type="submit"
              className="group mt-2 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-4 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              Send brief
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </form>

        <aside className="flex flex-col gap-4">
          <InfoCard
            icon={<Phone className="h-4 w-4" />}
            label="Call us"
            value="+91 8605605686"
            href="tel:+918605605686"
          />
          <InfoCard
            icon={<Mail className="h-4 w-4" />}
            label="WhatsApp"
            value="+91 8605605686"
            href="https://wa.me/918605605686?text=Hi%20Jahiratbazi!%20I%20want%20to%20enquire%20about%20your%20services."
          />
          <InfoCard
            icon={<Mail className="h-4 w-4" />}
            label="Email"
            value="aikahoaikajahirat@gmail.com"
            href="mailto:aikahoaikajahirat@gmail.com"
          />
          <InfoCard
            icon={<MapPin className="h-4 w-4" />}
            label="Studio"
            value="Pune, Maharashtra, India"
          />
          <div className="rounded-3xl border border-border bg-cream p-6">
            <p className="font-display text-2xl leading-tight">
              We typically respond within 2 hours.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              No spam, ever. For urgent briefs, WhatsApp us on +91 8605605686.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
      />
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <>
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground">
          {icon}
        </span>
        {label}
      </div>
      <p className="mt-3 font-display text-xl">{value}</p>
    </>
  );
  return href ? (
    <a
      href={href}
      className="block rounded-3xl border border-border bg-card p-6 transition-colors hover:border-foreground/30"
    >
      {inner}
    </a>
  ) : (
    <div className="rounded-3xl border border-border bg-card p-6">{inner}</div>
  );
}
