export type Language = 'en' | 'es';

export const translations = {
  en: {
    // Navigation
    nav: {
      about: 'About',
      team: 'Team',
      services: 'Services',
      properties: 'Properties',
      testimonials: 'Testimonials',
      booking: 'Book Consultation',
      workWithUs: 'Work With Us',
      bookConsultation: 'Book Consultation',
      contact: 'Contact',
      marketStudy: 'Market Study',
    },

    // Screen reader labels
    a11y: {
      skipToContent: 'Skip to main content',
      scrollToAbout: 'Scroll to About section',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageSelection: 'Language selection',
      bookOnCalendly: 'Book a free consultation on Calendly',
      previousImage: 'Previous image of',
      nextImage: 'Next image of',
      viewImage: 'View image',
      of: 'of',
      vacationRentalIn: 'vacation rental in',
      propertyNavigation: 'Property navigation',
      viewProperty: 'View property',
    },

    // Hero Section
    hero: {
      headline1: 'Your Property,',
      headline2: 'Our Passion',
      subtitle: 'Professional property management for Airbnb. Maximize your revenue without the hassle.',
      cta: 'Book Your Free Consultation',
      card: {
        yourProperty: 'Your Property',
        location: 'Guanacaste, Costa Rica',
        occupancy: 'Occupancy',
        rating: 'Rating',
        income: 'Income',
        managedBy: 'Managed by Hostmate',
        superhost: 'Superhost',
        support: 'Support',
      },
      scrollMore: 'Discover more',
    },

    // About Section
    about: {
      headline1: 'Your Trusted',
      headline2: 'Partner',
      paragraph1: 'We are a company dedicated to property management for Airbnb. Our main goal is to provide real estate investors and independent owners the opportunity to',
      paragraph1Highlight: 'generate profitability',
      paragraph1End: 'with their investments.',
      paragraph2: 'At Hostmate, we provide you with the best co-host for your properties, advise you on how to become a',
      paragraph2Highlight: 'Superhost',
      paragraph2End: ', and offer a variety of services to keep your properties in excellent condition.',
      link: 'Discover our services',
      stats: {
        properties: 'Properties',
        satisfaction: 'Satisfaction',
        rating: 'Rating',
        support: 'Support',
      },
      cta: {
        title: 'Ready to get started?',
        subtitle: 'Book a free consultation',
      },
    },

    // Team Section
    team: {
      headline: 'Know the',
      headlineHighlight: 'Team',
      vanessa: {
        name: 'Vanessa',
        role: 'Founder',
        greeting: 'Hello, my name is Vanessa.',
        bio: 'Based in Costa Rica, with a strong connection to Guanacaste, I am inspired by the region\'s lifestyle and culture.\n\nMy professional background includes systems configuration, finance, and customer experience. I personally manage your listings to ensure operational efficiency, high quality, and profit improvement.\n\nFor me, every property is more than an asset—it is an opportunity to blend strategy, creativity, and genuine hospitality into meaningful guest experiences, creating value and purpose for you, your guests, and Hostmate.',
      },
    },

    // Services Section
    services: {
      headline: 'Our Services',
      items: [
        {
          title: 'Property Listing',
          description: 'Your property will be listed on Airbnb and set up to get the most bookings.',
        },
        {
          title: 'Calendar Optimization',
          description: 'Your property calendar will always be updated and synchronized.',
        },
        {
          title: 'Rate Optimization',
          description: 'Your rates are always optimized, including seasonal rate adjustments and the management of discounts and pricing policies.',
        },
        {
          title: 'Property Marketing',
          description: 'Your property will receive additional advertising on social media and our website for greater visibility.',
        },
        {
          title: 'Guest Communication',
          description: 'Daily response to guest inquiries through the platform.',
        },
        {
          title: 'Market Research',
          description: 'Market review by area to determine the best possible price for your property.',
        },
        {
          title: 'Professional Photography',
          description: 'Professional photos of your property for better presentation and marketing.',
        },
        {
          title: 'Housekeeping',
          description: 'Cleaning staff with high quality standards and customer service.',
        },
        {
          title: 'Airbnb Listing Setup from Scratch',
          description: 'We create your listing from scratch based on the market study, photography, calendar and rate setup, and the configuration for tax reporting, charges and payouts.',
        },
        {
          title: 'Accounting Advisory',
          description: 'We work with accountants who have more than 10 years of experience in tax matters for lodging, and we will give you the best option so you always stay up to date with your tax obligations.',
        },
      ],
    },

    // Properties Section
    properties: {
      headline: 'Featured Properties',
      subtitle: 'Discover the beautiful properties we manage across Costa Rica',
      viewListing: 'View Listing',
      viewOnAirbnb: 'View on Airbnb',
      perMonth: '/month',
      bedrooms: 'Bedrooms',
      bathrooms: 'Bathrooms',
      guests: 'Guests',
      aboutSpace: 'About this space',
      location: 'Location',
      accommodationType: 'Accommodation Type',
      monthlyRate: 'Monthly Rate',
      rating: 'rating',
      reviews: 'reviews',
      filterAll: 'All',
      filterEntireHome: 'Entire Home',
      filterApartment: 'Apartment',
      filterCondo: 'Condominium',
      filterPrivateRoom: 'Private Room',
      noProperties: 'No properties found matching your criteria.',
    },

    // Testimonials Section
    testimonials: {
      headline: 'What Our',
      headlineHighlight: 'Guests Say',
      subtitle: 'Real experiences from guests who\'ve stayed at properties managed by Hostmate.',
      noReviews: 'No reviews yet. Be the first to share your experience!',
      formTitle: 'Share Your Experience',
      formSubtitle: 'Stayed at one of our properties? We\'d love to hear about it.',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Sarah M.',
      countryLabel: 'City & Country',
      countryPlaceholder: 'e.g. Austin, Texas',
      emailLabel: 'Email (optional, not displayed)',
      emailPlaceholder: 'your@email.com',
      reviewLabel: 'Your Review',
      reviewPlaceholder: 'Tell us about your stay\u2026',
      charCount: 'characters remaining',
      submit: 'Submit Review',
      submitting: 'Submitting\u2026',
      successTitle: 'Thank you!',
      successMessage: 'Your review has been submitted and will appear after approval.',
      errorMessage: 'Something went wrong. Please try again.',
    },

    // Booking Section
    booking: {
      headline: 'Book Your',
      headlineHighlight: 'Free Consultation',
      subtitle: 'Book a free 1:1 session to define your needs and create a tailored plan. No commitment, just a conversation about how we can help you.',
      benefits: [
        '100% free consultation',
        'Property analysis',
        'Personalized plan',
        'No commitment',
      ],
      cta: 'Book Consultation',
      altContact: 'Prefer to contact us directly?',
    },

    // Work With Us Section
    workWithUs: {
      headline: 'Work With Us',
      subtitle: 'Are you passionate about hospitality and property management? We are looking for talented individuals to join our growing team. Apply today and become part of the Hostmate family.',
      buttonText: 'Be Part of Hostmate',
    },

    // Market study page
    marketStudy: {
      path: '/market-study/',
      serviceLink: "See what's included and pricing",
      band: {
        headline: 'Know what your property can earn',
        text: 'Our Market & Revenue Potential Study projects your income, occupancy and rates against similar properties nearby. $50, delivered in about 8–15 days.',
        cta: 'See the study',
      },
      homeLabel: 'Hostmate home',
      headline: 'Market & Revenue Potential Study',
      intro: 'Know what your property can earn before you price it, with a clear projection built on its location, features and nearby competition.',
      price: '$50',
      priceNote: 'USD',
      delivery: 'Delivery in about 8–15 days',
      payCta: 'How to pay',
      includedTitle: 'What does our Market & Revenue Potential Study include?',
      items: [
        {
          title: 'Property evaluation',
          description: 'Analysis of the features, capacity, location, amenities and market segment.',
        },
        {
          title: 'Revenue potential',
          description: 'Estimate of annual gross revenue, average occupancy, average daily rate (ADR) and nights sold.',
        },
        {
          title: 'Monthly revenue projection',
          description: 'Breakdown of estimated revenue and occupancy across the 12 months of the year, accounting for seasonality.',
        },
        {
          title: 'Recommended rate structure',
          description: 'Pricing strategy for high, mid and low season, Holy Week and weekends.',
        },
        {
          title: 'Direct competition analysis',
          description: 'Comparison with similar properties in the area, including rates, estimated occupancy, ratings, projected revenue and positioning.',
        },
        {
          title: 'Amenities and differentiators analysis',
          description: 'Identification of high-value features and opportunities to make the property more competitive.',
        },
        {
          title: 'Strategic positioning',
          description: 'Assessment of the market segment, competitive advantages and opportunities to stand out from other properties.',
        },
        {
          title: 'Profitability scenarios',
          description: 'Financial projections under conservative, base and optimistic scenarios to visualize different income possibilities.',
        },
      ],
      payTitle: 'How to pay',
      steps: [
        'Pay by SINPE Móvil or bank transfer.',
        'Send your receipt to Vanessa on WhatsApp.',
        'Vanessa contacts you to collect your property details. Delivery takes about 8–15 days.',
      ],
      sinpeTitle: 'SINPE Móvil',
      bankTitle: 'Bank transfer (USD)',
      labels: {
        number: 'Number',
        amount: 'Amount',
        name: 'Name',
        holder: 'Account holder',
        bank: 'Bank',
        account: 'BAC account number',
        iban: 'IBAN',
        currency: 'Currency',
      },
      sinpeAmount: '₡25,000',
      copy: 'Copy',
      copied: 'Copied',
      nameNote: 'Write your full name in the transfer description so Vanessa can match your payment.',
      whatsappCta: 'Send receipt on WhatsApp',
      whatsappMessage: 'Hi Vanessa! I just paid for the Market & Revenue Potential Study. Here is my receipt.',
    },

    // Footer
    footer: {
      description: 'Your trusted partner for property management in Costa Rica. Maximize your revenue without the hassle.',
      contact: 'Contact',
      linksTitle: 'Links',
      links: {
        about: 'About Us',
        services: 'Services',
        properties: 'Properties',
        marketStudy: 'Market Study',
        booking: 'Book Consultation',
      },
      rights: 'All rights reserved.',
    },

    // Meta
    meta: {
      title: 'Property Management in Nosara & Guanacaste | Hostmate Costa Rica',
      description: 'Airbnb & vacation rental management in Nosara, Guanacaste. We handle listings, guest communication, cleaning & marketing. Book a free consultation.',
    },
  },

  es: {
    // Navigation
    nav: {
      about: 'Nosotros',
      team: 'Equipo',
      services: 'Servicios',
      properties: 'Propiedades',
      testimonials: 'Testimonios',
      booking: 'Agendar Consulta',
      workWithUs: 'Trabaja con Nosotros',
      bookConsultation: 'Agendar Consulta',
      contact: 'Contacto',
      marketStudy: 'Estudio de Mercado',
    },

    // Screen reader labels
    a11y: {
      skipToContent: 'Saltar al contenido principal',
      scrollToAbout: 'Ir a la sección Nosotros',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      languageSelection: 'Selección de idioma',
      bookOnCalendly: 'Agenda una consulta gratuita en Calendly',
      previousImage: 'Imagen anterior de',
      nextImage: 'Imagen siguiente de',
      viewImage: 'Ver imagen',
      of: 'de',
      vacationRentalIn: 'alquiler vacacional en',
      propertyNavigation: 'Navegación de propiedades',
      viewProperty: 'Ver propiedad',
    },

    // Hero Section
    hero: {
      headline1: 'Tu Propiedad,',
      headline2: 'Nuestra Pasión',
      subtitle: 'Administración profesional de alojamientos para Airbnb. Maximiza tu rentabilidad sin preocupaciones.',
      cta: 'Agenda tu Consulta Gratis',
      card: {
        yourProperty: 'Tu Propiedad',
        location: 'Guanacaste, Costa Rica',
        occupancy: 'Ocupación',
        rating: 'Rating',
        income: 'Ingresos',
        managedBy: 'Administrado por Hostmate',
        superhost: 'Superhost',
        support: 'Soporte',
      },
      scrollMore: 'Descubre más',
    },

    // About Section
    about: {
      headline1: 'Tu Socio de',
      headline2: 'Confianza',
      paragraph1: 'Somos una empresa dedicada a la administración de alojamientos para Airbnb. Nuestro principal objetivo es brindarle a inversionistas inmobiliarios y dueños independientes la oportunidad de',
      paragraph1Highlight: 'generar rentabilidad',
      paragraph1End: 'con sus inversiones.',
      paragraph2: 'En Hostmate te brindamos el mejor co-anfitrión para tus propiedades, además te asesoramos en cómo llegar a ser un',
      paragraph2Highlight: 'súper anfitrión',
      paragraph2End: 'y te brindamos una variedad de servicios para que las propiedades se encuentren siempre en buen estado.',
      link: 'Conoce nuestros servicios',
      stats: {
        properties: 'Propiedades',
        satisfaction: 'Satisfacción',
        rating: 'Rating',
        support: 'Soporte',
      },
      cta: {
        title: '¿Listo para empezar?',
        subtitle: 'Agenda una consulta gratuita',
      },
    },

    // Team Section
    team: {
      headline: 'Conozca a Nuestro',
      headlineHighlight: 'Equipo',
      vanessa: {
        name: 'Vanessa',
        role: 'Fundadora',
        greeting: 'Hola, mi nombre es Vanessa.',
        bio: 'Resido en Costa Rica, con una fuerte conexión con Guanacaste, me inspira el estilo de vida y la cultura de la región.\n\nMi experiencia profesional incluye configuración de sistemas, finanzas y experiencia del cliente. Gestiono personalmente sus listados para garantizar eficiencia operativa, alta calidad y mejora de rentabilidad.\n\nPara mí, cada propiedad es más que un activo—es una oportunidad de combinar estrategia, creatividad y hospitalidad genuina en experiencias significativas para los huéspedes, creando valor y propósito para usted, sus huéspedes y Hostmate.',
      },
    },

    // Services Section
    services: {
      headline: 'Nuestros Servicios',
      items: [
        {
          title: 'Publicación de la Propiedad',
          description: 'Tu alojamiento estará publicado en Airbnb y configurado para obtener la mayor cantidad de reservas.',
        },
        {
          title: 'Optimización de Calendarios',
          description: 'El calendario de tu alojamiento estará siempre actualizado y sincronizado.',
        },
        {
          title: 'Optimización de Tarifas',
          description: 'Las tarifas siempre son optimizadas, esto incluye ajuste de tarifas por temporada, manejo de descuentos y políticas en las tarifas.',
        },
        {
          title: 'Publicidad del Alojamiento',
          description: 'Tu alojamiento recibirá publicidad adicional en redes sociales y en nuestra página web para mayor visibilidad.',
        },
        {
          title: 'Comunicación con Huéspedes',
          description: 'Respuesta de consultas de huéspedes diariamente por medio de la plataforma.',
        },
        {
          title: 'Estudio de Mercado',
          description: 'Revisión del mercado según la zona para definir el mejor precio posible del alojamiento.',
        },
        {
          title: 'Fotografías Profesionales',
          description: 'Fotografías profesionales del alojamiento para una mejor presentación y publicidad.',
        },
        {
          title: 'Housekeeping',
          description: 'Personal de limpieza con altos estándares de calidad y servicio al cliente.',
        },
        {
          title: 'Creación de Anuncios en Airbnb desde Cero',
          description: 'Brindamos la creación de anuncios desde cero tomando en cuenta el estudio de mercado, fotografías, configuración de calendarios y tarifas, y configuración para la declaración de impuestos, cobros y pagos.',
        },
        {
          title: 'Asesoría Contable',
          description: 'Trabajamos con contadores con más de 10 años de experiencia en asuntos tributarios para alojamientos. Te brindaremos la mejor opción para que siempre estés al día con tus responsabilidades tributarias.',
        },
      ],
    },

    // Properties Section
    properties: {
      headline: 'Propiedades Destacadas',
      subtitle: 'Descubre las hermosas propiedades que administramos en Costa Rica',
      viewListing: 'Ver Anuncio',
      viewOnAirbnb: 'Ver en Airbnb',
      perMonth: '/mes',
      bedrooms: 'Habitaciones',
      bathrooms: 'Baños',
      guests: 'Huéspedes',
      aboutSpace: 'Sobre este espacio',
      location: 'Ubicación',
      accommodationType: 'Tipo de Alojamiento',
      monthlyRate: 'Precio Mensual',
      rating: 'calificación',
      reviews: 'reseñas',
      filterAll: 'Todos',
      filterEntireHome: 'Casa Completa',
      filterApartment: 'Apartamento',
      filterCondo: 'Condominio',
      filterPrivateRoom: 'Habitación Privada',
      noProperties: 'No se encontraron propiedades que coincidan con tu búsqueda.',
    },

    // Testimonials Section
    testimonials: {
      headline: 'Lo Que Dicen',
      headlineHighlight: 'Nuestros Huéspedes',
      subtitle: 'Experiencias reales de huéspedes que se han hospedado en propiedades administradas por Hostmate.',
      noReviews: 'Aún no hay reseñas. ¡Sé el primero en compartir tu experiencia!',
      formTitle: 'Comparte Tu Experiencia',
      formSubtitle: '¿Te hospedaste en una de nuestras propiedades? Nos encantaría saber cómo fue tu experiencia.',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'ej. María G.',
      countryLabel: 'Ciudad y País',
      countryPlaceholder: 'ej. San José, Costa Rica',
      emailLabel: 'Correo (opcional, no se muestra)',
      emailPlaceholder: 'tu@correo.com',
      reviewLabel: 'Tu Reseña',
      reviewPlaceholder: 'Cu\u00e9ntanos sobre tu estad\u00eda\u2026',
      charCount: 'caracteres restantes',
      submit: 'Enviar Reseña',
      submitting: 'Enviando\u2026',
      successTitle: '¡Gracias!',
      successMessage: 'Tu reseña ha sido enviada y aparecerá después de ser aprobada.',
      errorMessage: 'Algo salió mal. Por favor, intenta de nuevo.',
    },

    // Booking Section
    booking: {
      headline: 'Agenda tu Consulta',
      headlineHighlight: 'Gratuita',
      subtitle: 'Agenda una sesión 1:1 gratuita para definir tus necesidades y hacerte un plan a la medida. Sin compromiso, solo conversamos sobre cómo podemos ayudarte.',
      benefits: [
        'Consulta 100% gratuita',
        'Análisis de tu propiedad',
        'Plan personalizado',
        'Sin compromiso',
      ],
      cta: 'Agendar Consulta',
      altContact: '¿Prefieres contactarnos directamente?',
    },

    // Work With Us Section
    workWithUs: {
      headline: 'Trabaja con Nosotros',
      subtitle: '¿Te apasiona la hospitalidad y la administración de propiedades? Estamos buscando personas talentosas para unirse a nuestro equipo en crecimiento. Aplica hoy y forma parte de la familia Hostmate.',
      buttonText: 'Sé Parte de Hostmate',
    },

    // Market study page
    marketStudy: {
      path: '/es/estudio-de-mercado/',
      serviceLink: 'Ver qué incluye y precio',
      band: {
        headline: 'Conozca cuánto puede generar su propiedad',
        text: 'Nuestro Estudio de Mercado y Potencial de Ingresos proyecta sus ingresos, ocupación y tarifas frente a propiedades similares de la zona. $50, entregado en aproximadamente 8–15 días.',
        cta: 'Ver el estudio',
      },
      homeLabel: 'Inicio de Hostmate',
      headline: 'Estudio de Mercado y Potencial de Ingresos',
      intro: 'Conozca cuánto puede generar su propiedad antes de fijar precios, con una proyección basada en su ubicación, características y competencia cercana.',
      price: '$50',
      priceNote: 'USD',
      delivery: 'Entrega en aproximadamente 8–15 días',
      payCta: 'Cómo pagar',
      includedTitle: '¿Qué incluye nuestro Estudio de Mercado y Potencial de Ingresos?',
      items: [
        {
          title: 'Evaluación de la propiedad',
          description: 'Análisis de las características, capacidad, ubicación, amenidades y segmento de mercado.',
        },
        {
          title: 'Proyección de ingresos (Revenue Potential)',
          description: 'Estimación de ingresos brutos anuales, ocupación promedio, tarifa diaria promedio (ADR) y noches vendidas.',
        },
        {
          title: 'Proyección mensual de ingresos',
          description: 'Desglose de ingresos y ocupación estimada durante los 12 meses del año, considerando la estacionalidad.',
        },
        {
          title: 'Estructura de tarifas recomendada',
          description: 'Estrategia de precios por temporada alta, media, baja, Semana Santa y fines de semana.',
        },
        {
          title: 'Análisis de competencia directa',
          description: 'Comparación con propiedades similares en la zona, incluyendo tarifas, ocupación estimada, calificaciones, ingresos proyectados y posicionamiento.',
        },
        {
          title: 'Análisis de amenidades y diferenciadores',
          description: 'Identificación de características de alto valor comercial y oportunidades para incrementar la competitividad de la propiedad.',
        },
        {
          title: 'Posicionamiento estratégico',
          description: 'Evaluación del segmento de mercado, ventajas competitivas y oportunidades para destacar frente a otras propiedades.',
        },
        {
          title: 'Escenarios de rentabilidad',
          description: 'Proyecciones financieras bajo escenarios conservador, base y optimista para visualizar diferentes posibilidades de ingresos.',
        },
      ],
      payTitle: 'Cómo pagar',
      steps: [
        'Pague por SINPE Móvil o transferencia bancaria.',
        'Envíe su comprobante a Vanessa por WhatsApp.',
        'Vanessa se pondrá en contacto con usted para recopilar los datos de su propiedad. La entrega toma aproximadamente 8–15 días.',
      ],
      sinpeTitle: 'SINPE Móvil',
      bankTitle: 'Transferencia bancaria (USD)',
      labels: {
        number: 'Número',
        amount: 'Monto',
        name: 'Nombre',
        holder: 'Titular de la cuenta',
        bank: 'Banco',
        account: 'Número de cuenta BAC',
        iban: 'IBAN',
        currency: 'Moneda',
      },
      sinpeAmount: '₡25.000',
      copy: 'Copiar',
      copied: 'Copiado',
      nameNote: 'Escriba su nombre completo en la descripción de la transferencia para que Vanessa pueda identificar su pago.',
      whatsappCta: 'Enviar comprobante por WhatsApp',
      whatsappMessage: '¡Hola Vanessa! Acabo de pagar el Estudio de Mercado y Potencial de Ingresos. Le adjunto el comprobante.',
    },

    // Footer
    footer: {
      description: 'Tu socio de confianza para la administración de propiedades en Costa Rica. Maximiza tu rentabilidad sin preocupaciones.',
      contact: 'Contacto',
      linksTitle: 'Enlaces',
      links: {
        about: 'Sobre Nosotros',
        services: 'Servicios',
        properties: 'Propiedades',
        marketStudy: 'Estudio de Mercado',
        booking: 'Agendar Consulta',
      },
      rights: 'Todos los derechos reservados.',
    },

    // Meta
    meta: {
      title: 'Administración de Propiedades en Nosara y Guanacaste | Hostmate Costa Rica',
      description: 'Administración de alquileres vacacionales y Airbnb en Nosara, Guanacaste. Gestionamos listados, comunicación con huéspedes, limpieza y marketing. Agenda una consulta gratis.',
    },
  },
} as const;

// Define Translations as a type that accepts either language's structure
export type Translations = (typeof translations)[Language];
