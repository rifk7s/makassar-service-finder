import { SearchForm } from '@/components/search-form';
import { ServiceCardList } from '@/components/service-card';
import { getAllServices } from '@/lib/services';

const howToUseSteps = [
  'Cari layanan',
  'Lihat syarat dan dokumen',
  'Ajukan online atau datang ke kantor',
];

export default async function HomePage() {
  const allServices = await getAllServices();

  return (
    <main className="flex flex-col gap-8 md:gap-10">
      <div className="flex flex-col gap-5 md:items-center md:gap-6 md:pt-2 md:text-center">
        <h1 className="font-display text-[1.625rem] leading-[2.125rem] font-bold tracking-[-0.3px] text-ink md:text-4xl md:leading-[2.75rem] md:tracking-[-0.5px]">
          Cari layanan <span className="block text-brand md:inline">Kota Makassar</span>
        </h1>
        <div className="w-full md:max-w-[672px]">
          <SearchForm />
        </div>
      </div>

      <section aria-labelledby="layanan-populer" className="flex flex-col gap-4">
        <h2
          id="layanan-populer"
          className="font-display text-[1.375rem] leading-7 font-bold tracking-[-0.2px] text-ink"
        >
          Layanan populer
        </h2>
        <ServiceCardList services={allServices} variant="compact" />
      </section>

      <section
        aria-labelledby="cara-pakai"
        className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 shadow-card md:p-6"
      >
        <h2 id="cara-pakai" className="text-xs font-bold uppercase tracking-wide text-brand">
          Cara pakai
        </h2>
        <ol className="flex flex-col gap-3 md:grid md:grid-cols-3 md:gap-6">
          {howToUseSteps.map((step, index) => (
            <li key={step} className="flex items-start gap-3 text-base text-ink">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white md:h-8 md:w-8"
              >
                {index + 1}
              </span>
              <span className="pt-0.5 md:pt-1">{step}</span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
