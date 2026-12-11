import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AccountSection } from '@/components/account-section';
import { DetailCard } from '@/components/detail-card';
import { DocumentsSection } from '@/components/documents-section';
import { ExternalLinkLabel } from '@/components/external-link-label';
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

  // One column on phones and tablets. From 1024 px two columns: what to do and
  // what to bring on the left, account and office on the right. The DOM order
  // is left column first, so reading and Tab order follow the visual order.
  return (
    <main className="flex flex-col gap-4 md:gap-5">
      <BackLink icon={<FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" className="size-3" />} />

      <div className="flex max-w-3xl flex-col gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-brand">
          {service.agency}
        </span>
        <h1 className="font-display text-title font-bold text-ink md:text-title-md">
          {service.name}
        </h1>
        <p className="text-base text-ink-muted">{service.summary}</p>
        {(service.mode === 'in_person' || service.modeNote) && (
          // The mode note sits next to the badge: it says why the visit is needed.
          <div className="flex flex-col gap-1">
            {service.mode === 'in_person' && <InPersonBadge />}
            {service.modeNote && <p className="text-sm text-ink-muted">{service.modeNote}</p>}
          </div>
        )}
      </div>

      <div className="grid gap-4 md:gap-5 lg:grid-cols-12 lg:items-start lg:gap-6">
        <div className="flex flex-col gap-4 md:gap-5 lg:col-span-7">
          <DetailCard headingId="cara-mengajukan" heading="Cara mengajukan">
            <ul className="flex flex-col gap-3">
              {service.channels.map((channel) => (
                <li key={channel.url}>
                  <ChannelCard channel={channel} />
                </li>
              ))}
            </ul>
          </DetailCard>

          <DocumentsSection slug={service.slug} />
        </div>

        <div className="flex flex-col gap-4 md:gap-5 lg:col-span-5">
          <AccountSection
            needsAccount={service.needsAccount}
            accountNote={service.accountNote}
            accountSite={service.channels[0]}
          />

          <OfficeSection offices={service.offices} />

          <SourceSection slug={service.slug} />
        </div>
      </div>
    </main>
  );
}

// The red button is the main action of the page: it opens the official system.
function ChannelCard({ channel }: { channel: ServiceChannel }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-line bg-surface-muted p-3 md:p-4">
      <h3 className="font-display text-lg font-semibold text-ink">{channel.name}</h3>
      <p className="text-sm font-semibold text-ink-muted">{channel.description}</p>
      <a
        href={channel.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 block min-h-11 w-full rounded-lg bg-brand px-4 py-2.5 text-center text-base font-semibold text-white transition-colors hover:bg-brand-strong active:bg-brand-strong md:w-fit md:self-start"
      >
        <ExternalLinkLabel text={`Buka ${channel.name}`} />
        <span className="sr-only">(membuka tab baru)</span>
      </a>
    </div>
  );
}
