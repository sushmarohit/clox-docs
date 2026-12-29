'use client';

import { PageHero, SiteShell } from '@/components/site/site-shell';
import { useLocaleParam } from '@/lib/use-locale-param';

export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export function LegalPage({
  title,
  meta,
  intro,
  sections,
}: {
  title: string;
  phase?: string;
  meta: string;
  intro: string;
  sections: LegalSection[];
}) {
  const locale = useLocaleParam();

  return (
    <SiteShell locale={locale}>
      <PageHero
        eyebrow="Legal · CLOX Freight Forwarding"
        title={title}
        subtitle={meta}
        imageSrc="/site/hero-slide-4.webp"
        locale={locale}
        breadcrumb={title}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6">
          <p className="text-base leading-relaxed text-slate-700 sm:text-lg">{intro}</p>
          <div className="mt-10 space-y-8 text-slate-600 sm:space-y-10">
            {sections.map((section) => (
              <div
                key={section.heading}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8"
              >
                <h2 className="font-display text-lg font-extrabold text-[#020E28] sm:text-xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed sm:text-base">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && section.bullets.length > 0 ? (
                    <ul className="list-disc space-y-2 pl-5">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
