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
              <FooterLink key={s.slug} to="/services/$slug" params={{ slug: s.slug }}>
                {s.title}
              </FooterLink>
            ))}
            <FooterLink to="/services">View all →</FooterLink>
          </FooterCol>

          <FooterCol title="Company">
            <FooterLink to="/about">About</FooterLink>
            <FooterLink to="/work">Work</FooterLink>
            <FooterLink to="/reels">Reels</FooterLink>
            <FooterLink to="/contact">Contact</FooterLink>
          </FooterCol>

          <FooterCol title="Elsewhere">
            <FooterExt href="https://www.instagram.com/">Instagram</FooterExt>
            <FooterExt href="https://www.linkedin.com/">LinkedIn</FooterExt>
            <FooterExt href="mailto:hello@jahiratbazi.com">hello@jahiratbazi.com</FooterExt>
            <span className="block text-sm text-muted-foreground">Pune, India</span>
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Jahirat Bazi. All rights reserved.</span>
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

function FooterLink({
  to,
  params,
  children,
}: {
  to: string;
  params?: Record<string, string>;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        // @ts-expect-error link params typing accepts dynamic strings
        to={to}
        // @ts-expect-error typed params
        params={params}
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
