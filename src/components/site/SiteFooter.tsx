import { Link } from "@tanstack/react-router";
import { services } from "@/data/services";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-border bg-background">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[80%] -translate-x-1/2 glow-orange opacity-40" />
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl leading-[0.95] tracking-tight md:text-5xl">
              Let's build your <em className="text-primary">next</em> campaign.
            </p>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Full-service digital marketing out of Pune, India. Strategy, creative,
              growth — under one roof, one contact, one invoice.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm text-background transition-transform hover:-translate-y-0.5"
            >
              Start a project →
            </Link>
          </div>

          <FooterCol title="Services">
            {services.slice(0, 8).map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group inline-flex text-sm text-foreground/80 transition-colors hover:text-primary"
                >
                  <span className="border-b border-transparent group-hover:border-primary">
                    {s.title}
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/services"
                className="group inline-flex text-sm text-foreground/80 transition-colors hover:text-primary"
              >
                <span className="border-b border-transparent group-hover:border-primary">
                  View all →
                </span>
              </Link>
            </li>
          </FooterCol>

          <FooterCol title="Company">
            <SimpleLink to="/about">About</SimpleLink>
            <SimpleLink to="/work">Work</SimpleLink>
            <SimpleLink to="/reels">Reels</SimpleLink>
            <SimpleLink to="/contact">Contact</SimpleLink>
          </FooterCol>

          <FooterCol title="Elsewhere">
            <FooterExt href="https://wa.me/918605605686?text=Hi%20Jahiratbazi!%20I%20want%20to%20enquire%20about%20your%20services.">WhatsApp +91 8605605686</FooterExt>
            <FooterExt href="tel:+918605605686">Call +91 8605605686</FooterExt>
            <FooterExt href="mailto:aikahoaikajahirat@gmail.com">aikahoaikajahirat@gmail.com</FooterExt>
            <FooterExt href="https://www.instagram.com/">Instagram</FooterExt>
            <li className="text-sm text-muted-foreground">Pune, Maharashtra, India</li>
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} JahiratBazi. All rights reserved.</span>
          <span className="font-display italic">Marketing that earns attention.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-4 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        {title}
      </h4>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
}

function SimpleLink({
  to,
  children,
}: {
  to: "/about" | "/work" | "/reels" | "/contact" | "/services";
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        to={to}
        className="group inline-flex text-sm text-foreground/80 transition-colors hover:text-primary"
      >
        <span className="border-b border-transparent group-hover:border-primary">
          {children}
        </span>
      </Link>
    </li>
  );
}

function FooterExt({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="group inline-flex text-sm text-foreground/80 transition-colors hover:text-primary"
      >
        <span className="border-b border-transparent group-hover:border-primary">
          {children}
        </span>
      </a>
    </li>
  );
}
