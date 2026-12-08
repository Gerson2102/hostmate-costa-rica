// components/TeamSection.tsx
'use client';

import Image from 'next/image';
import { useLanguage } from '@/lib/LanguageContext';

interface TeamMember {
  id: 'vanessa';
  photo: string;
  alt: string;
}

const teamMembers: TeamMember[] = [
  {
    id: 'vanessa',
    photo: '/assets/Vanessa.webp',
    alt: 'Vanessa - Founder of Hostmate Costa Rica',
  },
];

export function TeamSection() {
  const { t } = useLanguage();

  return (
    <section id="equipo" className="py-24 lg:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="reveal text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] text-pretty text-center mb-16">
          {t.team.headline}{' '}
          <span className="text-primary">{t.team.headlineHighlight}</span>
        </h2>

        {teamMembers.map((member) => {
          const person = t.team[member.id];
          return (
            <article
              key={member.id}
              className="reveal mx-auto max-w-md md:max-w-none grid md:grid-cols-2 items-center gap-10 lg:gap-16"
            >
              {/* Full portrait at its own 1024x1165 ratio: no crop, no layout shift */}
              <Image
                src={member.photo}
                alt={member.alt}
                width={1024}
                height={1165}
                className="w-full h-auto rounded-3xl"
                loading="lazy"
              />

              <div>
                <h3 className="text-3xl lg:text-4xl font-bold text-foreground">{person.name}</h3>
                <p className="text-primary-dark font-semibold mt-1">{person.role}</p>

                <p className="text-foreground font-semibold text-lg mt-6 mb-4">
                  {person.greeting}
                </p>

                <p className="text-muted text-base lg:text-lg leading-relaxed whitespace-pre-line">
                  {person.bio}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
