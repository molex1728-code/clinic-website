import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { CalendarCheck, ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import Logo from "@/components/site/Logo";
import UtilityBar from "@/components/site/UtilityBar";
import SiteSearch from "@/components/site/SiteSearch";
import { SERVICE_ICON } from "@/components/site/icons";
import { useLang } from "@/lib/i18n";
import { CLINIC, LANGUAGES, WHATSAPP_URL } from "@/lib/content";
import { cn } from "@/lib/utils";

const NAV = [
  { key: "home", to: "/" },
  { key: "about", to: "/about" },
  { key: "services", to: "/services", menu: "services" },
  { key: "departments", to: "/departments", menu: "departments" },
  { key: "doctors", to: "/doctors" },
  { key: "vision", to: "/vision" },
  { key: "contact", to: "/contact" },
];

export default function Header() {
  const { c, lang, setLang } = useLang();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [announcement, setAnnouncement] = useState(true);

  useEffect(() => {
    setAnnouncement(window.sessionStorage.getItem("amba-announcement") !== "dismissed");
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  const dismissAnnouncement = () => {
    setAnnouncement(false);
    window.sessionStorage.setItem("amba-announcement", "dismissed");
  };

  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  const menuItems = (kind) =>
    c.services.items.map((service) => {
      const Icon = SERVICE_ICON[service.slug];
      return {
        slug: service.slug,
        name: service.name,
        short: service.short,
        Icon,
        to: kind === "services" ? "/services" : "/departments",
      };
    });

  return (
    <>
      <UtilityBar onSearch={() => setSearchOpen(true)} />

      {announcement ? (
        <div className="bg-gold-soft">
          <div className="container-wide flex items-center justify-between gap-4 py-2">
            <p className="text-[0.8rem] font-medium leading-snug text-navy">{c.announcement.text}</p>
            <button
              type="button"
              onClick={dismissAnnouncement}
              aria-label={c.announcement.dismiss}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-navy/60 transition-colors hover:bg-navy/5 hover:text-navy"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      <header className="sticky top-0 z-50 border-b border-border/70 bg-white/95 backdrop-blur">
        <div className="container-wide flex h-[76px] items-center justify-between gap-4">
          <Link to="/" aria-label={CLINIC.name} className="shrink-0 rounded-lg py-1">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((item) => {
              const active = isActive(item.to);
              if (!item.menu) {
                return (
                  <Link
                    key={item.key}
                    to={item.to}
                    className={cn(
                      "relative rounded-lg px-3 py-2.5 text-[0.9rem] font-medium transition-colors",
                      active ? "text-teal" : "text-navy/80 hover:text-navy"
                    )}
                  >
                    {c.nav[item.key]}
                    {active ? (
                      <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold" aria-hidden="true" />
                    ) : null}
                  </Link>
                );
              }
              return (
                <div
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.menu)}
                  onMouseLeave={() => setOpenMenu((current) => (current === item.menu ? null : current))}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpenMenu((current) => (current === item.menu ? null : current));
                    }
                  }}
                >
                  <div className="flex items-center">
                    <Link
                      to={item.to}
                      className={cn(
                        "rounded-lg py-2.5 pl-3 pr-1 text-[0.9rem] font-medium transition-colors",
                        active ? "text-teal" : "text-navy/80 hover:text-navy"
                      )}
                    >
                      {c.nav[item.key]}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={openMenu === item.menu}
                      aria-label={c.nav[item.key]}
                      onClick={() => setOpenMenu((current) => (current === item.menu ? null : item.menu))}
                      className="grid h-8 w-7 place-items-center rounded-lg text-navy/60 transition-colors hover:text-navy"
                    >
                      <ChevronDown
                        className={cn("h-4 w-4 transition-transform", openMenu === item.menu && "rotate-180")}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {openMenu === item.menu ? (
                    <div className="fade-in absolute left-1/2 top-full w-[min(640px,88vw)] -translate-x-1/2 pt-3">
                      <div className="rounded-card border border-border/70 bg-white p-3 shadow-lift">
                        <ul className="grid gap-1 sm:grid-cols-2">
                          {menuItems(item.menu).map((entry) => (
                            <li key={entry.slug}>
                              <Link
                                to={entry.to}
                                hash={entry.slug}
                                onClick={() => setOpenMenu(null)}
                                className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-surface"
                              >
                                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-soft text-teal">
                                  <entry.Icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm font-semibold text-navy">{entry.name}</span>
                                  <span className="mt-0.5 block text-xs leading-snug text-navy/55">{entry.short}</span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              hash="appointment"
              className="hidden min-h-11 items-center gap-2 rounded-full bg-teal px-5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-teal-dark sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {c.nav.book}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={c.nav.menu}
              aria-expanded={mobileOpen}
              className="grid h-11 w-11 place-items-center rounded-xl border border-border text-navy transition-colors hover:bg-surface lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <SiteSearch open={searchOpen} onClose={() => setSearchOpen(false)} />

      {mobileOpen ? (
        <div className="fixed inset-0 z-[65] flex flex-col bg-white lg:hidden" role="dialog" aria-modal="true">
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-border px-5">
            <Logo compact />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={c.nav.close}
              className="grid h-11 w-11 place-items-center rounded-xl border border-border text-navy"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6">
            <div className="mb-5 flex items-center gap-2">
              {LANGUAGES.map((language) => (
                <button
                  key={language.code}
                  type="button"
                  lang={language.code}
                  onClick={() => setLang(language.code)}
                  aria-pressed={lang === language.code}
                  className={cn(
                    "min-h-11 flex-1 rounded-xl border text-sm font-semibold transition-colors",
                    lang === language.code
                      ? "border-teal bg-teal text-white"
                      : "border-border text-navy/70 hover:border-navy/30"
                  )}
                >
                  {language.label}
                </button>
              ))}
            </div>

            <nav aria-label="Mobile" className="flex flex-col">
              {NAV.map((item) => (
                <Link
                  key={item.key}
                  to={item.to}
                  className={cn(
                    "border-b border-border/70 py-4 font-heading text-lg font-medium",
                    isActive(item.to) ? "text-teal" : "text-navy"
                  )}
                >
                  {c.nav[item.key]}
                </Link>
              ))}
            </nav>

            <div className="mt-6 space-y-2">
              <a
                href={CLINIC.tel}
                className="flex min-h-12 items-center gap-3 rounded-xl bg-surface px-4 text-sm font-semibold text-navy"
              >
                <Phone className="h-4 w-4 text-teal" aria-hidden="true" />
                {CLINIC.phoneDisplay}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center gap-3 rounded-xl bg-surface px-4 text-sm font-semibold text-navy"
              >
                <MessageCircle className="h-4 w-4 text-teal" aria-hidden="true" />
                {c.utility.whatsapp}
              </a>
            </div>
          </div>

          <div className="shrink-0 border-t border-border p-4">
            <Link
              to="/contact"
              hash="appointment"
              className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal text-sm font-semibold text-white"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {c.nav.book}
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}