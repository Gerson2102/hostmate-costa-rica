import type { Metadata } from 'next';
import { MarketStudyPage } from '@/components/MarketStudyPage';

const title = 'Market & Revenue Potential Study | Hostmate Costa Rica';
const description = 'Find out what your Costa Rica vacation rental can earn. Market & Revenue Potential Study for $50, delivered in about 8–15 days.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://hostmatecostarica.com/market-study/",
    languages: {
      en: "https://hostmatecostarica.com/market-study/",
      es: "https://hostmatecostarica.com/es/estudio-de-mercado/",
      "x-default": "https://hostmatecostarica.com/market-study/",
    },
  },
  openGraph: {
    title,
    description,
    url: "https://hostmatecostarica.com/market-study/",
    siteName: "Hostmate Costa Rica",
    images: [
      {
        url: "https://hostmatecostarica.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hostmate Costa Rica",
      },
    ],
    locale: "en_US",
    alternateLocale: "es_CR",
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
  return <MarketStudyPage language="en" />;
}
