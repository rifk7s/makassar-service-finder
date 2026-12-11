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
        <ol className="flex list-decimal flex-col gap-2 pl-6 text-base text-ink marker:font-semibold marker:text-brand">
          {serviceDocuments.map((document) => (
            <li key={document} className="pl-1">
              {document}
            </li>
          ))}
        </ol>
      )}
    </DetailCard>
  );
}
