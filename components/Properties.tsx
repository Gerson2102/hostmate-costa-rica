'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, Star } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import {
  properties,
  Property,
  AccommodationType,
  accommodationTypeLabels,
} from '@/lib/properties';

const availableTypes = [...new Set(properties.map((p) => p.accommodationType))];

// One property on the shelf. Desktop: narrow and misty until pointed at, then it opens and clears.
// Below lg: a swipeable card with everything visible. All motion lives in globals.css (.door).
function Door({ property, open, hidden, onOpen }: {
  property: Property;
  open: boolean;
  hidden: boolean;
  onOpen: () => void;
}) {
  const { language, t } = useLanguage();
  const [photo, setPhoto] = useState(0);
  const [touched, setTouched] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const { images, features } = property;
  const name = property.name[language];
  const location = property.location[language];
  const wrap = (n: number) => (n + images.length) % images.length;
  // Once someone reaches for this door, the photos on either side load too, so the arrows never wait
  const mounted = (n: number) => n === photo || (touched && (n === wrap(photo + 1) || n === wrap(photo - 1)));
  const facts = [
    [features?.bedrooms, t.properties.bedrooms],
    [features?.bathrooms, features?.bathrooms === 1 ? t.properties.bathroom : t.properties.bathrooms],
    [features?.guests, t.properties.guests],
  ].filter(([count]) => count);
  const arrow =
    'grid place-items-center w-11 h-11 rounded-full bg-white/90 text-foreground transition-[background-color,scale] duration-300 hover:bg-white active:scale-95 cursor-pointer';

  return (
    <li
      className="door group relative shrink-0 w-[82%] max-w-sm snap-center overflow-clip rounded-3xl bg-foreground text-white lg:w-auto lg:max-w-none"
      data-open={open}
      data-hidden={hidden}
      onFocus={() => setTouched(true)}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return setTouched(true);
        // A short pause before opening, so sweeping the mouse across doesn't set every door off
        hoverTimer.current = setTimeout(() => {
          setTouched(true);
          onOpen();
        }, 80);
      }}
      onPointerLeave={() => clearTimeout(hoverTimer.current)}
    >
      <div className="door-photo absolute inset-y-0 left-1/2 -translate-x-1/2 w-full lg:w-[max(100%,46rem)]">
        {images.map((src, n) => mounted(n) && (
          // eslint-disable-next-line @next/next/no-img-element -- static export serves these files as they are
          <img
            key={src}
            src={src}
            alt={`${name} - ${t.a11y.vacationRentalIn} ${location} (${n + 1} ${t.a11y.of} ${images.length})`}
            aria-hidden={n !== photo}
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover transition-[opacity,filter] duration-900 ease-in-out ${n === photo ? '' : 'opacity-0 blur-lg'}`}
          />
        ))}
      </div>
      <div className="door-shade absolute inset-0 bg-[linear-gradient(to_top,rgb(8_22_28/0.88),rgb(8_22_28/0.6)_28%,rgb(8_22_28/0.28)_46%,transparent_62%)]" />
      <div className="door-mist absolute inset-0" />

      <button
        type="button"
        onClick={onOpen}
        onFocus={(e) => {
          if (e.currentTarget.matches(':focus-visible')) onOpen();
        }}
        aria-expanded={open}
        aria-label={`${t.a11y.viewProperty}: ${name}`}
        className="hidden lg:flex absolute inset-0 items-end p-4 text-left cursor-pointer rounded-3xl focus-visible:-outline-offset-4"
      >
        <span className="door-label w-[5.75rem] xl:w-28 text-sm xl:text-base font-semibold leading-snug">{name}</span>
      </button>

      <div className="door-details relative h-full flex flex-col justify-between p-5 lg:absolute lg:inset-y-0 lg:left-0 lg:w-96 lg:p-7 xl:w-[31rem] pointer-events-none [&_:is(a,button)]:pointer-events-auto">
        <div className="flex items-center gap-2 min-h-11">
          {images.length > 1 && (
            <>
              <button type="button" onClick={() => setPhoto(wrap(photo - 1))} className={arrow} aria-label={`${t.a11y.previousImage} ${name}`}>
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => setPhoto(wrap(photo + 1))} className={arrow} aria-label={`${t.a11y.nextImage} ${name}`}>
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <span className="ml-1 text-sm font-medium tabular-nums rounded-full bg-[rgb(8_22_28/0.6)] px-3 py-1" aria-hidden="true">
                {photo + 1} / {images.length}
              </span>
            </>
          )}
        </div>

        <div>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium">
            <span>{accommodationTypeLabels[property.accommodationType][language]}</span>
            {property.rating && (
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                {property.rating}
                {property.reviewCount && ` (${property.reviewCount} ${t.properties.reviews})`}
              </span>
            )}
          </p>
          <h3 className="mt-2 text-2xl lg:text-3xl font-bold tracking-tight leading-tight text-balance">{name}</h3>
          <p className="mt-2 flex items-center gap-1.5 text-sm">
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            {location}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
            {facts.map(([count, label]) => (
              <li key={label}>{count} {String(label).toLowerCase()}</li>
            ))}
          </ul>
          <a
            href={property.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/cta mt-5 inline-flex items-center gap-2 rounded-full bg-white text-foreground pl-5 pr-4 py-3 text-sm font-semibold transition-[scale] duration-300 active:scale-[0.98]"
          >
            {property.externalPlatform === 'airbnb' ? t.properties.viewOnAirbnb : t.properties.viewListing}
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-500 ease-out-expo group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </li>
  );
}

export function Properties() {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState<AccommodationType | 'all'>('all');
  const [openId, setOpenId] = useState(properties[0].id);
  const shelf = useRef<HTMLUListElement>(null);

  const matches = (p: Property) => filter === 'all' || p.accommodationType === filter;
  // The chosen door, or the first one left when the filter hides it
  const open = properties.find((p) => p.id === openId && matches(p)) ?? properties.find(matches);

  const applyFilter = (type: AccommodationType | 'all') => {
    setFilter(type);
    shelf.current?.scrollTo({ left: 0 });
  };

  return (
    <section id="propiedades" className="py-24 lg:py-28 bg-background-elevated relative overflow-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-10 flex flex-col xl:flex-row xl:items-end justify-between gap-8">
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-pretty">
              {t.properties.headline}
            </h2>
            <p className="text-muted text-lg mt-4 max-w-2xl">{t.properties.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['all', ...availableTypes] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => applyFilter(type)}
                aria-pressed={filter === type}
                className={`px-5 py-3 rounded-full text-sm font-medium transition-colors duration-300 cursor-pointer ${
                  filter === type
                    ? 'bg-primary-dark text-white'
                    : 'bg-white text-muted border border-black/10 hover:text-foreground'
                }`}
              >
                {type === 'all' ? t.properties.filterAll : accommodationTypeLabels[type][language]}
              </button>
            ))}
          </div>
        </div>

        <ul
          ref={shelf}
          className="reveal flex gap-3 h-[34rem] lg:h-[clamp(30rem,72svh,40rem)] -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 overflow-x-auto lg:overflow-visible snap-x snap-mandatory [scrollbar-width:none]"
        >
          {properties.map((property) => (
            <Door
              key={property.id}
              property={property}
              open={property === open}
              hidden={!matches(property)}
              onOpen={() => setOpenId(property.id)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
