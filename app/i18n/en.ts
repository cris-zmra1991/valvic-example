import type { Dictionary } from "./es";

const en: Dictionary = {
  nav: {
    home: "Home",
    services: "Services",
    pricing: "Pricing",
    contact: "Contact",
    quote: "Free quote",
  },

  hero: {
    badge: "Available in Miami and metro area",
    title1: "Moving",
    title2: "made easy",
    subtitle:
      "Your home deserves the best care. We handle everything — from packing to installation — so you can focus on enjoying your new space.",
    features: [
      "Full moving service",
      "Professional, certified staff",
      "Competitive, transparent pricing",
      "Transport and materials included",
    ],
    cta_primary: "Get a free quote",
    cta_secondary: "View services →",
    stats: {
      label: "Why choose us",
      items: [
        { value: "500+", label: "Moves completed" },
        { value: "5★", label: "Average rating" },
        { value: "8h", label: "Average time" },
        { value: "100%", label: "Satisfied clients" },
      ],
      trust: "+500 families trust us",
      trust_bold: "+500 families",
    },
    phone_label: "Call us now",
  },

  services: {
    label: "Our services",
    title: "The reliable partner you need to plan, organize, and move your home",
    subtitle: "With complete peace of mind, from planning to the last piece of furniture.",
    cards: {
      full: {
        tag: "Most popular",
        title: "Full moving service",
        description: "Total management of your move from start to finish.",
        bullets: [
          "4 hours of work included",
          "No packing (available as an add-on)",
          "Extra hours at the regular rate",
        ],
      },
      local: {
        title: "Local moves in Miami",
        description: "Fast relocations within the Miami metro area.",
      },
      pricing: {
        title: "Competitive pricing",
        description: "Clear rates with no surprises. We know every dollar counts.",
      },
      transport: {
        title: "Transport & materials",
        description:
          "Reusable boxes, mattress covers, and all the materials needed to protect your belongings.",
      },
    },
  },

  howItWorks: {
    label: "How it works",
    title: "Stress-free moves with our proven process",
    subtitle:
      "Four simple steps to make your move a positive experience, not a headache.",
    steps: [
      {
        number: "01",
        title: "Request your quote",
        description:
          "Contact us by phone, WhatsApp, or our form. We reply within 24 hours with an exact, no-surprise price.",
      },
      {
        number: "02",
        title: "We coordinate the date",
        description:
          "We pick the best day and time together. Our team arrives on time with all the materials needed to protect your belongings.",
      },
      {
        number: "03",
        title: "We handle everything",
        description:
          "Disassembly, packing, loading, and transport. Our professional staff handles every item with maximum care.",
      },
      {
        number: "04",
        title: "Installation & delivery",
        description:
          "We assemble furniture, set up beds, and leave everything ready so you can enjoy your new home from day one.",
      },
    ],
    mission: {
      title: "Mission",
      text: "To build trust and peace of mind at every step of the moving process, providing a professional and human service that accompanies our clients through their new chapter.",
    },
    vision: {
      title: "Vision",
      text: "To be Miami's reference moving company, building a legacy of trust, excellence, and human connection with every home transition.",
    },
  },

  pricing: {
    label: "Our pricing",
    title1: "Transparent",
    title2: "pricing",
    see_all: "See all services",
    contact_us: "Contact us",
    disclaimer:
      "* All prices are in USD. Additional hours available at the agreed rate.\nDoes not include packing of pianos, artwork, or valuable paintings.",
    plans: [
      {
        id: "basica",
        name: "Basic Move",
        subtitle: "Small moves",
        price: "$380",
        popular: false,
        features: [
          { text: "Loading & unloading", included: true },
          { text: "Transport", included: true },
          { text: "2 professional helpers", included: true },
          { text: "Basic packing", included: false },
          { text: "Reusable boxes", included: false },
          { text: "Bed assembly", included: false },
        ],
        notes: [
          "Service includes only 4 hours of work",
          "Packing not included",
          "Extra hours at the regular rate",
        ],
        cta: "Book now",
      },
      {
        id: "estandar",
        name: "Standard Plan",
        subtitle: "Mid-size moves, 1–2 bedrooms",
        price: "$700",
        popular: true,
        features: [
          { text: "Loading & unloading", included: true },
          { text: "Basic packing / mattress cover", included: true },
          { text: "Transport", included: true },
          { text: "2 professional helpers", included: true },
          { text: "6 reusable boxes", included: true },
          { text: "Bed & furniture assembly", included: true },
        ],
        notes: [
          "Service includes 6 hours of work",
          "Does not include packing of pianos, artwork, or valuable paintings",
          "Plastic boxes delivered one week before the move",
        ],
        cta: "Book now — most popular",
      },
      {
        id: "premium",
        name: "Premium Plan",
        subtitle: "Full houses",
        price: "$900",
        popular: false,
        features: [
          { text: "Loading & unloading", included: true },
          { text: "Full packing", included: true },
          { text: "Transport", included: true },
          { text: "3 helpers", included: true },
          { text: "Up to 20 reusable boxes", included: true },
          { text: "Bed & furniture assembly", included: true },
          { text: "1 smart TV wall installation", included: true },
        ],
        notes: [
          "Service includes 8 hours of work",
          "Does not include packing of pianos, artwork, or valuable paintings",
          "Extra hours charged at the regular rate",
        ],
        cta: "Book now",
      },
    ],
  },

  faq: {
    label: "FAQ",
    title: "Frequently Asked Questions",
    subtitle:
      "Everything you need to know before your move. If you can't find your answer, we're just a call away.",
    items: [
      {
        question: "How do I get a quote for my move?",
        answer:
          "It's simple. You can call us at 1(786) 304-5882, send us a WhatsApp message, or fill out the contact form. We'll reply within 24 hours with an exact price and no hidden fees.",
      },
      {
        question: "Do you offer packing services?",
        answer:
          "Yes. The Standard Plan includes basic packing with a mattress cover and 6 reusable boxes. The Premium Plan includes full packing with up to 20 boxes. Please note we do not pack pianos, artwork, or valuable paintings.",
      },
      {
        question: "Is my stuff insured during the move?",
        answer:
          "Our team is trained to handle your belongings with the utmost care. We use covers, protective materials, and professional loading techniques. Ask our team about additional coverage options for high-value items.",
      },
      {
        question: "What areas of Miami do you serve?",
        answer:
          "We cover the entire Miami metro area, including Miami-Dade, Broward, and Palm Beach counties. For moves outside these areas, contact us to check availability and rates.",
      },
      {
        question: "When should I book my move?",
        answer:
          "We recommend booking at least 1–2 weeks in advance to secure your preferred date. During peak season (summer and end of month) demand is higher, so the sooner you book, the better.",
      },
      {
        question: "Do you move specialty or oversized items?",
        answer:
          "We handle most household items including large sofas, appliances, and entertainment systems. The Premium Plan includes one smart TV wall installation. For grand pianos, fine art, or valuable antiques, contact us for a special assessment.",
      },
    ],
    still_questions: "Still have a question?",
    call: "Call us",
    whatsapp: "WhatsApp",
  },

  testimonials: {
    label: "Testimonials",
    title1: "What our",
    title2: "customers say",
    subtitle:
      "Over 500 families in Miami have trusted us with their move. Here are their stories.",
    items: [
      {
        name: "María Rodríguez",
        location: "Doral, Miami",
        initials: "MR",
        rating: 5,
        text: "Excellent service. The team arrived on time, worked very professionally and took care of every piece of furniture as if it were their own. The move I thought would be chaos was incredibly smooth.",
      },
      {
        name: "Jorge Salinas",
        location: "Brickell, Miami",
        initials: "JS",
        rating: 5,
        text: "I booked the Standard Plan for my 2-bedroom apartment and was more than satisfied. The reusable boxes are a nice touch that makes a real difference. Highly recommended.",
      },
      {
        name: "Andrea López",
        location: "Coral Gables, Miami",
        initials: "AL",
        rating: 5,
        text: "Communication was flawless from the first contact. They gave me an exact price and stuck to it. The guys are fast, careful, and very friendly. I'll definitely call them for my next move.",
      },
      {
        name: "Pedro González",
        location: "Hialeah, Miami",
        initials: "PG",
        rating: 5,
        text: "Second time using their services. The first time I was so happy I didn't hesitate to call them again. Professionalism from start to finish, and the price is very fair for the quality of service.",
      },
    ],
  },

  contact: {
    label: "Contact us",
    banner_title: "Ready to move?",
    banner_subtitle:
      "Let's talk. We'll give you an exact quote with no commitment and coordinate everything for a perfect move.",
    section_title: "We're here to help",
    section_subtitle:
      "Our team is available Monday to Saturday, 8am to 7pm. We'll reply to your message within 24 hours.",
    info: {
      phone_label: "Phone",
      phone_value: "1(786) 304-5882",
      whatsapp_label: "WhatsApp",
      whatsapp_value: "Send a message",
      address_label: "Address",
      address_value: "142 NW 37th Street, Miami 33127",
    },
    form: {
      title: "Request your free quote",
      name: "Name",
      name_placeholder: "Your name",
      phone: "Phone",
      phone_placeholder: "(786) 000-0000",
      email: "Email",
      email_placeholder: "you@email.com",
      service: "Service of interest",
      service_placeholder: "Select a plan",
      service_options: [
        { value: "basica", label: "Basic Move — $380" },
        { value: "estandar", label: "Standard Plan — $700" },
        { value: "premium", label: "Premium Plan — $900" },
        { value: "otro", label: "Other / Not sure" },
      ],
      message: "Message",
      message_placeholder:
        "Tell us about your move: origin and destination address, approximate date, number of rooms...",
      submit: "Send request",
      disclaimer: "We'll reply within 24 hours. No spam, no commitment.",
    },
  },

  cta: {
    title: "Ready to get started?",
    subtitle:
      "Join the 500+ families in Miami who have already trusted Valvic for their move. Free quote, no commitment.",
    see_services: "See services",
    free_quote: "Free quote →",
  },

  footer: {
    description:
      "Your trusted moving partner in Miami. Professional staff, transparent pricing, and quality service on every move.",
    services_title: "Services",
    services: [
      "Basic Move",
      "Standard Plan",
      "Premium Plan",
      "Packing & materials",
      "TV installation",
    ],
    contact_title: "Contact",
    hours: "Mon–Sat: 8:00am – 7:00pm",
    rights: "All rights reserved.",
  },
};

export default en;
