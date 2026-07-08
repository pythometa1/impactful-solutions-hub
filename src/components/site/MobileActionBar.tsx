import { Link } from "@tanstack/react-router";
import { Phone, CalendarCheck } from "lucide-react";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2.004c-5.462 0-9.91 4.448-9.91 9.91 0 1.746.456 3.45 1.32 4.95L2.05 22l5.254-1.374a9.88 9.88 0 0 0 4.736 1.204c5.462 0 9.91-4.448 9.91-9.91 0-5.462-4.448-9.91-9.91-9.91zm5.612 13.74c-.24.66-1.39 1.25-1.94 1.33-.52.07-1.04.1-1.52-.03-.35-.09-.8-.25-1.37-.48-2.42-1.04-4-3.62-4.12-3.78-.12-.16-.99-1.32-.99-2.52 0-1.2.62-1.79.84-2.03.24-.27.52-.34.69-.34h.5c.18 0 .37-.03.55.42.18.47.64 1.65.69 1.76.06.12.1.27 0 .42-.1.15-.15.24-.28.38-.14.14-.29.3-.41.4-.14.12-.28.25-.12.5.16.25.7 1.15 1.51 1.86 1.04.92 1.92 1.21 2.2 1.35.27.13.44.11.6-.07.16-.18.69-.8.88-1.08.18-.27.36-.23.6-.14.24.09 1.53.72 1.8.85.26.13.44.2.5.3.07.12.05.7-.19 1.36z" />
    </svg>
  );
}

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-4 z-50 px-4 md:hidden">
      <div className="mx-auto flex max-w-sm items-center gap-1 rounded-2xl border border-border bg-card p-2 shadow-xl shadow-black/10">
        <a
          href="https://wa.me/918605605686?text=Hi%20Jahiratbazi!%20I%20want%20to%20enquire%20about%20your%20services."
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          className="flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-2 text-[10px] font-semibold uppercase tracking-wider text-foreground active:scale-95 transition"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground">
            <WhatsAppIcon className="h-5 w-5" />
          </span>
          WhatsApp
        </a>

        <Link
          to="/contact"
          aria-label="Enquiry"
          className="flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-2 text-[10px] font-semibold uppercase tracking-wider text-foreground active:scale-95 transition"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-cream text-foreground">
            <CalendarCheck className="h-5 w-5" />
          </span>
          Enquiry
        </Link>

        <a
          href="tel:+918605605686"
          aria-label="Call now"
          className="flex flex-[1.3] items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 text-gold-foreground shadow-sm active:scale-95 transition"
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



