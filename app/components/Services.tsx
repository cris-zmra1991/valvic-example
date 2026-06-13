"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage } from "../i18n/LanguageContext";

export default function Services() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const s = t.services;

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
    <section id="servicios" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal section-hidden mb-14">
          <p className="text-[#3b6fd4] font-semibold text-sm uppercase tracking-widest mb-3">
            {s.label}
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 max-w-xl leading-tight">
              {s.title}
            </h2>
            <p className="text-slate-500 max-w-xs lg:text-right text-base">
              {s.subtitle}
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Large card */}
          <div className="reveal section-hidden lg:col-span-1 lg:row-span-2 relative rounded-2xl overflow-hidden group card-hover cursor-pointer min-h-[380px]">
            <Image src="/02-1.webp" alt={s.cards.full.title} fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <span className="inline-block mb-2 px-3 py-1 rounded-full bg-[#3b6fd4] text-xs font-semibold">
                {s.cards.full.tag}
              </span>
              <h3 className="text-xl font-bold mb-1">{s.cards.full.title}</h3>
              <p className="text-blue-100 text-sm mb-3">{s.cards.full.description}</p>
              <ul className="space-y-1">
                {s.cards.full.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-blue-200">
                    <span className="text-blue-400 mt-0.5">•</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Medium card with image */}
          <div className="reveal section-hidden relative rounded-2xl overflow-hidden group card-hover cursor-pointer min-h-[220px]">
            <Image src="/03-1.webp" alt={s.cards.local.title} fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <h3 className="text-lg font-bold mb-1">{s.cards.local.title}</h3>
              <p className="text-blue-100 text-sm">{s.cards.local.description}</p>
            </div>
          </div>

          {/* Pricing card */}
          <div className="reveal section-hidden rounded-2xl p-6 card-hover cursor-pointer min-h-[180px] flex flex-col justify-between bg-[#eff6ff] border border-blue-100">
            <div className="w-12 h-12 rounded-xl bg-[#3b6fd4] flex items-center justify-center mb-4">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">{s.cards.pricing.title}</h3>
              <p className="text-slate-600 text-sm">{s.cards.pricing.description}</p>
            </div>
          </div>

          {/* Transport card */}
          <div className="reveal section-hidden rounded-2xl p-6 card-hover cursor-pointer min-h-[180px] flex flex-col justify-between bg-[#1e3a8a] border border-blue-900">
            <div className="w-12 h-12 rounded-xl bg-blue-500/30 flex items-center justify-center mb-4">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <rect x="1" y="3" width="15" height="13" rx="2" />
                <path d="M16 8h4l3 3v5h-7V8z" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">{s.cards.transport.title}</h3>
              <p className="text-blue-200 text-sm">{s.cards.transport.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
