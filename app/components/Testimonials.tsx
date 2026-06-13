"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";

const Stars = ({ count }: { count: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 24 24"
        fill={i < count ? "#f59e0b" : "none"} stroke="#f59e0b" strokeWidth="2"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ))}
  </div>
);

export default function Testimonials() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const tt = t.testimonials;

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

  useEffect(() => {
    const id = setInterval(() => setActive((prev) => (prev + 1) % tt.items.length), 5000);
    return () => clearInterval(id);
  }, [tt.items.length]);

  return (
    <section ref={sectionRef} className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="reveal section-hidden flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <p className="text-[#3b6fd4] font-semibold text-sm uppercase tracking-widest mb-3">{tt.label}</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
              {tt.title1}<br />{tt.title2}
            </h2>
          </div>
          <p className="text-slate-500 max-w-xs">{tt.subtitle}</p>
        </div>

        <div className="reveal section-hidden grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {tt.items.map((item, i) => (
            <div key={i} onClick={() => setActive(i)}
              className={`rounded-2xl p-7 cursor-pointer transition-all duration-300 ${
                active === i
                  ? "bg-[#3b6fd4] text-white shadow-xl scale-[1.02]"
                  : "bg-white border border-slate-100 text-slate-700 hover:border-[#3b6fd4] hover:shadow-md"
              }`}
            >
              <div className={`text-5xl font-serif leading-none mb-3 ${active === i ? "text-white/30" : "text-slate-200"}`}>"</div>
              <p className={`text-base leading-relaxed mb-6 ${active === i ? "text-white/90" : "text-slate-600"}`}>
                {item.text}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${active === i ? "bg-white/20 text-white" : "bg-[#eff6ff] text-[#3b6fd4]"}`}>
                    {item.initials}
                  </div>
                  <div>
                    <p className={`text-sm font-bold ${active === i ? "text-white" : "text-slate-900"}`}>{item.name}</p>
                    <p className={`text-xs ${active === i ? "text-white/70" : "text-slate-500"}`}>{item.location}</p>
                  </div>
                </div>
                <Stars count={item.rating} />
              </div>
            </div>
          ))}
        </div>

        <div className="reveal section-hidden flex justify-center gap-2">
          {tt.items.map((_, i) => (
            <button key={i} onClick={() => setActive(i)}
              className={`rounded-full transition-all duration-300 ${active === i ? "w-6 h-2.5 bg-[#3b6fd4]" : "w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400"}`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
