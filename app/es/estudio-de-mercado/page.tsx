import type { Metadata } from 'next';
import { MarketStudyPage } from '@/components/MarketStudyPage';

const title = 'Estudio de Mercado y Potencial de Ingresos | Hostmate Costa Rica';
const description = 'Conozca cuánto puede generar su alquiler vacacional en Costa Rica. Estudio de Mercado y Potencial de Ingresos por $50, entregado en aproximadamente 8–15 días.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://hostmatecostarica.com/es/estudio-de-mercado/",
    languages: {
      en: "https://hostmatecostarica.com/market-study/",
      es: "https://hostmatecostarica.com/es/estudio-de-mercado/",
      "x-default": "https://hostmatecostarica.com/market-study/",
    },
  },
  openGraph: {
    title,
    description,
    url: "https://hostmatecostarica.com/es/estudio-de-mercado/",
    siteName: "Hostmate Costa Rica",
    images: [
      {
        url: "https://hostmatecostarica.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hostmate Costa Rica",
      },
    ],
    locale: "es_CR",
    alternateLocale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://hostmatecostarica.com/images/og-image.jpg"],
  },
};

export default function Page() {
  return <MarketStudyPage language="es" />;
}
