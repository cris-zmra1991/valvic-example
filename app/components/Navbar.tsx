"use client";

import { useState, useEffect } from "react";
import { useLanguage, type Locale } from "../i18n/LanguageContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.services, href: "#servicios" },
    { label: t.nav.pricing, href: "#precios" },
    { label: t.nav.contact, href: "#contacto" },
  ];

  const textColor = scrolled ? "text-slate-600" : "text-white/90";
  const logoColor = scrolled ? "text-slate-800" : "text-white";
  const iconColor = scrolled ? "text-slate-500" : "text-white/80";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-blue-50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-[#3b6fd4] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
                <rect x="9" y="11" width="14" height="10" rx="2" />
                <circle cx="12" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
              </svg>
            </div>
            <span className={`font-bold text-lg tracking-tight transition-colors duration-300 ${logoColor}`}>
              Valvic
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-[#60a5fa] ${textColor}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                {
                  href: "#", label: "Facebook",
                  icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
                },
                {
                  href: "#", label: "Instagram",
                  icon: (<><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></>),
                },
                {
                  href: "https://wa.me/17863045882", label: "WhatsApp",
                  icon: <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />,
                },
              ].map(({ href, label, icon }) => (
                <a key={label} href={href} aria-label={label}
                  className={`transition-colors duration-200 hover:text-[#60a5fa] ${iconColor}`}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {icon}
                  </svg>
                </a>
              ))}
            </div>

            {/* Phone */}
            <a href="tel:+17863045882"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors duration-200 hover:text-[#60a5fa] ${scrolled ? "text-slate-700" : "text-white"}`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.54 2 2 0 0 1 3.6 1.35h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z" />
              </svg>
              1(786) 304-5882
            </a>

            {/* Language selector */}
            <LangSelector locale={locale} setLocale={setLocale} scrolled={scrolled} />

            <a href="#contacto"
              className="px-5 py-2.5 rounded-full bg-[#3b6fd4] text-white text-sm font-semibold hover:bg-[#2a5bbf] transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              {t.nav.quote}
            </a>
          </div>

          {/* Mobile: lang + hamburger */}
          <div className="md:hidden flex items-center gap-3">
            <LangSelector locale={locale} setLocale={setLocale} scrolled={scrolled} />
            <button
              className={`p-2 rounded-lg transition-colors ${scrolled ? "text-slate-700" : "text-white"}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Abrir menú"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {menuOpen ? (
                  <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
                ) : (
                  <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} bg-white border-t border-slate-100`}>
        <div className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}
              className="text-slate-700 text-sm font-medium hover:text-[#3b6fd4] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="tel:+17863045882" className="text-slate-700 text-sm font-medium">
            📞 1(786) 304-5882
          </a>
          <a href="#contacto"
            className="px-5 py-2.5 rounded-full bg-[#3b6fd4] text-white text-sm font-semibold text-center hover:bg-[#2a5bbf] transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            {t.nav.quote}
          </a>
        </div>
      </div>
    </header>
  );
}

/* ── Language Selector ── */
function LangSelector({
  locale,
  setLocale,
  scrolled,
}: {
  locale: Locale;
  setLocale: (l: Locale) => void;
  scrolled: boolean;
}) {
  return (
    <div className="flex items-center rounded-full overflow-hidden border border-white/30 bg-white/10 backdrop-blur-sm"
      style={{ borderColor: scrolled ? "rgb(226 232 240)" : undefined, background: scrolled ? "rgb(248 250 252)" : undefined }}
    >
      {(["es", "en"] as Locale[]).map((lang) => (
        <button
          key={lang}
          onClick={() => setLocale(lang)}
          className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
            locale === lang
              ? "bg-[#3b6fd4] text-white shadow-sm"
              : scrolled
              ? "text-slate-500 hover:text-slate-800"
              : "text-white/70 hover:text-white"
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
