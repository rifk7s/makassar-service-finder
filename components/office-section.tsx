import { faClock } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { DetailCard } from '@/components/detail-card';
import { ExternalLinkIcon } from '@/components/external-link-icon';
import { googleMapsSearchUrl, type ServiceOffice } from '@/lib/service-detail';

// Where to go in person, with each office's own opening hours.
// Online-only services have no office, so the section is not shown at all.
export function OfficeSection({ offices }: { offices: ServiceOffice[] }) {
  if (offices.length === 0) {
    return null;
  }

  return (
    <DetailCard headingId="kantor-dan-jam-layanan" heading="Kantor dan jam layanan">
      <ul className="flex flex-col gap-4">
        {offices.map((office) => (
          <li key={`${office.name} ${office.address}`}>
            <OfficeDetails office={office} />
          </li>
        ))}
      </ul>
    </DetailCard>
  );
}

function OfficeDetails({ office }: { office: ServiceOffice }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-display text-lg font-semibold text-ink">{office.name}</h3>
      <a
        href={googleMapsSearchUrl(office)}
        target="_blank"
        rel="noopener noreferrer"
        className="min-h-11 self-start py-2.5 text-base text-brand underline underline-offset-4 hover:text-brand-strong"
      >
        {office.address}
        <ExternalLinkIcon />
        <span className="sr-only">(buka di Google Maps, tab baru)</span>
      </a>
      <p className="flex items-start gap-2 border-t border-line pt-3 text-base text-ink">
        <FontAwesomeIcon icon={faClock} aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand" />
        <span>
          <span className="font-semibold">Jam buka:</span> {office.hours}
        </span>
      </p>
    </div>
  );
}
