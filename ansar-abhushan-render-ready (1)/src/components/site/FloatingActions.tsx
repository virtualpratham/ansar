import { MessageCircle, Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-3">
      <a
        href={whatsappLink("Hello! I saw your website and would like to enquire.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="bg-whatsapp grid size-13 place-items-center rounded-full text-white shadow-[0_16px_40px_-16px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-110"
      >
        <MessageCircle className="size-6" />
      </a>
      <a
        href={site.phoneHref}
        aria-label="Call the showroom"
        className="bg-ink grid size-13 place-items-center rounded-full text-primary-foreground shadow-[0_16px_40px_-16px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-110"
      >
        <Phone className="size-5" />
      </a>
    </div>
  );
}
