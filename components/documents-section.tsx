import { DetailCard } from '@/components/detail-card';
import { getServiceDocuments } from '@/lib/service-documents';

export async function DocumentsSection({ slug }: { slug: string }) {
  const serviceDocuments = await getServiceDocuments(slug);

  return (
    <DetailCard headingId="dokumen-yang-perlu-disiapkan" heading="Dokumen yang perlu disiapkan">
      {serviceDocuments.length === 0 ? (
        <p className="text-base text-ink-muted">Daftar dokumen belum tersedia.</p>
      ) : (
        // The number is the only marker. The order matters on some services.
        // Numbers sit in a fixed, right-aligned column wide enough for 2 digits,
        // so the text of item 10 starts on the same line as item 1.
        // role="list" keeps the list for screen readers after list-none.
        <ol role="list" className="flex list-none flex-col gap-2 text-base text-ink">
          {serviceDocuments.map((document, index) => (
            <li key={document} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="w-7 shrink-0 text-right font-semibold tabular-nums text-brand"
              >
                {index + 1}.
              </span>
              <span>{document}</span>
            </li>
          ))}
        </ol>
      )}
    </DetailCard>
  );
}
