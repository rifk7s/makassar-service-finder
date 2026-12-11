import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';
import { InPersonBadge } from '@/components/in-person-badge';
import { ServiceIcon } from '@/components/service-icon';
import type { ServiceListItem } from '@/lib/services';

type ServiceCardVariant = 'compact' | 'detailed';

// The card title is one level below the heading above the list. Home and /cari
// have an h2 above the list, so the default is h3. /layanan has only an h1, so
// it uses h2. The style is the same at each level.
type CardHeadingLevel = 'h2' | 'h3';

// One card is one link to the service page. "Lihat syarat" is text inside the
// link, not a second link. The detailed variant (search results) also shows
// the agency and the "Datang langsung" badge.
export function ServiceCard({
  service,
  variant,
  headingLevel = 'h3',
}: {
  service: ServiceListItem;
  variant: ServiceCardVariant;
  headingLevel?: CardHeadingLevel;
}) {
  const showDetails = variant === 'detailed';
  const CardHeading = headingLevel;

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
        <CardHeading
          className={
            showDetails
              ? 'font-display text-xl font-semibold text-ink'
              : 'font-display text-lg font-semibold text-ink'
          }
        >
          {service.name}
        </CardHeading>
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

// How many cards sit side by side:
// - 'two-then-four': home, 2 on a phone and 4 in one row on desktop
// - 'two': no-result inside the centered column, 2 on every screen
// - 'one': search results, one column of wide cards
// - 'one-then-two': all services, wide cards on a phone and 2 per row from 768 px
const gridColumnsByLayout = {
  'two-then-four': 'grid-cols-2 lg:grid-cols-4',
  two: 'grid-cols-2',
  one: 'grid-cols-1',
  'one-then-two': 'grid-cols-1 md:grid-cols-2',
} as const;

export function ServiceCardList({
  services,
  variant,
  columns,
  headingLevel,
}: {
  services: ServiceListItem[];
  variant: ServiceCardVariant;
  columns: keyof typeof gridColumnsByLayout;
  headingLevel?: CardHeadingLevel;
}) {
  const gridColumns = gridColumnsByLayout[columns];

  return (
    <ul className={`grid gap-3 md:gap-4 ${gridColumns}`}>
      {services.map((service) => (
        <li key={service.slug}>
          <ServiceCard service={service} variant={variant} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
