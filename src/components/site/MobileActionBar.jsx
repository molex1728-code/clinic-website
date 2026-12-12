import { Link } from "@tanstack/react-router";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CLINIC, WHATSAPP_URL } from "@/lib/content";

export default function MobileActionBar() {
  const { c } = useLang();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/97 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <div className="grid grid-cols-3">
        <a
          href={CLINIC.tel}
          className="flex min-h-[58px] flex-col items-center justify-center gap-1 text-[0.7rem] font-semibold text-navy"
        >
          <Phone className="h-5 w-5 text-teal" aria-hidden="true" />
          {c.utility.call}
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[58px] flex-col items-center justify-center gap-1 border-x border-border text-[0.7rem] font-semibold text-navy"
        >
          <MessageCircle className="h-5 w-5 text-teal" aria-hidden="true" />
          {c.utility.whatsapp}
        </a>
        <Link
          to="/contact"
          hash="appointment"
          className="flex min-h-[58px] flex-col items-center justify-center gap-1 text-[0.7rem] font-semibold text-navy"
        >
          <CalendarCheck className="h-5 w-5 text-teal" aria-hidden="true" />
          {c.nav.book}
        </Link>
      </div>
    </div>
  );
}