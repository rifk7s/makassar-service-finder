// Small arrow icon for links that open another site in a new tab.
// It is decorative: the link text says where it goes.
export function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      // Inline, so it stays after the last word when the link text wraps.
      className="ml-1 inline-block h-4 w-4 align-[-0.125em]"
    >
      <path d="M11 3h6v6" />
      <path d="M17 3l-8 8" />
      <path d="M15 12v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" />
    </svg>
  );
}
