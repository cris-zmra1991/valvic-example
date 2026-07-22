"use client";

import type { Locale } from "../i18n/LanguageContext";

type LegalType = "privacy" | "terms";

const legalContent = {
  en: {
    privacy: {
      title: "Privacy notice",
      paragraphs: [
        "This demo form may request your name, phone number, email address, and moving details so a moving company can prepare a quote and respond to your request.",
        "Do not submit sensitive personal, financial, or identification information. In a production website, form data should be sent through a secure service and retained only as long as needed to provide the requested service.",
        "This is a demonstration website. The displayed contact details are fictional and form submissions are not transmitted or stored.",
      ],
    },
    terms: {
      title: "Terms of use",
      paragraphs: [
        "The prices, availability, service areas, testimonials, and moving plans shown on this website are sample content for demonstration purposes only.",
        "A real booking is confirmed only after the moving company reviews the inventory, addresses, access conditions, requested date, and any specialty items. Final pricing and service terms should be provided in a written agreement.",
        "Fast Moving is a fictional brand used for this demo. This website does not accept payments or create binding reservations.",
      ],
    },
    close: "Close",
  },
  es: {
    privacy: {
      title: "Aviso de privacidad",
      paragraphs: [
        "Este formulario de demostración puede solicitar tu nombre, teléfono, correo electrónico y detalles de la mudanza para preparar una cotización y responder a tu solicitud.",
        "No envíes información personal sensible, financiera ni documentos de identidad. En un sitio en producción, los datos deben enviarse mediante un servicio seguro y conservarse únicamente durante el tiempo necesario.",
        "Este es un sitio de demostración. Los datos de contacto son ficticios y las solicitudes del formulario no se transmiten ni almacenan.",
      ],
    },
    terms: {
      title: "Términos de uso",
      paragraphs: [
        "Los precios, disponibilidad, áreas de servicio, testimonios y planes mostrados son contenido de ejemplo con fines de demostración.",
        "Una reserva real se confirma únicamente después de revisar el inventario, las direcciones, las condiciones de acceso, la fecha solicitada y los artículos especiales. El precio y las condiciones finales deben constar en un acuerdo escrito.",
        "Fast Moving es una marca ficticia utilizada para esta demo. El sitio no acepta pagos ni genera reservas vinculantes.",
      ],
    },
    close: "Cerrar",
  },
} as const;

export default function LegalModal({ type, locale, onClose }: { type: LegalType; locale: Locale; onClose: () => void }) {
  const content = legalContent[locale][type];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-5" role="dialog" aria-modal="true" aria-labelledby="legal-title" onClick={onClose}>
      <div className="w-full max-w-2xl rounded-2xl bg-white p-7 shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-5 mb-5">
          <h2 id="legal-title" className="text-2xl font-bold text-slate-900">{content.title}</h2>
          <button type="button" onClick={onClose} aria-label={legalContent[locale].close} className="text-2xl leading-none text-slate-400 hover:text-slate-800">×</button>
        </div>
        <div className="space-y-4 text-sm leading-relaxed text-slate-600">
          {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <button type="button" onClick={onClose} className="mt-7 rounded-full bg-[#3b6fd4] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2a5bbf]">
          {legalContent[locale].close}
        </button>
      </div>
    </div>
  );
}
