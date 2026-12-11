import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SearchForm } from '@/components/search-form';
import { SearchResultsSkeleton } from '@/components/search-results-skeleton';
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
            <div className={resultColumn}>
              <SearchForm queryFromUrl />
            </div>
            <div className={resultColumn}>
              <SearchResultsSkeleton />
            </div>
          </>
        }
      >
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

// Search box, loading state, results and no-result all share one centered
// reading column, so nothing gets wider when the results arrive.
const resultColumn = 'mx-auto w-full max-w-3xl';

async function SearchResults({ searchParams }: Pick<PageProps<'/cari'>, 'searchParams'>) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q) ?? '';
  const outcome = getSearchOutcome(await getAllServices(), query);

  return (
    <>
      <div className={resultColumn}>
        <SearchForm defaultQuery={query} />
      </div>

      {outcome.matchFound ? (
        <section aria-labelledby="jumlah-hasil" className={`flex flex-col gap-4 ${resultColumn}`}>
          <h2 id="jumlah-hasil" className="text-base font-normal text-ink-muted">
            {outcome.matches.length} layanan ditemukan
          </h2>
          <ServiceCardList services={outcome.matches} variant="detailed" columns="one" />
        </section>
      ) : (
        <NoMatch allServices={outcome.allServices} />
      )}
    </>
  );
}

function NoMatch({ allServices }: { allServices: ServiceListItem[] }) {
  return (
    <section aria-labelledby="tidak-ditemukan" className={`flex flex-col gap-4 ${resultColumn}`}>
      <div className="flex flex-col gap-1 rounded-xl border border-line bg-surface p-4 shadow-card md:p-6">
        <h2 id="tidak-ditemukan" className="font-display text-section font-bold text-ink">
          Layanan tidak ditemukan
        </h2>
        <p className="text-base text-ink-muted">
          Coba kata lain, atau pilih salah satu layanan di bawah ini.
        </p>
      </div>
      <ServiceCardList services={allServices} variant="compact" columns="two" />
    </section>
  );
}
