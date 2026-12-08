import { formatIndonesianDate } from '@/lib/format-date';
import { getServiceSource } from '@/lib/service-source';

export async function SourceSection({ slug }: { slug: string }) {
  const source = await getServiceSource(slug);
  if (!source) {
    return null;
  }

  return (
    <footer className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-base text-slate-700">
      <p>
        Sumber:{' '}
        <a
          href={source.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-900"
        >
          {source.sourceUrl}
          <span className="sr-only"> (membuka tab baru)</span>
        </a>
      </p>
      <p>
        Terakhir dicek:{' '}
        <time dateTime={source.lastCheckedAt}>{formatIndonesianDate(source.lastCheckedAt)}</time>
      </p>
    </footer>
  );
}
