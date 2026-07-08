import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { LogoMark } from "./Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/reels", label: "Reels" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 transition-all duration-500 md:px-6 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        <Link
          to="/"
          className={`group flex items-center gap-2.5 rounded-full border pl-1.5 pr-4 py-1.5 transition-all duration-500 ${
            scrolled
              ? "border-border bg-background/80 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)]"
              : "border-transparent"
          }`}
        >
          <LogoMark className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[8deg]" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-[17px] font-semibold tracking-tight">
              Jahirat<span className="text-primary">Bazi</span>
            </span>
            <span className="mt-0.5 text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
              Digital · Since 2019
            </span>
          </div>
        </Link>

        <nav
          className={`hidden items-center gap-1 rounded-full border p-1.5 backdrop-blur-xl transition-all duration-500 md:flex ${
            scrolled
              ? "border-border bg-background/80 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)]"
              : "border-border/60 bg-background/50"
          }`}
        >
          {links.slice(1).map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full px-4 py-2 text-sm text-foreground/75 transition-all hover:bg-cream hover:text-foreground"
              activeProps={{
                className:
                  "rounded-full px-4 py-2 text-sm bg-foreground text-background",
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className={`group hidden items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground md:inline-flex ${
              scrolled ? "shadow-[0_8px_30px_-8px_color-mix(in_oklab,var(--primary)_60%,transparent)]" : ""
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
            aria-label="Toggle menu"
            className="rounded-full border border-border bg-background/80 p-2.5 backdrop-blur-xl md:hidden"
            onClick={() => setOpen((s) => !s)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="mx-4 mb-4 rounded-3xl border border-border bg-background/95 p-4 shadow-2xl backdrop-blur-xl">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="block border-b border-border/60 py-3 text-base last:border-none"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background"
            >
              Start a project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
