import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { LogoMark } from "./Logo";

const links: ReadonlyArray<{ to: string; label: string; exact?: boolean }> = [
  { to: "/", label: "Home", exact: true },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/reels", label: "Reels" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (to: string, exact?: boolean) =>
    exact ? pathname === to : pathname === to || pathname.startsWith(to + "/");

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 transition-all duration-500 md:max-w-[1400px] md:grid-cols-[auto_1fr_auto] md:px-6 ${
          scrolled ? "py-2" : "py-3 md:py-4"
        }`}
      >
        {/* Logo */}
        <Link
          to="/"
          aria-label="JahiratBazi home"
          className={`group flex min-w-0 shrink-0 items-center gap-2.5 rounded-full border pl-1.5 pr-3 py-1.5 transition-all duration-500 md:pr-4 ${
            scrolled
              ? "border-border bg-background/80 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)]"
              : "border-transparent"
          }`}
        >
          <LogoMark className="h-11 w-11 shrink-0 transition-transform duration-500 group-hover:rotate-[8deg] md:h-12 md:w-12" />
          <div className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-[20px] font-bold tracking-tight md:text-[24px]">
              Jahirat<span className="text-gradient">Bazi</span>
            </span>
            <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:block">
              Digital Marketing · Since 2019
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav
          className={`hidden justify-self-center rounded-full border p-1.5 backdrop-blur-xl transition-all duration-500 md:flex md:items-center md:gap-1 ${
            scrolled
              ? "border-border bg-background/80 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)]"
              : "border-border/60 bg-background/50"
          }`}
        >
          {links.map((l) => {
            const active = isActive(l.to, l.exact);
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  active
                    ? "bg-gold text-gold-foreground shadow-[0_6px_20px_-8px_color-mix(in_oklab,var(--gold)_80%,transparent)]"
                    : "text-foreground/75 hover:bg-cream hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        {/* Right controls */}
        <div className="flex shrink-0 items-center gap-2 justify-self-end">
          <Link
            to="/contact"
            className={`group hidden items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground md:inline-flex ${
              scrolled
                ? "shadow-[0_8px_30px_-8px_color-mix(in_oklab,var(--primary)_60%,transparent)]"
                : ""
            }`}
            style={{
              background:
                "linear-gradient(135deg, oklch(0.70 0.19 42), oklch(0.62 0.20 20))",
            }}
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="rounded-full border border-border bg-background/80 p-2.5 backdrop-blur-xl md:hidden"
            onClick={() => setOpen((s) => !s)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div
          onClick={() => setOpen(false)}
          className={`fixed inset-0 top-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* Panel */}
        <div
          id="mobile-menu"
          className={`relative mx-4 origin-top rounded-3xl border border-border bg-background/95 p-3 shadow-2xl backdrop-blur-xl transition-all duration-300 ${
            open
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2 opacity-0"
          }`}
        >
          <nav className="flex flex-col">
            {links.map((l) => {
              const active = isActive(l.to, l.exact);
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                    active
                      ? "bg-gold text-gold-foreground"
                      : "text-foreground/85 hover:bg-cream"
                  }`}
                >
                  <span>{l.label}</span>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-opacity ${
                      active ? "opacity-100" : "opacity-40"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-primary-foreground"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.70 0.19 42), oklch(0.62 0.20 20))",
            }}
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
