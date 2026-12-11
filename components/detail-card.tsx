import type { ReactNode } from 'react';

// A white card with a heading, used for every section of the service page.
export function DetailCard({
  headingId,
  heading,
  children,
}: {
  headingId: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 shadow-card md:p-6"
    >
      <h2 id={headingId} className="font-display text-xl font-semibold text-ink">
        {heading}
      </h2>
      {children}
    </section>
  );
}
