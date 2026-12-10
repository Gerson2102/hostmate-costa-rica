'use client';

import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

// Home-page promo for the paid Market Study page
export function MarketStudyBand() {
  const { t } = useLanguage();
  const band = t.marketStudy.band;

  return (
    <section className="bg-primary-dark py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="reveal max-w-5xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-12">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1] text-balance">
            {band.headline}
          </h2>
          <p className="mt-4 text-lg text-white leading-relaxed">{band.text}</p>
        </div>
        {/* Plain <a>: a full navigation, so the page transition plays */}
        <a
          href={t.marketStudy.path}
          className="group self-start md:self-auto inline-flex flex-shrink-0 items-center gap-2 bg-white text-primary-dark hover:bg-background-elevated px-7 py-4 rounded-full font-semibold text-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {band.cta}
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
