import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 md:hidden">
      <div className="flex items-stretch bg-ink text-cream shadow-[0_-8px_30px_rgba(0,0,0,0.18)]">
        <a
          href="https://wa.me/918605605686?text=Hi%20Jahiratbazi!%20I%20want%20to%20enquire%20about%20your%20services."
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          className="flex flex-1 items-center justify-center gap-2 bg-whatsapp py-3.5 text-[10px] font-semibold uppercase tracking-wider text-whatsapp-foreground hover:brightness-105 active:scale-95 transition"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-whatsapp-foreground/15 text-whatsapp-foreground">
            <MessageCircle className="h-4 w-4" />
          </span>
          WhatsApp
        </a>

        <Link
          to="/contact"
          aria-label="Enquire"
          className="flex flex-1 items-center justify-center gap-2 py-3.5 text-[10px] font-semibold uppercase tracking-wider hover:bg-ink/90 active:scale-95 transition"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gold text-gold-foreground">
            <CalendarCheck className="h-4 w-4" />
          </span>
          Enquire
        </Link>

        <a
          href="tel:+918605605686"
          aria-label="Call now"
          className="flex flex-[1.2] items-center justify-center gap-2 bg-gold py-3.5 text-gold-foreground hover:brightness-105 active:scale-95 transition"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gold-foreground/15 text-gold-foreground">
            <Phone className="h-4 w-4" />
          </span>
          <span className="flex flex-col items-start leading-tight">
            <span className="text-sm font-bold">Call Now</span>
            <span className="text-[10px] font-medium opacity-90">Available 24/7</span>
          </span>
        </a>
      </div>
    </div>
  );
}


