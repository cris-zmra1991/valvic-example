"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { contactInfo } from "../contactInfo";

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="flex-shrink-0">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

export default function Hero() {
  const { t } = useLanguage();
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!blobRef.current) return;
      const rect = blobRef.current.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const x = ((e.clientX - rect.left) / rect.width) * 10 - 5;
      const y = ((e.clientY - rect.top) / rect.height) * 10 - 5;
      blobRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #3b6fd4 45%, #5b8fe8 80%, #7bb3f0 100%)" }}
    >
      {/* Background blobs */}
      <div ref={blobRef}
        className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-20 animate-blob"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)", transition: "transform 0.3s ease-out" }}
      />
      <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-10 animate-blob"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)", animationDelay: "4s" }}
      />
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-0 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen lg:min-h-0 lg:py-40">
          {/* Left */}
          <div className="flex flex-col gap-8">
            <div className="inline-flex self-start items-center gap-2 px-4 py-2 rounded-full glass text-white text-sm font-medium animate-fade-in-left"
              style={{ opacity: 0, animationFillMode: "forwards" }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              {t.hero.badge}
            </div>

            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight animate-fade-in-left delay-200"
              style={{ opacity: 0, animationFillMode: "forwards" }}
            >
              {t.hero.title1}
              <br />
              <span className="text-blue-200">{t.hero.title2}</span>
            </h1>

            <p className="text-lg lg:text-xl text-blue-100 max-w-md leading-relaxed animate-fade-in-left delay-300"
              style={{ opacity: 0, animationFillMode: "forwards" }}
            >
              {t.hero.subtitle}
            </p>

            <ul className="flex flex-col gap-3 animate-fade-in-left delay-400"
              style={{ opacity: 0, animationFillMode: "forwards" }}
            >
              {t.hero.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-white">
                  <span className="text-blue-300"><CheckIcon /></span>
                  <span className="text-base">{f}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4 animate-fade-in-left delay-500"
              style={{ opacity: 0, animationFillMode: "forwards" }}
            >
              <a href="#contacto"
                className="px-7 py-3.5 rounded-full bg-white text-[#3b6fd4] font-semibold text-base hover:bg-blue-50 transition-all duration-200 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
              >
                {t.hero.cta_primary}
              </a>
              <a href="#servicios"
                className="px-7 py-3.5 rounded-full border border-white/40 text-white font-semibold text-base hover:bg-white/10 transition-all duration-200"
              >
                {t.hero.cta_secondary}
              </a>
            </div>
          </div>

          {/* Right — stats */}
          <div className="hidden lg:flex flex-col items-end gap-6 animate-fade-in-right delay-400"
            style={{ opacity: 0, animationFillMode: "forwards" }}
          >
            <div className="w-full max-w-sm glass rounded-2xl p-6 space-y-6 animate-float">
              <p className="text-white/70 text-sm font-medium uppercase tracking-widest">
                {t.hero.stats.label}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {t.hero.stats.items.map(({ value, label }) => (
                  <div key={label} className="glass rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-white">{value}</p>
                    <p className="text-blue-200 text-xs mt-1">{label}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/20 pt-4 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["MR", "JS", "AL", "PG"].map((initials) => (
                    <div key={initials}
                      className="w-8 h-8 rounded-full bg-blue-400 border-2 border-white flex items-center justify-center text-xs font-bold text-white"
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <p className="text-white text-sm">
                  <strong>{t.hero.stats.trust_bold}</strong>{" "}
                  {t.hero.stats.trust.replace(t.hero.stats.trust_bold, "").trim()}
                </p>
              </div>
            </div>

            <a href={contactInfo.phoneHref}
              className="glass rounded-2xl px-6 py-4 flex items-center gap-4 hover:bg-white/20 transition-colors duration-200 cursor-pointer"
            >
              <div className="w-11 h-11 rounded-full bg-green-500 flex items-center justify-center animate-pulse-glow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.54 2 2 0 0 1 3.6 1.35h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z" />
                </svg>
              </div>
              <div>
                <p className="text-white/70 text-xs">{t.hero.phone_label}</p>
                <p className="text-white font-bold text-base">{contactInfo.phoneDisplay}</p>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-px left-0 right-0 leading-none">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="block w-full translate-y-px">
          <path d="M0 80L60 72C120 64 240 48 360 44C480 40 600 48 720 52C840 56 960 56 1080 48C1200 40 1320 24 1380 16L1440 8V80H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
