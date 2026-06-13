"use client";

import { useLanguage } from "../i18n/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const f = t.footer;

  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#3b6fd4] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
                  <rect x="9" y="11" width="14" height="10" rx="2" />
                  <circle cx="12" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                </svg>
              </div>
              <span className="text-white font-bold text-lg">Valvic Moving & Services</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-5">{f.description}</p>
            <div className="flex items-center gap-3">
              {[
                { href: "https://wa.me/17863045882", label: "WhatsApp", icon: <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /> },
                { href: "#", label: "Instagram", icon: (<><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></>) },
                { href: "#", label: "Facebook", icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> },
              ].map(({ href, label, icon }) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-[#3b6fd4] transition-colors duration-200"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">{icon}</svg>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">{f.services_title}</h4>
            <ul className="flex flex-col gap-2 text-sm">
              {f.services.map((s) => (
                <li key={s}>
                  <a href="#precios" className="hover:text-white transition-colors duration-200">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">{f.contact_title}</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><a href="tel:+17863045882" className="hover:text-white transition-colors duration-200">📞 1(786) 304-5882</a></li>
              <li><a href="https://wa.me/17863045882" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">💬 WhatsApp</a></li>
              <li className="leading-relaxed">📍 142 NW 37th Street<br />Miami, FL 33127</li>
              <li className="text-slate-500 text-xs">{f.hours}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>©{year} Valvic Moving & Services. {f.rights}</p>
          <p>142 NW 37TH STREET, MIAMI 33127</p>
        </div>
      </div>
    </footer>
  );
}
