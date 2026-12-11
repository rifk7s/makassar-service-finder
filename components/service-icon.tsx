import type { ReactNode } from 'react';

// One simple line icon per published service, keyed by slug. A service whose
// slug is not listed here is shown without an icon.
const iconPathsBySlug: Record<string, ReactNode> = {
  // An ID card: KTP.
  'ktp-elektronik': (
    <>
      <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
      <circle cx="7" cy="9" r="1.75" />
      <path d="M4.75 13c.4-1.2 1.2-1.75 2.25-1.75S8.85 11.8 9.25 13" />
      <path d="M11.5 8.5h3.5M11.5 11.5h3.5" />
    </>
  ),
  // A baby face: birth certificate.
  'akta-kelahiran': (
    <>
      <circle cx="10" cy="10.5" r="6.5" />
      <path d="M10 4c0-1 .75-1.5 1.5-1.5" />
      <circle cx="7.75" cy="9.5" r=".6" />
      <circle cx="12.25" cy="9.5" r=".6" />
      <path d="M8 12.5c1.2 1 2.8 1 4 0" />
    </>
  ),
  // A megaphone: complaints.
  pengaduan: (
    <>
      <path d="M3 8.5v3h2.5l5.5 3.5v-10L5.5 8.5H3Z" />
      <path d="M5.5 11.5l1 4" />
      <path d="M14 7.5c.9.7 1.25 1.6 1.25 2.5s-.35 1.8-1.25 2.5" />
      <path d="M16 5.5c1.4 1.2 2 2.8 2 4.5s-.6 3.3-2 4.5" />
    </>
  ),
  // A graduation cap: school registration.
  'daftar-sekolah': (
    <>
      <path d="M10 4 2 8l8 4 8-4-8-4Z" />
      <path d="M5.5 9.75v3.5c1.2 1.3 2.7 1.75 4.5 1.75s3.3-.45 4.5-1.75v-3.5" />
      <path d="M18 8v4" />
    </>
  ),
};

// Decorative: the service name next to it says what the service is.
export function ServiceIcon({ slug }: { slug: string }) {
  const iconPaths = iconPathsBySlug[slug];
  if (!iconPaths) {
    return null;
  }

  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        {iconPaths}
      </svg>
    </span>
  );
}
