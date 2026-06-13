"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "../i18n/LanguageContext";

const stepIcons = [
  <path key="1" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  <><rect key="2a" x="3" y="4" width="18" height="18" rx="2" ry="2" /><line key="2b" x1="16" y1="2" x2="16" y2="6" /><line key="2c" x1="8" y1="2" x2="8" y2="6" /><line key="2d" x1="3" y1="10" x2="21" y2="10" /></>,
  <><rect key="3a" x="1" y="3" width="15" height="13" rx="2" /><path key="3b" d="M16 8h4l3 3v5h-7V8z" /><circle key="3c" cx="5.5" cy="18.5" r="2.5" /><circle key="3d" cx="18.5" cy="18.5" r="2.5" /></>,
  <><path key="4a" d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline key="4b" points="9 22 9 12 15 12 15 22" /></>,
];

export default function HowItWorks() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const h = t.howItWorks;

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
    <section ref={sectionRef} className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal section-hidden text-center max-w-2xl mx-auto mb-16">
          <p className="text-[#3b6fd4] font-semibold text-sm uppercase tracking-widest mb-3">
            {h.label}
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-4">
            {h.title}
          </h2>
          <p className="text-slate-500 text-lg">{h.subtitle}</p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {h.steps.map((step, i) => (
            <div key={step.number} className="reveal section-hidden" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="bg-white rounded-2xl p-6 h-full card-hover border border-slate-100 relative overflow-hidden">
                <span className="absolute top-3 right-4 text-7xl font-black text-slate-100 select-none leading-none">
                  {step.number}
                </span>
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-[#eff6ff] flex items-center justify-center mb-5">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3b6fd4" strokeWidth="2">
                      {stepIcons[i]}
                    </svg>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mission / Vision */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="reveal section-hidden rounded-2xl p-8 border card-hover bg-[#eff6ff] border-blue-100">
            <p className="text-xs font-bold uppercase tracking-widest mb-3 text-[#3b6fd4]">
              {h.mission.title}
            </p>
            <p className="text-base leading-relaxed text-slate-700">{h.mission.text}</p>
          </div>
          <div className="reveal section-hidden rounded-2xl p-8 border card-hover bg-[#1e3a8a]" style={{ transitionDelay: "150ms" }}>
            <p className="text-xs font-bold uppercase tracking-widest mb-3 text-blue-300">
              {h.vision.title}
            </p>
            <p className="text-base leading-relaxed text-blue-100">{h.vision.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
