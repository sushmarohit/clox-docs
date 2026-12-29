import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isAppLocale, type AppLocale } from '@/locales';
import { PageHero, SiteShell } from '@/components/site/site-shell';
import { SITE_CONTACT } from '@/components/site/site-config';
import { ContactEnquiryForm } from '@/components/site/contact-form';

export const metadata: Metadata = {
  title: 'Contact Us — Australia’s Digital Full-Load Freight Marketplace',
  description:
    'Contact the CLOX team by phone, email, or enquiry form. Tell us about your load, fleet, or warehouse and we will respond within one business day.',
};

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isAppLocale(raw)) notFound();
  const locale = raw as AppLocale;

  return (
    <SiteShell locale={locale}>
      <PageHero
        eyebrow="Contact CLOX"
        title="We Are Always Ready to Help You and Answer Your Questions"
        subtitle="Tell us about your upcoming load, carrier fleet, or partnership enquiry and our Australian team will respond within one business day."
        imageSrc="/site/hero-contact.webp"
        locale={locale}
        breadcrumb="Contact"
      />

      <section id="enquiry-form" className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
                Direct Channels
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28]">
                Speak With Our Team
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Whether you need to book a full load, onboard your transport fleet, or
                discuss enterprise freight corridors, we are ready to assist.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 text-sm">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Phone
                </div>
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="mt-0.5 block text-base font-bold text-[#020E28] hover:text-[#FD5523]"
                >
                  {SITE_CONTACT.phoneDisplay}
                </a>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Email
                </div>
                <a
                  href={SITE_CONTACT.emailHref}
                  className="mt-0.5 block text-base font-bold text-[#020E28] hover:text-[#FD5523]"
                >
                  {SITE_CONTACT.email}
                </a>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Location
                </div>
                <p className="mt-0.5 text-slate-700">{SITE_CONTACT.location}</p>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Business Hours
                </div>
                <p className="mt-0.5 text-slate-700">{SITE_CONTACT.hours}</p>
              </div>
              <div className="border-t border-slate-200 pt-3 text-xs text-slate-500">
                {SITE_CONTACT.legalEntity} trading as {SITE_CONTACT.tradingName} · ABN{' '}
                {SITE_CONTACT.abn}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-extrabold text-[#020E28]">
              Enquiry Form
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              All submissions are routed directly to our CLOX operations desk.
            </p>
            <div className="mt-6">
              <ContactEnquiryForm locale={locale} />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
