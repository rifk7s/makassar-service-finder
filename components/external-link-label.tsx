import { ExternalLinkIcon } from '@/components/external-link-icon';

// Link text for a link that opens another site. The last word and the icon are
// kept together, so the icon never wraps onto a line of its own.
export function ExternalLinkLabel({ text }: { text: string }) {
  const trimmed = text.trim();
  const lastSpace = trimmed.lastIndexOf(' ');
  const firstWords = lastSpace === -1 ? '' : trimmed.slice(0, lastSpace + 1);
  const lastWord = lastSpace === -1 ? trimmed : trimmed.slice(lastSpace + 1);

  return (
    <>
      {firstWords}
      <span className="whitespace-nowrap">
        {lastWord}
        <ExternalLinkIcon />
      </span>
    </>
  );
}
