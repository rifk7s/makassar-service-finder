import { getServiceDocuments } from '@/lib/service-documents';

export async function DocumentsSection({ slug }: { slug: string }) {
  const serviceDocuments = await getServiceDocuments(slug);

  return (
    <section aria-labelledby="yang-perlu-disiapkan" className="flex flex-col gap-4">
      <h2 id="yang-perlu-disiapkan" className="text-xl font-semibold text-slate-900">
        Yang perlu disiapkan
      </h2>
      {serviceDocuments.length === 0 ? (
        <p className="text-base text-slate-700">Daftar dokumen belum tersedia.</p>
      ) : (
        <ul className="flex list-disc flex-col gap-2 pl-6 text-base text-slate-700 marker:text-teal-800">
          {serviceDocuments.map((document) => (
            <li key={document}>{document}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
