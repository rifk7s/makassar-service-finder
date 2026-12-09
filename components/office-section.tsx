import { ExternalLinkIcon } from '@/components/external-link-icon';
import { googleMapsSearchUrl, type ServiceOffice } from '@/lib/service-detail';

// Where to go in person, with each office's own opening hours.
// Online-only services have no office, so the section is not shown at all.
export function OfficeSection({ offices }: { offices: ServiceOffice[] }) {
  if (offices.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="kantor-layanan" className="flex flex-col gap-4">
      <h2 id="kantor-layanan" className="text-xl font-semibold text-slate-900">
        Kantor layanan
      </h2>
      <ul className="flex flex-col gap-4">
        {offices.map((office) => (
          <li key={`${office.name} ${office.address}`}>
            <OfficeCard office={office} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function OfficeCard({ office }: { office: ServiceOffice }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-slate-200 p-4">
      <h3 className="text-lg font-semibold text-slate-900">{office.name}</h3>
      <a
        href={googleMapsSearchUrl(office)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 self-start py-2 text-base font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-900"
      >
        {office.address}
        <ExternalLinkIcon />
        <span className="sr-only">(buka di Google Maps, tab baru)</span>
      </a>
      <p className="text-base text-slate-700">
        <span className="font-semibold text-slate-900">Jam buka:</span> {office.hours}
      </p>
    </div>
  );
}
