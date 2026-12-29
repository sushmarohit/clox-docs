import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isAppLocale, type AppLocale } from '@/locales';
import { PageHero, SiteShell } from '@/components/site/site-shell';
import { SITE_CONTACT } from '@/components/site/site-config';

export const metadata: Metadata = {
  title: 'About Us — Modernising Australian Logistics',
  description:
    'Meet the team behind CLOX, an Australian freight platform built to modernise full-truckload logistics with transparent bidding, vetted carriers, and Protected Upfront Payments.',
};

const VALUES = [
  {
    title: 'Radical Transparency',
    desc: 'Every inc-GST bid, vehicle spec, and settlement breakdown is visible upfront — no hidden brokerage margins.',
  },
  {
    title: 'Safety & Compliance First',
    desc: 'Manual ABN, RWC, COI, and licence verification keeps Australian road freight compliant and audit-ready.',
  },
  {
    title: 'Fairness for Carriers',
    desc: 'Vehicle-class rate floors and upfront payment protection ensure transport operators are paid fairly and on time.',
  },
  {
    title: 'Built for Australian Corridors',
    desc: 'Launching with our Victoria (VIC) pilot and engineered to scale across every Australian state and regional lane.',
  },
];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isAppLocale(raw)) notFound();
  const locale = raw as AppLocale;
  const prefix = `/${locale}`;

  return (
    <SiteShell locale={locale}>
      <PageHero
        eyebrow="About CLOX"
        title="About Us"
        subtitle="Modernising Australian full-load road freight through transparent carrier bidding, digital compliance, and protected upfront payments."
        imageSrc="/site/hero-slide-2.webp"
        locale={locale}
        breadcrumb="About Us"
        ctaLabel="Contact Our Team"
        ctaHref={`${prefix}/contact#enquiry-form`}
      />

      {/* Company Overview */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              Modernising Australian Logistics
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              Company Overview
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Operated by {SITE_CONTACT.legalEntity} trading as {SITE_CONTACT.tradingName}{' '}
              (ABN {SITE_CONTACT.abn}), CLOX is an Australian technology platform designed
              specifically for full-load commercial road freight.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              We bring corporate senders and vetted heavy-vehicle operators onto one unified
              digital workspace — combining a direct freight marketplace with full fleet
              management tools.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h3 className="font-display text-base font-bold text-[#020E28]">Our Vision</h3>
                <p className="mt-2 text-sm text-slate-600">
                  To make full-load freight across Australia direct, transparent, compliant,
                  and effortless for both shippers and carriers.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h3 className="font-display text-base font-bold text-[#020E28]">Our Mission</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Eliminate manual phone-tag and broker opacity with verified digital
                  matching, live visibility, and protected upfront settlement.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/site/about-freight-1.webp"
                alt="Australian freight operations"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/site/about-freight-2.webp"
                alt="Heavy vehicle fleet"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-[#ECF0F1]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              What Guides Us
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              Our Values
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <div key={v.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="font-display text-xs font-extrabold text-[#FD5523]">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#020E28]">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="bg-[#020E28] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              Standards &amp; Coverage
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Built for Australian Road-Freight Standards
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#071738] p-6">
              <h3 className="font-display text-lg font-bold text-white">
                Safety &amp; Compliance
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Every carrier profile is manually reviewed for ABN validity, vehicle RWC,
                insurance certificates (COI), and driver licensing before unlocking access.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#071738] p-6">
              <h3 className="font-display text-lg font-bold text-white">
                Protected Upfront Payments
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Powered by Stripe Connect — sender funds are collected inc-GST when a bid is
                accepted and settled upon confirmed delivery and Sign-on-Glass POD.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#071738] p-6">
              <h3 className="font-display text-lg font-bold text-white">Where We Operate</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Launching with our Victoria (VIC) pilot across Melbourne Metro and regional
                corridors, with phased expansion across all Australian states.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-[#FD5523]/40 bg-[#FD5523]/10 p-8">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-white">
                Ready to move something? Talk to the CLOX team.
              </h3>
              <p className="mt-1 text-sm text-slate-200">
                Call {SITE_CONTACT.phoneDisplay} or send us your load or fleet enquiry.
              </p>
            </div>
            <Link
              href={`${prefix}/contact#enquiry-form`}
              className="rounded-lg bg-[#FD5523] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e24717]"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
