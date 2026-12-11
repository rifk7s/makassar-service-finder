// Shown on services that a citizen must visit in person.
export function InPersonBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-inperson-line bg-inperson-soft px-3 py-1 text-sm font-semibold text-inperson">
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <path d="M10 17.5s5.5-4.9 5.5-9a5.5 5.5 0 1 0-11 0c0 4.1 5.5 9 5.5 9Z" />
        <circle cx="10" cy="8.5" r="2" />
      </svg>
      Datang langsung
    </span>
  );
}
