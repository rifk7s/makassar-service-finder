import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faBaby,
  faBullhorn,
  faGraduationCap,
  faIdCard,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

// One icon per published service, keyed by slug. A service whose slug is not
// listed here is shown without an icon.
const iconsBySlug: Record<string, IconDefinition> = {
  'ktp-elektronik': faIdCard,
  'akta-kelahiran': faBaby,
  pengaduan: faBullhorn,
  'daftar-sekolah': faGraduationCap,
};

// Decorative: the service name next to it says what the service is.
export function ServiceIcon({ slug }: { slug: string }) {
  const icon = iconsBySlug[slug];
  if (!icon) {
    return null;
  }

  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
      <FontAwesomeIcon icon={icon} aria-hidden="true" className="size-4.5" />
    </span>
  );
}
