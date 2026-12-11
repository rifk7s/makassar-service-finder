import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

// Shown on services that a citizen must visit in person.
export function InPersonBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-inperson-line bg-inperson-soft px-3 py-1 text-sm font-semibold text-inperson">
      <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" className="size-3.5" />
      Datang langsung
    </span>
  );
}
