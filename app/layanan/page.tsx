import type { Metadata } from 'next';
import { ServiceCardList } from '@/components/service-card';
import { getAllServices } from '@/lib/services';
import { sortServicesByName } from '@/lib/sort-services';

export const metadata: Metadata = {
  title: 'Semua layanan | Makassar Service Finder',
};

// For a citizen who does not know what to type: every published service, A to Z.
export default async function AllServicesPage() {
  const allServices = sortServicesByName(await getAllServices());

  return (
    <main className="flex flex-col gap-4 md:gap-6">
      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wide text-brand">
          Direktori layanan
        </span>
        <h1 className="font-display text-title font-bold text-ink md:text-title-md">
          Semua layanan
        </h1>
        <p className="text-base text-ink-muted">{allServices.length} layanan tersedia</p>
      </div>

      <ServiceCardList
        services={allServices}
        variant="detailed"
        columns="one-then-two"
        headingLevel="h2"
      />
    </main>
  );
}
