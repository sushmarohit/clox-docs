import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isAppLocale, type AppLocale } from '@/locales';
import { PageHero, SiteShell } from '@/components/site/site-shell';
import { getPortalLoginUrl } from '@/components/site/site-config';

export const metadata: Metadata = {
  title: 'CLOX Fleet Management | Vehicle, Driver & Fleet Analytics',
  description:
    'Manage your transport fleet with CLOX. Track vehicles, driver licences, availability, utilisation, and performance through one centralised platform.',
};

const VEHICLE_FEATURES = [
  {
    title: 'Centralised Vehicle Registry',
    desc: 'Maintain complete records for every prime mover, rigid truck, van, ute, and trailer in one workspace.',
  },
  {
    title: 'Class & GVM/GCM Records',
    desc: 'Store accurate mass limits, axle configurations, and vehicle classes to match eligible loads automatically.',
  },
  {
    title: 'RWC & COI Status Tracking',
    desc: 'Track Roadworthy Certificates and Certificates of Insurance with proactive expiry alerts.',
  },
  {
    title: 'Capabilities & Load Types',
    desc: 'Tag tail-lifts, refrigeration, crane loading, bulk tipper, and oversize capabilities per unit.',
  },
];

const DRIVER_FEATURES = [
  {
    title: 'Licence Expiry Tracking',
    desc: 'Monitor heavy-vehicle licence classes and renewal dates so non-compliant drivers are never dispatched.',
  },
  {
    title: 'Compliance Document Hub',
    desc: 'Keep inductions, medicals, and safety documentation verified and accessible for audits.',
  },
  {
    title: 'Scheduling & Time-Off',
    desc: 'Plan driver availability windows, leave requests, and sick-call reassignments without spreadsheet chaos.',
  },
  {
    title: 'Availability Monitoring',
    desc: 'See at a glance which drivers and paired vehicles are ready for upcoming marketplace or contract loads.',
  },
];

const ANALYTICS_FEATURES = [
  {
    title: 'Fleet Utilisation Overview',
    desc: 'Measure active hours, loaded kilometres, and dispatch balance across your entire fleet.',
  },
  {
    title: 'Revenue & Margin Insights',
    desc: 'Track gross revenue, corridor performance, and per-vehicle profitability in real time.',
  },
  {
    title: 'Idle-Time Monitoring',
    desc: 'Spot under-utilised trucks early and match them with profitable marketplace backloads.',
  },
  {
    title: 'Flagged Vehicle Identification',
    desc: 'Surface expiring RWC/COI documents or maintenance holds before they disrupt scheduled jobs.',
  },
];

export default async function FleetManagementPage({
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
        eyebrow="CLOX Fleet+"
        title="Fleet Management"
        subtitle="Track vehicles, driver licences, compliance documents, scheduling, and utilisation analytics from one centralised platform."
        imageSrc="/site/hero-fleet.webp"
        locale={locale}
        breadcrumb="Fleet Management"
        ctaLabel="Open Fleet Portal"
        ctaHref={`${prefix}/contact#enquiry-form`}
      />

      {/* Vehicle Management */}
      <section id="vehicle-management" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
            Vehicle Management
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
            Your Entire Fleet. One Place.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VEHICLE_FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                <h3 className="font-display text-lg font-bold text-[#020E28]">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Driver Management */}
      <section id="driver-management" className="bg-[#ECF0F1]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
            Driver Hub &amp; Availability
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
            Manage Your Drivers with Confidence.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DRIVER_FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-[#020E28]">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Analytics */}
      <section id="fleet-analytics" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FD5523]">
            Operational Insights
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#020E28] sm:text-4xl">
            Turn Fleet Data into Better Decisions.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ANALYTICS_FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                <h3 className="font-display text-lg font-bold text-[#020E28]">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#020E28] py-16 text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Take Control of Your Fleet. Drive Better Performance.
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Fleet Management is included free for verified carriers during launch.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-[#FD5523] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e24717]"
            >
              Launch Fleet Portal
            </a>
            <Link
              href={`${prefix}/contact#enquiry-form`}
              className="rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Request a Walkthrough
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
