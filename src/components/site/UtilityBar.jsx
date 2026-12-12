import { Clock, MessageCircle, Phone, Search } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CLINIC, LANGUAGES, WHATSAPP_URL } from "@/lib/content";
import { cn } from "@/lib/utils";

export default function UtilityBar({ onSearch }) {
  const { c, lang, setLang } = useLang();

  return (
    <div className="bg-navy text-white">
      <div className="container-wide flex h-12 items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-4 text-[0.8rem]">
          <a
            href={CLINIC.tel}
            className="flex items-center gap-2 whitespace-nowrap font-medium transition-colors hover:text-teal-soft"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            {c.utility.call}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 transition-colors hover:text-teal-soft sm:flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {c.utility.whatsapp}
          </a>
          <span className="hidden items-center gap-2 text-white/70 lg:flex">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {c.utility.hours}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1 rounded-full border border-white/25 p-0.5"
            role="group"
            aria-label={c.utility.language}
          >
            {LANGUAGES.map((language) => (
              <button
                key={language.code}
                type="button"
                onClick={() => setLang(language.code)}
                aria-pressed={lang === language.code}
                lang={language.code}
                className={cn(
                  "min-h-8 min-w-11 rounded-full px-2 text-[0.75rem] font-semibold transition-colors",
                  lang === language.code
                    ? "bg-white text-navy"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                )}
              >
                {language.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onSearch}
            aria-label={c.utility.search}
            className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-white/10"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}