const es = {
  nav: {
    home: "Inicio",
    services: "Servicios",
    pricing: "Precios",
    contact: "Contacto",
    quote: "Cotizar gratis",
  },

  hero: {
    badge: "Mudanzas locales en Miami y alrededores",
    title1: "Tu mudanza,",
    title2: "sin complicaciones",
    subtitle:
      "Planificamos, protegemos y trasladamos tus pertenencias con cuidado para que disfrutes tu nuevo espacio desde el primer día.",
    features: [
      "Servicio de mudanza completa",
      "Equipo puntual y cuidadoso",
      "Precios competitivos y transparentes",
      "Soluciones de transporte y materiales",
    ],
    cta_primary: "Obtener cotización gratis",
    cta_secondary: "Ver servicios →",
    stats: {
      label: "Por qué elegirnos",
      items: [
        { value: "500+", label: "Mudanzas realizadas" },
        { value: "5★", label: "Valoración promedio" },
        { value: "8h", label: "Tiempo promedio" },
        { value: "24h", label: "Respuesta a solicitudes" },
      ],
      trust: "+500 familias confían en nosotros",
      trust_bold: "+500 familias",
    },
    phone_label: "Llámanos ahora",
  },

  services: {
    label: "Nuestros servicios",
    title: "Todo lo que necesitas para una mudanza bien organizada",
    subtitle: "Opciones flexibles para apartamentos, casas y traslados locales.",
    cards: {
      full: {
        tag: "Más popular",
        title: "Servicio de mudanza completa",
        description: "Gestión total de tu mudanza de principio a fin.",
        bullets: [
          "4 horas de trabajo incluidas",
          "Sin packing (disponible como extra)",
          "Horas adicionales al precio regular",
        ],
      },
      local: {
        title: "Mudanzas locales",
        description: "Traslados rápidos dentro del área de Miami.",
      },
      pricing: {
        title: "Precios competitivos",
        description: "Tarifas claras sin sorpresas. Sabemos que cada dólar cuenta.",
      },
      transport: {
        title: "Transporte y materiales",
        description:
          "Cajas reutilizables, cobertores y todos los materiales necesarios para proteger lo tuyo.",
      },
    },
  },

  howItWorks: {
    label: "Cómo funciona",
    title: "Mudanzas sin estrés con nuestro proceso probado",
    subtitle:
      "Cuatro pasos sencillos para que tu traslado sea una experiencia positiva, no un dolor de cabeza.",
    steps: [
      {
        number: "01",
        title: "Solicita tu cotización",
        description:
          "Contáctanos por teléfono, WhatsApp o formulario. Revisamos los detalles y te enviamos una cotización clara en menos de 24 horas.",
      },
      {
        number: "02",
        title: "Coordinamos la fecha",
        description:
          "Elegimos juntos el mejor día y horario. Nuestro equipo llega puntual con todo el material necesario para proteger tus pertenencias.",
      },
      {
        number: "03",
        title: "Nos encargamos de todo",
        description:
          "Desmontaje, embalaje, carga y transporte. Nuestro personal profesional maneja cada objeto con el máximo cuidado.",
      },
      {
        number: "04",
        title: "Instalación y entrega",
        description:
          "Montamos muebles, instalamos camas y dejamos todo listo para que disfrutes tu nuevo hogar desde el primer día.",
      },
    ],
    mission: {
      title: "Misión",
      text: "Generar confianza y tranquilidad en cada paso del proceso de mudanza, proporcionando un servicio profesional y humano que acompañe a nuestros clientes en su nueva etapa.",
    },
    vision: {
      title: "Visión",
      text: "Ser la empresa de mudanza de referencia en Miami, construyendo un legado de confianza, excelencia y conexiones humanas en cada cambio de hogar.",
    },
  },

  pricing: {
    label: "Nuestros precios",
    title1: "Precios",
    title2: "transparentes",
    see_all: "Ver todos los servicios",
    contact_us: "Contáctanos",
    disclaimer:
      "* Todos los precios son en USD. Horas adicionales disponibles al precio acordado.\nNo se incluye packing de pianos, obras de arte ni pinturas de valor.",
    plans: [
      {
        id: "basica",
        name: "Mudanza Básica",
        subtitle: "Small moves",
        price: "$380",
        popular: false,
        features: [
          { text: "Carga y descarga", included: true },
          { text: "Transporte", included: true },
          { text: "2 ayudantes profesionales", included: true },
          { text: "Packing básico", included: false },
          { text: "Cajas re-utilizables", included: false },
          { text: "Ensamble de camas", included: false },
        ],
        notes: [
          "Servicio incluye solo 4 horas de trabajo",
          "No incluye packing",
          "Horas adicionales al precio regular",
        ],
        cta: "Reservar",
      },
      {
        id: "estandar",
        name: "Plan Estándar",
        subtitle: "Mudanzas medianas 1–2 hab.",
        price: "$700",
        popular: true,
        features: [
          { text: "Carga y descarga", included: true },
          { text: "Packing básico / cobertor de colchón", included: true },
          { text: "Transporte", included: true },
          { text: "2 ayudantes profesionales", included: true },
          { text: "6 cajas re-utilizables", included: true },
          { text: "Ensamble de camas y otros", included: true },
        ],
        notes: [
          "Servicio incluye 6 horas de trabajo",
          "No incluye packing de pianos, obras de arte o pinturas de valor",
          "Las cajas de plástico se entregan una semana antes",
        ],
        cta: "Reservar — más popular",
      },
      {
        id: "premium",
        name: "Plan Premium",
        subtitle: "Casas completas",
        price: "$900",
        popular: false,
        features: [
          { text: "Carga y descarga", included: true },
          { text: "Packing general", included: true },
          { text: "Transporte", included: true },
          { text: "3 ayudantes", included: true },
          { text: "Hasta 20 cajas re-utilizables", included: true },
          { text: "Ensamble de camas y otros", included: true },
          { text: "Instalación de 01 smart TV en pared", included: true },
        ],
        notes: [
          "Servicio incluye 8 horas de trabajo",
          "No incluye packing de pianos, obras de arte o pinturas de valor",
          "Las horas adicionales se cobran al precio regular",
        ],
        cta: "Reservar",
      },
    ],
  },

  faq: {
    label: "FAQ",
    title: "Preguntas frecuentes",
    subtitle:
      "Todo lo que necesitas saber antes de tu mudanza. Si no encuentras tu respuesta, estamos a una llamada de distancia.",
    items: [
      {
        question: "¿Cómo obtengo una cotización para mi mudanza?",
        answer:
          "Puedes llamarnos, escribirnos por WhatsApp o completar el formulario. Revisaremos el tamaño, la distancia y los servicios necesarios para enviarte una cotización clara en menos de 24 horas.",
      },
      {
        question: "¿Ofrecen servicios de packing o embalaje?",
        answer:
          "Sí. El Plan Estándar incluye packing básico con cobertor de colchón y 6 cajas re-utilizables. El Plan Premium incluye packing general con hasta 20 cajas. Ten en cuenta que no realizamos packing de pianos, obras de arte ni pinturas de valor.",
      },
      {
        question: "¿Mis pertenencias están aseguradas durante la mudanza?",
        answer:
          "Nuestro personal está entrenado para manipular tus pertenencias con el máximo cuidado. Usamos cobertores, materiales de protección y técnicas profesionales de carga. Consulta con nuestro equipo sobre opciones adicionales de cobertura para artículos de alto valor.",
      },
      {
        question: "¿Qué áreas de Miami cubren?",
        answer:
          "Cubrimos toda el área metropolitana de Miami, incluyendo Miami-Dade, Broward y Palm Beach. Para traslados fuera de estas áreas, contáctanos para evaluar la disponibilidad y tarifas.",
      },
      {
        question: "¿Con cuánta anticipación debo reservar mi mudanza?",
        answer:
          "Recomendamos reservar con al menos 1–2 semanas de anticipación para asegurar disponibilidad en tu fecha preferida. En temporada alta (verano y fin de mes) la demanda es mayor, así que entre más pronto reserves, mejor.",
      },
      {
        question: "¿Se mueven artículos especiales o de gran tamaño?",
        answer:
          "Manejamos la mayoría de los artículos del hogar incluyendo sofás grandes, electrodomésticos y sistemas de entretenimiento. El Plan Premium incluye la instalación de un smart TV en pared. Para pianos de cola, obras de arte o antigüedades valiosas, contáctanos para una evaluación especial.",
      },
    ],
    still_questions: "¿Tienes otra pregunta?",
    call: "Llámanos",
    whatsapp: "WhatsApp",
  },

  testimonials: {
    label: "Testimonios",
    title1: "Lo que dicen",
    title2: "nuestros clientes",
    subtitle:
      "Más de 500 familias en Miami han confiado en nosotros para su mudanza. Estas son sus historias.",
    items: [
      {
        name: "María Rodríguez",
        location: "Doral, Miami",
        initials: "MR",
        rating: 5,
        text: "Excelente servicio. El equipo llegó puntual, trabajó de manera muy profesional y cuidó cada uno de mis muebles como si fueran suyos. La mudanza que pensaba que sería un caos fue increíblemente fluida.",
      },
      {
        name: "Jorge Salinas",
        location: "Brickell, Miami",
        initials: "JS",
        rating: 5,
        text: "Contraté el Plan Estándar para mi apartamento de 2 habitaciones y quedé más que satisfecho. Las cajas re-utilizables son un detalle que marca la diferencia. Súper recomendados.",
      },
      {
        name: "Andrea López",
        location: "Coral Gables, Miami",
        initials: "AL",
        rating: 5,
        text: "La comunicación fue impecable desde el primer contacto. Me explicaron claramente el precio y respetaron la cotización. El equipo fue rápido, cuidadoso y muy amable. Sin duda los llamaré para mi próxima mudanza.",
      },
      {
        name: "Pedro González",
        location: "Hialeah, Miami",
        initials: "PG",
        rating: 5,
        text: "Segunda vez que uso sus servicios. La primera vez quedé tan contento que no dudé en llamarlos de nuevo. Profesionalismo de principio a fin, y el precio es muy justo para la calidad del servicio.",
      },
    ],
  },

  contact: {
    label: "Contáctanos",
    banner_title: "¿Listo para mudarte?",
    banner_subtitle:
      "Cuéntanos qué necesitas. Prepararemos una cotización clara y coordinaremos cada detalle de tu mudanza.",
    section_title: "Estamos aquí para ayudarte",
    section_subtitle:
      "Nuestro equipo está disponible de lunes a sábado de 8am a 7pm. Responderemos tu mensaje en menos de 24 horas.",
    info: {
      phone_label: "Teléfono",
      phone_value: "+1 (305) 555-0148",
      whatsapp_label: "WhatsApp",
      whatsapp_value: "Enviar mensaje",
      address_label: "Dirección",
      address_value: "Miami, FL — Atención con cita previa",
    },
    form: {
      title: "Solicita tu cotización gratis",
      name: "Nombre",
      name_placeholder: "Tu nombre",
      phone: "Teléfono",
      phone_placeholder: "(786) 000-0000",
      email: "Email",
      email_placeholder: "tu@email.com",
      service: "Servicio de interés",
      service_placeholder: "Selecciona un plan",
      service_options: [
        { value: "basica", label: "Mudanza Básica — $380" },
        { value: "estandar", label: "Plan Estándar — $700" },
        { value: "premium", label: "Plan Premium — $900" },
        { value: "otro", label: "Otro / No estoy seguro" },
      ],
      message: "Mensaje",
      message_placeholder:
        "Cuéntanos sobre tu mudanza: dirección de origen y destino, fecha aproximada, número de habitaciones...",
      submit: "Enviar solicitud",
      disclaimer: "Formulario de demostración: no se transmite ni almacena información.",
    },
  },

  cta: {
    title: "¿Listo para empezar?",
    subtitle:
      "Planifica tu próxima mudanza con un equipo atento, opciones flexibles y una cotización clara, gratis y sin compromiso.",
    see_services: "Ver servicios",
    free_quote: "Cotización gratis →",
  },

  footer: {
    description:
      "Tu socio de confianza para mudanzas en Miami. Personal profesional, precios transparentes y servicio de calidad en cada traslado.",
    services_title: "Servicios",
    services: [
      "Mudanza Básica",
      "Plan Estándar",
      "Plan Premium",
      "Packing y materiales",
      "Instalación de TV",
    ],
    contact_title: "Contacto",
    hours: "Lun–Sáb: 8:00am – 7:00pm",
    rights: "Todos los derechos reservados.",
  },
} as const;

export default es;

// Recursive helper: widens literal string/number/boolean to their base types,
// preserves readonly arrays (to match `as const`), and recurses into objects.
type Widen<T> = T extends string
  ? string
  : T extends number
  ? number
  : T extends boolean
  ? boolean
  : T extends ReadonlyArray<infer U>
  ? ReadonlyArray<Widen<U>>
  : T extends object
  ? { readonly [K in keyof T]: Widen<T[K]> }
  : T;

export type Dictionary = Widen<typeof es>;
