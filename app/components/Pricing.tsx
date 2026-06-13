"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "../i18n/LanguageContext";

const CheckIcon = ({ filled, popular }: { filled: boolean; popular: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
    className={`flex-shrink-0 ${filled ? "text-[#3b6fd4]" : "text-slate-300"}`}
  >
    {filled ? (
      <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></>
    ) : (
      <circle cx="12" cy="12" r="10" />
    )}
  </svg>
);

export default function Pricing() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const p = t.pricing;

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
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="precios" ref={sectionRef} className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #3b6fd4 60%, #5b8fe8 100%)" }}
    >
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 bg-white" style={{ transform: "translate(30%, -30%)" }} />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 bg-white" style={{ transform: "translate(-30%, 30%)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal section-hidden flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14 gap-6">
          <div>
            <p className="text-blue-300 font-semibold text-sm uppercase tracking-widest mb-3">{p.label}</p>
            <h2 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              {p.title1}<br />{p.title2}
            </h2>
            <a href="#servicios"
              className="inline-block mt-5 px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 text-white text-sm font-semibold transition-colors duration-200 border border-white/30"
            >
              {p.see_all}
            </a>
          </div>
          <a href="#contacto" className="flex items-center gap-2 text-white font-semibold hover:text-blue-200 transition-colors duration-200">
            {p.contact_us}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </a>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          {p.plans.map((plan, i) => (
            <div key={plan.id}
              className={`reveal section-hidden rounded-2xl p-7 flex flex-col gap-5 transition-all duration-300 ${
                plan.popular
                  ? "bg-white shadow-2xl scale-105 lg:scale-110 border-2 border-white"
                  : "bg-white/10 backdrop-blur-sm border border-white/20"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div>
                <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${plan.popular ? "text-[#3b6fd4]" : "text-blue-300"}`}>
                  {plan.name}
                </p>
                <span className={`text-5xl font-black ${plan.popular ? "text-slate-900" : "text-white"}`}>
                  {plan.price}
                </span>
                <p className={`text-sm mt-1 ${plan.popular ? "text-slate-500" : "text-blue-200"}`}>
                  {plan.subtitle}
                </p>
              </div>

              <hr className={plan.popular ? "border-slate-200" : "border-white/20"} />

              <ul className="flex flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f.text} className="flex items-start gap-3">
                    <CheckIcon filled={f.included} popular={plan.popular} />
                    <span className={`text-sm ${
                      f.included
                        ? plan.popular ? "text-slate-700" : "text-white"
                        : plan.popular ? "text-slate-400 line-through" : "text-white/40 line-through"
                    }`}>
                      {f.text}
                    </span>
                  </li>
                ))}
              </ul>

              {plan.notes.length > 0 && (
                <div className={`rounded-xl p-4 text-xs leading-relaxed ${plan.popular ? "bg-blue-50 text-slate-600" : "bg-white/5 text-blue-200"}`}>
                  <ul className="space-y-1">
                    {plan.notes.map((n) => (
                      <li key={n} className="flex items-start gap-1.5">
                        <span className="mt-0.5 flex-shrink-0">•</span>{n}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <a href="#contacto"
                className={`mt-auto w-full py-3.5 rounded-xl text-center font-semibold text-sm transition-all duration-200 ${
                  plan.popular
                    ? "bg-[#1e3a8a] text-white hover:bg-[#2a5bbf] shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                    : "bg-white text-[#1e3a8a] hover:bg-blue-50"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="reveal section-hidden text-center text-blue-200 text-sm mt-8 whitespace-pre-line">
          {p.disclaimer}
        </p>
      </div>
    </section>
  );
}
