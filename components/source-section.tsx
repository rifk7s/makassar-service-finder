import { formatIndonesianDate } from '@/lib/format-date';
import { getServiceSource } from '@/lib/service-source';

// The official source of the page content and the date the team last checked it.
export async function SourceSection({ slug }: { slug: string }) {
  const source = await getServiceSource(slug);
  if (!source) {
    return null;
  }

  return (
    <footer className="flex flex-col gap-1 text-sm text-ink-muted">
      <p>
        Sumber:{' '}
        <a
          href={source.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all font-semibold text-brand underline underline-offset-4 hover:text-brand-strong"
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
