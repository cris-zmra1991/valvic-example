"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";

const faqIcons = [
  <path key="f1" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />,
  <path key="f2" d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />,
  <path key="f3" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  <path key="f4" d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />,
  <><rect key="f5a" x="3" y="4" width="18" height="18" rx="2" ry="2" /><line key="f5b" x1="16" y1="2" x2="16" y2="6" /><line key="f5c" x1="8" y1="2" x2="8" y2="6" /><line key="f5d" x1="3" y1="10" x2="21" y2="10" /></>,
  <path key="f6" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />,
];

export default function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const f = t.faq;

  // Reset open accordion when language changes
  useEffect(() => { setOpenIndex(null); }, [t]);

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
    <section ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="reveal section-hidden text-center mb-14">
          <p className="text-[#3b6fd4] font-semibold text-sm uppercase tracking-widest mb-3">{f.label}</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">{f.title}</h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">{f.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {f.items.map((item, i) => (
            <div key={i} className="reveal section-hidden" style={{ transitionDelay: `${i * 80}ms` }}>
              <button className="w-full text-left group" onClick={() => setOpenIndex(openIndex === i ? null : i)} aria-expanded={openIndex === i}>
                <div className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl border border-slate-100 hover:border-[#3b6fd4] hover:shadow-md transition-all duration-200 card-hover">
                  <div className="w-14 h-14 rounded-2xl bg-[#eff6ff] flex items-center justify-center flex-shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b6fd4" strokeWidth="1.8">
                      {faqIcons[i]}
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#3b6fd4] transition-colors duration-200 mb-2">
                      {item.question}
                    </h3>
                    <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? "max-h-48 opacity-100" : "max-h-0 opacity-0"}`}>
                      <p className="text-slate-500 text-sm leading-relaxed mt-2">{item.answer}</p>
                    </div>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b6fd4" strokeWidth="2.5"
                    className={`flex-shrink-0 transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </button>
            </div>
          ))}
        </div>

        <div className="reveal section-hidden text-center">
          <div className="inline-flex flex-col items-center gap-4 bg-[#eff6ff] rounded-2xl px-10 py-8">
            <p className="text-slate-700 font-semibold">{f.still_questions}</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="tel:+17863045882"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#3b6fd4] text-[#3b6fd4] text-sm font-semibold hover:bg-[#3b6fd4] hover:text-white transition-colors duration-200"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.54 2 2 0 0 1 3.6 1.35h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z" />
                </svg>
                {f.call}
              </a>
              <a href="https://wa.me/17863045882"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-500 text-white text-sm font-semibold hover:bg-green-600 transition-colors duration-200"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                {f.whatsapp}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
