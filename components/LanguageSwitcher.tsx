'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';

// [en, es] URL pairs; unknown paths fall back to the home pair
const pairs = [
  ['/', '/es/'],
  ['/market-study/', '/es/estudio-de-mercado/'],
] as const;

export function LanguageSwitcher() {
  const { language, t } = useLanguage();
  const path = (usePathname() || '/').replace(/\/?$/, '/');
  const [enHref, esHref] = pairs.find((p) => p.includes(path as never)) ?? pairs[0];
  const options = [
    { lang: 'en', label: 'EN', name: 'English', href: enHref },
    { lang: 'es', label: 'ES', name: 'Español', href: esHref },
  ] as const;

  return (
    <div
      className="relative flex items-center shrink-0 bg-current/10 rounded-full p-0.5"
      role="group"
      aria-label={t.a11y.languageSelection}
    >
      {/* Sliding indicator */}
      <div
        className={`absolute top-0.5 h-[calc(100%-4px)] w-[calc(50%-1px)] bg-primary-dark rounded-full transition-transform duration-300 ease-out ${
          language === 'es' ? 'translate-x-full' : 'translate-x-0'
        }`}
        aria-hidden="true"
      />

      {options.map((option) => (
        <Link
          key={option.lang}
          href={option.href}
          scroll={false}
          hrefLang={option.lang}
          lang={option.lang}
          aria-label={option.name}
          aria-current={language === option.lang ? 'page' : undefined}
          className={`relative z-10 px-2.5 py-1 text-sm font-medium rounded-full transition-colors duration-200 ${
            language === option.lang ? 'text-white' : 'opacity-80 hover:opacity-100'
          }`}
        >
          {option.label}
        </Link>
      ))}
    </div>
  );
}
