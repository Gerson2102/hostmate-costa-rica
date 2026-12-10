'use client';

import { useState, type CSSProperties } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import { LanguageProvider, useLanguage } from '@/lib/LanguageContext';
import type { Language } from '@/lib/translations';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Footer } from '@/components/Footer';

const SINPE_NUMBER = '8308 3634';
const SINPE_COPY = '83083634';
const SINPE_NAME = 'VANESSA FALLAS MORA';
const BANK_HOLDER = 'Vanessa Fallas Mora';
const BANK_NAME = 'BAC Credomatic';
const BANK_ACCOUNT = '929845576';
const IBAN = 'CR20010200009298455761';
const IBAN_DISPLAY = 'CR20 0102 0000 9298 4557 61';
const WHATSAPP = 'https://wa.me/50683083634';

type Row = { id: string; label: string; value: string; copy?: string };

function Content() {
  const { t, language } = useLanguage();
  const m = t.marketStudy;
  const [copied, setCopied] = useState('');
  const home = language === 'es' ? '/es/' : '/';

  const copy = async (row: Row) => {
    try {
      await navigator.clipboard.writeText(row.copy ?? row.value);
      setCopied(row.id);
      setTimeout(() => setCopied((c) => (c === row.id ? '' : c)), 2000);
    } catch {
      // Clipboard blocked: the value is still visible and selectable.
    }
  };

  const sinpe: Row[] = [
    { id: 'sinpe', label: m.labels.number, value: SINPE_NUMBER, copy: SINPE_COPY },
    { id: 'amount-crc', label: m.labels.amount, value: m.sinpeAmount },
    { id: 'name', label: m.labels.name, value: SINPE_NAME, copy: SINPE_NAME },
  ];
  const bank: Row[] = [
    { id: 'holder', label: m.labels.holder, value: BANK_HOLDER },
    { id: 'bank', label: m.labels.bank, value: BANK_NAME },
    { id: 'account', label: m.labels.account, value: BANK_ACCOUNT, copy: BANK_ACCOUNT },
    { id: 'iban', label: m.labels.iban, value: IBAN_DISPLAY, copy: IBAN },
    { id: 'currency', label: m.labels.currency, value: 'USD' },
    { id: 'amount-usd', label: m.labels.amount, value: m.price },
  ];

  const renderGroup = (title: string, rows: Row[]) => (
    <div>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <dl className="mt-3 space-y-1">
        {rows.map((row) => {
          const canCopy = row.copy !== undefined;
          const isCopied = copied === row.id;
          return (
            <div key={row.id} className="grid grid-cols-[1fr_auto] items-center gap-x-3 rounded-2xl bg-white px-4 py-2">
              <dt className="text-sm text-muted">{row.label}</dt>
              <dd className="col-start-1 min-w-0 font-medium text-foreground break-words">{row.value}</dd>
              {canCopy && (
                <dd className="col-start-2 row-span-2 row-start-1">
                  <button
                    type="button"
                    onClick={() => copy(row)}
                    aria-label={`${m.copy} ${row.label}`}
                    className="inline-flex min-h-11 min-w-11 flex-shrink-0 items-center justify-center gap-2 rounded-full px-3 text-sm font-medium text-primary-dark hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark"
                  >
                    {isCopied ? (
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{isCopied ? m.copied : m.copy}</span>
                  </button>
                </dd>
              )}
            </div>
          );
        })}
      </dl>
    </div>
  );

  return (
    <div className="relative min-h-svh">
      <a href="#main" className="skip-link">
        {t.a11y.skipToContent}
      </a>

      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
        {/* Plain <a>: a full navigation, so the page transition plays */}
        <a href={home} aria-label={m.homeLabel} className="flex items-center flex-shrink-0">
          <span className="text-xl font-bold text-foreground tracking-tight">
            host<span className="text-primary">mate</span>
          </span>
        </a>
        <LanguageSwitcher />
      </header>

      <main
        id="main"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 sm:pb-24 lg:pb-32 grid lg:grid-cols-[minmax(0,1fr)_30rem] gap-16 items-start"
      >
        {/* Payment panel starts beside the intro on desktop, so it is on the first screen */}
        <div>
          <section>
            <h1 style={{ '--i': 0 } as CSSProperties} className="hero-rise text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-foreground text-balance">
              {m.headline}
            </h1>
            <p style={{ '--i': 1 } as CSSProperties} className="hero-rise mt-6 text-lg text-muted leading-relaxed">{m.intro}</p>
            <div style={{ '--i': 2 } as CSSProperties} className="hero-rise mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl sm:text-6xl font-bold text-foreground">{m.price}</span>
                <span className="text-muted">{m.priceNote}</span>
              </div>
              <p className="text-muted">{m.delivery}</p>
            </div>
            <a
              href="#pay"
              style={{ '--i': 3 } as CSSProperties}
              className="hero-rise mt-8 inline-flex items-center gap-2 px-6 py-3 bg-primary-dark text-white font-medium rounded-full hover:bg-primary transition-colors lg:hidden"
            >
              {m.payCta}
            </a>
          </section>

          <section style={{ '--i': 4 } as CSSProperties} className="hero-rise mt-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-balance">
              {m.includedTitle}
            </h2>
            <ol className="mt-8 space-y-6 list-decimal pl-6 marker:text-primary-dark marker:font-semibold">
              {m.items.map((item) => (
                <li key={item.title} className="pl-2">
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-muted leading-relaxed">{item.description}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section
          id="pay"
          aria-labelledby="pay-title"
          style={{ '--i': 3 } as CSSProperties}
          className="hero-rise scroll-mt-8 rounded-3xl bg-background-elevated p-6 sm:p-8"
        >
          <h2 id="pay-title" className="text-2xl sm:text-3xl font-bold text-foreground">
            {m.payTitle}
          </h2>
          <ol className="mt-4 space-y-2 list-decimal pl-6 text-muted marker:text-primary-dark marker:font-semibold">
            {m.steps.map((step) => (
              <li key={step} className="pl-2">
                {step}
              </li>
            ))}
          </ol>

          <div className="mt-8 space-y-8">
            {renderGroup(m.sinpeTitle, sinpe)}
            {renderGroup(m.bankTitle, bank)}
          </div>

          <p className="mt-6 text-foreground font-medium">{m.nameNote}</p>

          <a
            href={`${WHATSAPP}?text=${encodeURIComponent(m.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 py-4 bg-primary-dark text-white text-base sm:text-lg font-semibold rounded-full hover:bg-primary transition-colors"
          >
            <MessageCircle className="w-6 h-6" aria-hidden="true" />
            {m.whatsappCta}
          </a>
        </section>

        <div aria-live="polite" className="sr-only">
          {copied && m.copied}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export function MarketStudyPage({ language }: { language: Language }) {
  return (
    <LanguageProvider language={language}>
      <Content />
    </LanguageProvider>
  );
}
