export type AccommodationType = 'entire_home' | 'apartment' | 'private_room' | 'shared_room' | 'condo';

export type ExternalPlatform = 'airbnb' | 'booking' | 'vrbo' | 'other';

export interface Property {
  id: string;
  name: {
    en: string;
    es: string;
  };
  accommodationType: AccommodationType;
  location: {
    en: string;
    es: string;
  };
  monthlyPrice?: string;
  priceNotes?: {
    en: string;
    es: string;
  };
  images: string[];
  externalUrl: string;
  externalPlatform: ExternalPlatform;
  features?: {
    bedrooms?: number;
    beds?: number;
    bathrooms?: number;
    guests?: number;
  };
  rating?: number;
  reviewCount?: number;
}

// Accommodation type labels for translations
export const accommodationTypeLabels = {
  entire_home: {
    en: 'Entire Home',
    es: 'Casa Completa',
  },
  apartment: {
    en: 'Apartment',
    es: 'Apartamento',
  },
  private_room: {
    en: 'Private Room',
    es: 'Habitación Privada',
  },
  shared_room: {
    en: 'Shared Room',
    es: 'Habitación Compartida',
  },
  condo: {
    en: 'Condominium',
    es: 'Condominio',
  },
};

// Properties data - easily editable by the client
export const properties: Property[] = [
  {
    id: 'casa-mafuaye',
    name: {
      en: 'Casa Mafuáye',
      es: 'Casa Mafuáye',
    },
    accommodationType: 'entire_home',
    location: {
      en: 'Nosara, Guanacaste',
      es: 'Nosara, Guanacaste',
    },
    monthlyPrice: '$2,300',
    priceNotes: {
      en: '+ electricity',
      es: '+ electricidad',
    },
    images: [
      '/images/properties/casa-mafuaye-piscina.webp',
      '/images/properties/casa-mafuaye-1.webp',
      '/images/properties/casa-mafuaye-2.webp',
      '/images/properties/casa-mafuaye-3.webp',
      '/images/properties/casa-mafuaye-4.webp',
      '/images/properties/casa-mafuaye-5.webp',
      '/images/properties/casa-mafuaye-6.webp',
      '/images/properties/casa-mafuaye-7.webp',
      '/images/properties/casa-mafuaye-8.webp',
    ],
    externalUrl: 'https://www.airbnb.es/rooms/778490681170620001',
    externalPlatform: 'airbnb',
    features: {
      guests: 6,
      bedrooms: 3,
      beds: 3,
      bathrooms: 2,
    },
    rating: 4.96,
    reviewCount: 25,
  },
  {
    id: 'become-nosara-luxury',
    name: {
      en: 'Luxury Condo at Become Nosara',
      es: 'Condominio de Lujo en Become Nosara',
    },
    accommodationType: 'condo',
    location: {
      en: 'La Esperanza, Nosara, Guanacaste',
      es: 'La Esperanza, Nosara, Guanacaste',
    },
    monthlyPrice: '$3,000',
    images: [
      '/images/properties/become-nosara-1.webp',
    ],
    externalUrl: 'https://bluewaterpropertiesofcostarica.com/costa-rica-real-estate/property/luxury-condos-become-nosara/',
    externalPlatform: 'other',
    features: {
      bedrooms: 2,
      bathrooms: 2,
    },
  },
  {
    id: 'playa-pelada-home',
    name: {
      en: '3 Bedroom Home in Playa Pelada',
      es: 'Casa de 3 Habitaciones en Playa Pelada',
    },
    accommodationType: 'entire_home',
    location: {
      en: 'Playa Pelada, Nosara, Guanacaste',
      es: 'Playa Pelada, Nosara, Guanacaste',
    },
    monthlyPrice: '$2,800',
    images: [
      '/images/properties/playa-pelada-1.webp',
    ],
    externalUrl: 'https://www.airbnb.com/l/dCIJ3UkR',
    externalPlatform: 'airbnb',
    features: {
      bedrooms: 3,
      guests: 5,
    },
    rating: 4.62,
    reviewCount: 13,
  },
  {
    id: 'villa-toscana',
    name: {
      en: 'Villa Toscana with Private Pool',
      es: 'Villa Toscana con Piscina Privada',
    },
    accommodationType: 'entire_home',
    location: {
      en: 'Santa Cruz, Guanacaste',
      es: 'Santa Cruz, Guanacaste',
    },
    images: [
      '/images/properties/villa-toscana-1.webp',
      '/images/properties/villa-toscana-2.webp',
      '/images/properties/villa-toscana-3.webp',
      '/images/properties/villa-toscana-4.webp',
      '/images/properties/villa-toscana-5.webp',
      '/images/properties/villa-toscana-6.webp',
      '/images/properties/villa-toscana-7.webp',
      '/images/properties/villa-toscana-8.webp',
      '/images/properties/villa-toscana-9.webp',
      '/images/properties/villa-toscana-10.webp',
      '/images/properties/villa-toscana-11.webp',
    ],
    externalUrl: 'https://www.airbnb.com/rooms/1780076146892529253',
    externalPlatform: 'airbnb',
    features: {
      guests: 7,
      bedrooms: 2,
      beds: 4,
      bathrooms: 2,
    },
    rating: 4.75,
    reviewCount: 8,
  },
  {
    id: 'casita-mia',
    name: {
      en: 'Casita Mía with Private Pool',
      es: 'Casita Mía con Piscina Privada',
    },
    accommodationType: 'entire_home',
    location: {
      en: 'Matapalo, Santa Cruz, Guanacaste',
      es: 'Matapalo, Santa Cruz, Guanacaste',
    },
    images: [
      '/images/properties/casita-mia-1.webp',
      '/images/properties/casita-mia-2.webp',
      '/images/properties/casita-mia-3.webp',
      '/images/properties/casita-mia-4.webp',
      '/images/properties/casita-mia-5.webp',
      '/images/properties/casita-mia-6.webp',
      '/images/properties/casita-mia-7.webp',
      '/images/properties/casita-mia-8.webp',
    ],
    externalUrl: 'https://www.airbnb.com/rooms/1811737668948471094',
    externalPlatform: 'airbnb',
    features: {
      guests: 4,
      bedrooms: 2,
      beds: 3,
      bathrooms: 1,
    },
  },
];
