import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';
import { InPersonBadge } from '@/components/in-person-badge';
import { ServiceIcon } from '@/components/service-icon';
import type { ServiceListItem } from '@/lib/services';

type ServiceCardVariant = 'compact' | 'detailed';

// One card is one link to the service page. "Lihat syarat" is text inside the
// link, not a second link. The detailed variant (search results) also shows
// the agency and the "Datang langsung" badge.
export function ServiceCard({
  service,
  variant,
}: {
  service: ServiceListItem;
  variant: ServiceCardVariant;
}) {
  const showDetails = variant === 'detailed';

  return (
    <Link
      href={`/layanan/${service.slug}`}
      className="flex h-full flex-col gap-3 rounded-xl border border-line bg-surface p-4 shadow-card transition-colors hover:border-brand"
    >
      <div className="flex items-start justify-between gap-2">
        <ServiceIcon slug={service.slug} />
        {showDetails && service.mode === 'in_person' && <InPersonBadge />}
      </div>

      <div className="flex flex-col gap-1">
        {showDetails && (
          <span className="text-xs font-bold uppercase tracking-wide text-brand">
            {service.agency}
          </span>
        )}
        <h3
          className={
            showDetails
              ? 'font-display text-xl font-semibold text-ink'
              : 'font-display text-lg font-semibold text-ink'
          }
        >
          {service.name}
        </h3>
        <p className={showDetails ? 'text-base text-ink-muted' : 'text-sm font-semibold text-ink-muted'}>
          {service.summary}
        </p>
      </div>

      <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-brand">
        Lihat syarat
        <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" className="size-3" />
      </span>
    </Link>
  );
}

// Home and the no-result page: 2 columns on a phone, 4 in one row on desktop.
// Search results: one column of wide cards, inside the centered result column.
export function ServiceCardList({
  services,
  variant,
}: {
  services: ServiceListItem[];
  variant: ServiceCardVariant;
}) {
  const gridColumns = variant === 'compact' ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-1';

  return (
    <ul className={`grid gap-3 md:gap-4 ${gridColumns}`}>
      {services.map((service) => (
        <li key={service.slug}>
          <ServiceCard service={service} variant={variant} />
        </li>
      ))}
    </ul>
  );
}
