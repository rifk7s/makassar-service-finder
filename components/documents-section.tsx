import { DetailCard } from '@/components/detail-card';
import { getServiceDocuments } from '@/lib/service-documents';

export async function DocumentsSection({ slug }: { slug: string }) {
  const serviceDocuments = await getServiceDocuments(slug);

  return (
    <DetailCard headingId="dokumen-yang-perlu-disiapkan" heading="Dokumen yang perlu disiapkan">
      {serviceDocuments.length === 0 ? (
        <p className="text-base text-ink-muted">Daftar dokumen belum tersedia.</p>
      ) : (
        <ol className="flex flex-col gap-2 text-base text-ink">
          {serviceDocuments.map((document, index) => (
            <li key={document} className="flex items-start gap-3">
              {/* An empty square, like a checklist the citizen can tick off. */}
              <span
                aria-hidden="true"
                className="mt-1 h-3.5 w-3.5 shrink-0 rounded-sm border-2 border-brand"
              />
              <span>
                {index + 1}. {document}
              </span>
            </li>
          ))}
        </ol>
      )}
    </DetailCard>
  );
}
