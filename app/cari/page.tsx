import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SearchForm } from '@/components/search-form';
import { ServiceCardList } from '@/components/service-card';
import { getSearchOutcome } from '@/lib/search-outcome';
import { getAllServices, type ServiceListItem } from '@/lib/services';

export const metadata: Metadata = {
  title: 'Hasil pencarian | Makassar Service Finder',
};

export default function SearchResultsPage({ searchParams }: PageProps<'/cari'>) {
  return (
    <main className="flex flex-col gap-4 md:gap-6">
      <h1 className="sr-only">Hasil pencarian</h1>
      <Suspense
        fallback={
          <>
            <SearchBox />
            <p className="text-base text-ink-muted">Memuat hasil…</p>
          </>
        }
      >
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

function SearchBox({ defaultQuery }: { defaultQuery?: string }) {
  return (
    <div className="w-full md:max-w-[672px]">
      <SearchForm defaultQuery={defaultQuery} />
    </div>
  );
}

async function SearchResults({ searchParams }: Pick<PageProps<'/cari'>, 'searchParams'>) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q) ?? '';
  const outcome = getSearchOutcome(await getAllServices(), query);

  return (
    <>
      <SearchBox defaultQuery={query} />

      {outcome.matchFound ? (
        <section aria-labelledby="jumlah-hasil" className="flex flex-col gap-4">
          <h2 id="jumlah-hasil" className="text-base font-normal text-ink-muted">
            {outcome.matches.length} layanan ditemukan
          </h2>
          <ServiceCardList services={outcome.matches} variant="detailed" />
        </section>
      ) : (
        <NoMatch allServices={outcome.allServices} />
      )}
    </>
  );
}

function NoMatch({ allServices }: { allServices: ServiceListItem[] }) {
  return (
    <section aria-labelledby="tidak-ditemukan" className="flex flex-col gap-4">
      <div className="flex flex-col gap-1 rounded-xl border border-line bg-surface p-4 shadow-card md:p-6">
        <h2
          id="tidak-ditemukan"
          className="font-display text-[1.375rem] leading-7 font-bold tracking-[-0.2px] text-ink"
        >
          Layanan tidak ditemukan.
        </h2>
        <p className="text-base text-ink-muted">
          Coba kata lain, atau pilih dari layanan yang tersedia:
        </p>
      </div>
      <ServiceCardList services={allServices} variant="compact" />
    </section>
  );
}
