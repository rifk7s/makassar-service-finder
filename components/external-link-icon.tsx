import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

// Small icon for links that open another site in a new tab. It is decorative:
// the link text and the "(membuka tab baru)" text say where it goes.
// Inline, so it stays after the last word when the link text wraps.
export function ExternalLinkIcon() {
  return (
    <FontAwesomeIcon
      icon={faArrowUpRightFromSquare}
      aria-hidden="true"
      className="ml-1.5 inline-block size-3.5 align-baseline"
    />
  );
}
