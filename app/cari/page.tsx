import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { SearchForm } from '@/components/search-form';
import { searchServices } from '@/lib/search';
import { getAllServices, type ServiceListItem } from '@/lib/services';

export const metadata: Metadata = {
  title: 'Hasil pencarian | Makassar Service Finder',
};

export default function SearchResultsPage({ searchParams }: PageProps<'/cari'>) {
  return (
    <main className="flex flex-col gap-6">
      <h1 className="sr-only">Hasil pencarian</h1>
      <Suspense
        fallback={
          <>
            <SearchForm />
            <p className="text-base text-slate-600">Memuat hasil…</p>
          </>
        }
      >
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function SearchResults({ searchParams }: Pick<PageProps<'/cari'>, 'searchParams'>) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q) ?? '';
  const results = searchServices(await getAllServices(), query);

  return (
    <>
      <SearchForm defaultQuery={query} />

      {results.length === 0 ? (
        <p className="text-base text-slate-900">Layanan tidak ditemukan.</p>
      ) : (
        <>
          <p className="text-base text-slate-600">{results.length} layanan ditemukan</p>
          <ul className="flex flex-col gap-4">
            {results.map((service) => (
              <li key={service.slug}>
                <ServiceCard service={service} />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

function ServiceCard({ service }: { service: ServiceListItem }) {
  return (
    <Link
      href={`/layanan/${service.slug}`}
      className="flex flex-col gap-2 rounded-lg border border-slate-200 p-4 hover:border-teal-800 hover:bg-teal-50/50"
    >
      <span className="self-start rounded bg-slate-100 px-2 py-0.5 text-sm text-slate-700">
        {service.agency}
      </span>
      <h2 className="text-xl font-semibold text-teal-800">{service.name}</h2>
      <p className="text-base text-slate-700">{service.summary}</p>
      {service.mode === 'in_person' && (
        <span className="self-start rounded-full bg-teal-800 px-3 py-1 text-sm font-semibold text-white">
          Datang langsung
        </span>
      )}
    </Link>
  );
}
