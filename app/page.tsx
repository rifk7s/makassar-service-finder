import Link from 'next/link';
import { SearchForm } from '@/components/search-form';

const quickSearches = ['KTP', 'Akta Kelahiran', 'Pengaduan', 'Daftar Sekolah (SD/SMP)'];

export default function HomePage() {
  return (
    <main className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold leading-tight text-slate-900">
        Cari layanan Kota Makassar
      </h1>

      <SearchForm />

      <ul className="grid grid-cols-2 gap-3">
        {quickSearches.map((word) => (
          <li key={word}>
            <Link
              href={{ pathname: '/cari', query: { q: word } }}
              className="flex min-h-14 h-full items-center justify-center rounded-lg border border-teal-800 px-3 py-3 text-center text-base font-semibold text-teal-800 hover:bg-teal-50"
            >
              {word}
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="/layanan"
        className="self-start py-2 text-base font-semibold text-teal-800 underline underline-offset-4"
      >
        Lihat semua layanan
      </Link>
    </main>
  );
}
