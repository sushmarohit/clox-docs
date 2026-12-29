import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isAppLocale, type AppLocale } from '@/locales';
import { PageHero, SiteShell } from '@/components/site/site-shell';
import { getPortalLoginUrl, VEHICLE_CLASSES } from '@/components/site/site-config';

export const metadata: Metadata = {
  title: 'Marketplace — Book Direct. Compare Bids. Track Every Load.',
  description:
    'The CLOX Marketplace connects corporate senders with vetted heavy-vehicle operators across Australia. Book direct, compare carrier bids, and track every load.',
};

const MARKETPLACE_STEPS = [
  {
    step: '01',
    title: 'Post your load',
    desc: 'Enter pickup/delivery suburbs, freight description, weight, schedule, and required heavy-vehicle class.',
  },
  {
    step: '02',
    title: 'Receive & compare bids',
    desc: 'Vetted carriers matching your vehicle class submit clear, itemised inc-GST bids directly on the platform.',
  },
  {
    step: '03',
    title: 'Book & secure payment',
    desc: 'Accept the best proposal and lock in Protected Upfront Payment via Stripe before the truck rolls.',
  },
  {
    step: '04',
    title: 'Move & track',
    desc: 'Track trip milestones, approaching-arrival alerts, and live driver status from dispatch to drop-off.',
  },
  {
    step: '05',
    title: 'Deliver & release',
    desc: 'Receiver signs on the driver device (Sign-on-Glass POD) with cargo photos, completing the trip cleanly.',
  },
];

export default async function MarketplacePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isAppLocale(raw)) notFound();
  const locale = raw as AppLocale;
  const prefix = `/${locale}`;
  const portalUrl = getPortalLoginUrl();

  return (
    <SiteShell locale={locale}>
      <PageHero
        eyebrow="CLOX Services"
        title="Marketplace"
        subtitle="Book direct, compare bids from vetted heavy-vehicle operators, and track every full-load consignment across Australia."
        imageSrc="/site/hero-marketplace.webp"
        locale={locale}
        breadcrumb="Marketplace"
        ctaLabel="Book a Load"
        ctaHref={`${prefix}/contact#enquiry-form`}
      />

      {/* 5-step process */}
      <section id="how-it-works" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              End-to-End Workflow
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              How the Marketplace Works
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {MARKETPLACE_STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <span className="font-display text-sm font-extrabold text-[#FD5523]">
                  {s.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#020E28]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="marketplace-benefits" className="bg-[#ECF0F1]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <h2 className="font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
            Benefits for Senders, Carriers &amp; Fleets
          </h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h3 className="font-display text-xl font-extrabold text-[#020E28]">
                Benefits for Senders
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                <li>✓ Direct access to vetted Australian carriers — no broker phone tag</li>
                <li>✓ Compare transparent inc-GST quotes side by side</li>
                <li>✓ Live delivery visibility and instant digital Proof of Delivery</li>
                <li>✓ Consistent compliance documentation for every booking</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[#020E28] p-8 text-white">
              <h3 className="font-display text-xl font-extrabold text-white">
                Benefits for Carriers &amp; Fleets
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                <li>✓ Protected Upfront Payments — funds secured before dispatch</li>
                <li>✓ Vehicle-class rate floors protecting sustainable operator margins</li>
                <li>✓ Fill backloads and return legs across Victoria and beyond</li>
                <li>✓ Integrated Fleet Management included at launch</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Classes */}
      <section id="vehicle-classes" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
              Full-Load Only (1T Ute &amp; Above)
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
              Vehicle Classes Supported
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VEHICLE_CLASSES.map((v) => (
              <div
                key={v.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative aspect-[16/10] bg-[#020E28]">
                  <Image
                    src={v.image}
                    alt={v.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-4"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-block rounded bg-[#FD5523]/10 px-2.5 py-0.5 text-xs font-bold text-[#FD5523]">
                    {v.badge}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-extrabold text-[#020E28]">
                    {v.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-slate-500">{v.capacity}</p>
                  <p className="mt-2 text-sm text-slate-600">{v.bestFor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#020E28] py-16 text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-extrabold uppercase sm:text-3xl">
              Book Direct. Compare Bids. Track Every Load.
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Start posting loads or onboarding your fleet on the CLOX operations portal.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-[#FD5523] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e24717]"
            >
              Open Operations Portal
            </a>
            <Link
              href={`${prefix}/contact#enquiry-form`}
              className="rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Enquire Now
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
