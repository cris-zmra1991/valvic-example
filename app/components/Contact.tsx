"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { useReveal } from "../hooks/useReveal";
import { contactInfo } from "../contactInfo";

export default function Contact() {
  const { t, locale } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useReveal<HTMLElement>();
  const c = t.contact;

  const infoItems = [
    {
      label: c.info.phone_label,
      value: c.info.phone_value,
      href: contactInfo.phoneHref,
      icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.54 2 2 0 0 1 3.6 1.35h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z" />,
    },
    {
      label: c.info.whatsapp_label,
      value: c.info.whatsapp_value,
      href: contactInfo.whatsappHref,
      icon: <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />,
    },
    {
      label: c.info.address_label,
      value: c.info.address_value,
      href: contactInfo.mapsHref,
      icon: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
    },
  ];

  return (
    <section id="contacto" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Banner */}
        <div className="reveal section-hidden relative rounded-3xl overflow-hidden mb-16 min-h-[280px] flex items-end">
          <Image src="/03-1.webp" alt="Equipo de Fast Moving" fill className="object-cover" sizes="(max-width: 1280px) 100vw, 1216px" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-transparent" />
          <div className="relative z-10 p-10 lg:p-14">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-3">{c.banner_title}</h2>
            <p className="text-blue-100 text-lg max-w-md">{c.banner_subtitle}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div className="reveal section-hidden flex flex-col gap-8">
            <div>
              <p className="text-[#3b6fd4] font-semibold text-sm uppercase tracking-widest mb-3">{c.label}</p>
              <h3 className="text-3xl font-bold text-slate-900 mb-4">{c.section_title}</h3>
              <p className="text-slate-500 text-base leading-relaxed">{c.section_subtitle}</p>
            </div>
            <div className="flex flex-col gap-4">
              {infoItems.map(({ label, value, href, icon }) => (
                <a key={label} href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:border-[#3b6fd4] hover:shadow-md transition-all duration-200 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#eff6ff] flex items-center justify-center flex-shrink-0 group-hover:bg-[#3b6fd4] transition-colors duration-200">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b6fd4" strokeWidth="2"
                      className="group-hover:stroke-white transition-colors duration-200"
                    >
                      {icon}
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider">{label}</p>
                    <p className="text-sm font-semibold text-slate-800">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="reveal section-hidden bg-slate-50 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6">{c.form.title}</h3>
            <form className="flex flex-col gap-5" onSubmit={(event) => {
              event.preventDefault();
              event.currentTarget.reset();
              setSubmitted(true);
            }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">
                    {c.form.name}
                  </label>
                  <input id="name" name="name" type="text" autoComplete="name" placeholder={c.form.name_placeholder} required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3b6fd4] focus:ring-2 focus:ring-[#3b6fd4]/20 transition-all duration-200 bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">
                    {c.form.phone}
                  </label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder={c.form.phone_placeholder}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3b6fd4] focus:ring-2 focus:ring-[#3b6fd4]/20 transition-all duration-200 bg-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">
                  {c.form.email}
                </label>
                <input id="email" name="email" type="email" autoComplete="email" placeholder={c.form.email_placeholder} required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3b6fd4] focus:ring-2 focus:ring-[#3b6fd4]/20 transition-all duration-200 bg-white"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">
                  {c.form.service}
                </label>
                <select id="service" name="service" required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3b6fd4] focus:ring-2 focus:ring-[#3b6fd4]/20 transition-all duration-200 bg-white text-slate-700"
                >
                  <option value="">{c.form.service_placeholder}</option>
                  {c.form.service_options.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">
                  {c.form.message}
                </label>
                <textarea id="message" name="message" rows={4} placeholder={c.form.message_placeholder} required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#3b6fd4] focus:ring-2 focus:ring-[#3b6fd4]/20 transition-all duration-200 bg-white resize-none"
                />
              </div>

              <button type="submit"
                className="w-full py-4 rounded-xl bg-[#3b6fd4] text-white font-semibold text-base hover:bg-[#2a5bbf] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
              >
                {c.form.submit}
              </button>
              <p className="text-xs text-slate-400 text-center">{c.form.disclaimer}</p>
            </form>
          </div>
        </div>
      </div>
      {submitted && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-5" role="dialog" aria-modal="true" aria-labelledby="form-success-title" onClick={() => setSubmitted(false)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <h2 id="form-success-title" className="mb-3 text-2xl font-bold text-slate-900">{locale === "en" ? "Request received" : "Solicitud recibida"}</h2>
            <p className="mb-6 text-sm leading-relaxed text-slate-600">
              {locale === "en"
                ? "This demo does not transmit data. On a production site, your request would now be sent securely to the moving team."
                : "Esta demo no transmite datos. En un sitio en producción, tu solicitud se enviaría ahora de forma segura al equipo de mudanzas."}
            </p>
            <button type="button" onClick={() => setSubmitted(false)} className="rounded-full bg-[#3b6fd4] px-7 py-3 text-sm font-semibold text-white hover:bg-[#2a5bbf]">
              {locale === "en" ? "Done" : "Entendido"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
