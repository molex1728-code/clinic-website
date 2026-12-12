import { MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { WHATSAPP_URL } from "@/lib/content";

export default function FloatingWhatsApp() {
  const { c } = useLang();

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={c.contact.whatsappTitle}
      className="fixed bottom-[76px] right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-teal text-white shadow-lift transition-transform hover:scale-105 md:bottom-6 md:right-6 md:h-14 md:w-14"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}