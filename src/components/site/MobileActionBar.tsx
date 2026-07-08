import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-3 z-50 px-3 md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2 rounded-2xl border border-border bg-card/95 p-2 shadow-xl backdrop-blur">
        <a
          href="https://wa.me/918605605686?text=Hi%20Jahiratbazi!%20I%20want%20to%20enquire%20about%20your%20services."
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          className="flex flex-1 flex-col items-center justify-center gap-1 rounded-xl bg-cream py-2 text-[10px] font-semibold uppercase tracking-wider text-foreground"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#25D366]/15 text-[#128C4B]">
            <MessageCircle className="h-4 w-4" />
          </span>
          WhatsApp
        </a>
        <Link
          to="/contact"
          aria-label="Book an inspection"
          className="flex flex-1 flex-col items-center justify-center gap-1 rounded-xl bg-cream py-2 text-[10px] font-semibold uppercase tracking-wider text-foreground"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-secondary/15 text-secondary">
            <CalendarCheck className="h-4 w-4" />
          </span>
          Enquire
        </Link>
        <a
          href="tel:+918605605686"
          aria-label="Call now"
          className="flex flex-[1.4] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FFB547] to-[#FF7A2E] px-3 py-3 text-primary-foreground shadow-md"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-background/25">
            <Phone className="h-4 w-4" />
          </span>
          <span className="flex flex-col items-start leading-tight">
            <span className="text-sm font-bold">Call Now</span>
            <span className="text-[10px] opacity-90">Available 24/7</span>
          </span>
        </a>
      </div>
    </div>
  );
}
