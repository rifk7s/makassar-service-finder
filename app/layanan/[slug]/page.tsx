import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AccountSection } from '@/components/account-section';
import { DocumentsSection } from '@/components/documents-section';
import { InPersonBadge } from '@/components/in-person-badge';
import { OfficeSection } from '@/components/office-section';
import { SourceSection } from '@/components/source-section';
import type { ServiceChannel } from '@/lib/service-detail';
import { getAllServices, getServiceBySlug } from '@/lib/services';
import { BackLink } from './back-link';

// Prerender a page for each published service.
export async function generateStaticParams() {
  const allServices = await getAllServices();
  return allServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/layanan/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  return {
    title: `${service?.name ?? 'Layanan tidak ditemukan'} | Makassar Service Finder`,
  };
}

// The slug is read at the top of the page, so notFound() runs before streaming
// starts and an unknown slug gets a real HTTP 404. The cost: navigation to this
// page is not instant, so instant-navigation validation is turned off here.
export const instant = false;

export default async function ServicePage({ params }: PageProps<'/layanan/[slug]'>) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  return (
    <main className="flex flex-col gap-8">
      <BackLink />

      <div className="flex flex-col gap-2">
        <span className="self-start rounded bg-slate-100 px-2 py-0.5 text-sm text-slate-700">
          {service.agency}
        </span>
        <h1 className="text-3xl font-bold leading-tight text-slate-900">{service.name}</h1>
        <p className="text-base text-slate-700">{service.summary}</p>
        {service.mode === 'in_person' && <InPersonBadge />}
      </div>

      <section aria-labelledby="cara-mengajukan" className="flex flex-col gap-4">
        <h2 id="cara-mengajukan" className="text-xl font-semibold text-slate-900">
          Cara mengajukan
        </h2>
        <ul className="flex flex-col gap-4">
          {service.channels.map((channel) => (
            <li key={channel.url}>
              <ChannelCard channel={channel} />
            </li>
          ))}
        </ul>
      </section>

      <DocumentsSection slug={service.slug} />

      <AccountSection
        needsAccount={service.needsAccount}
        accountNote={service.accountNote}
        accountSite={service.channels[0]}
      />

      <OfficeSection offices={service.offices} />

      <SourceSection slug={service.slug} />
    </main>
  );
}

function ChannelCard({ channel }: { channel: ServiceChannel }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-slate-200 p-4">
      <h3 className="text-lg font-semibold text-slate-900">{channel.name}</h3>
      <p className="text-base text-slate-700">{channel.description}</p>
      <a
        href={channel.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 self-start py-2 text-base font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-900"
      >
        Buka {channel.name}
        <ExternalLinkIcon />
        <span className="sr-only">(membuka tab baru)</span>
      </a>
    </div>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M11 3h6v6" />
      <path d="M17 3l-8 8" />
      <path d="M15 12v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" />
    </svg>
  );
}
