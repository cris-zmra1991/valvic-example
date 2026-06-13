"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "../i18n/LanguageContext";

export default function CTA() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
            entry.target.classList.remove("section-hidden");
          }
        });
      },
      { threshold: 0.2 }
    );
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-[#eff6ff] border-t border-blue-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="reveal section-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">{t.cta.title}</h2>
            <p className="text-slate-500 text-base max-w-md">{t.cta.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            <a href="#servicios"
              className="px-7 py-3.5 rounded-full border-2 border-[#3b6fd4] text-[#3b6fd4] font-semibold text-base hover:bg-[#3b6fd4] hover:text-white transition-all duration-200"
            >
              {t.cta.see_services}
            </a>
            <a href="#contacto"
              className="px-7 py-3.5 rounded-full bg-[#1e3a8a] text-white font-semibold text-base hover:bg-[#3b6fd4] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              {t.cta.free_quote}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
