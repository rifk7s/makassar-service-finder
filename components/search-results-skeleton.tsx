// Shown while the search results stream in: the count line and one result card,
// in the same column as the results. One card only, so it does not promise a
// number of results. Block heights follow the real result card (icon row 40 px,
// agency 16, title 28, summary 24, "Lihat syarat" 20), so the card is the same
// height. The gray blocks are hidden from screen readers. The status text says
// what is loading.
export function SearchResultsSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <p role="status" className="sr-only">
        Memuat hasil pencarian
      </p>
      <div aria-hidden="true" className="flex flex-col gap-4">
        <SkeletonBlock className="h-6 w-40" />
        <ResultCardSkeleton />
      </div>
    </div>
  );
}

function ResultCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 shadow-card">
      <div className="flex items-start justify-between gap-2">
        <SkeletonBlock className="size-10 rounded-full" />
        <SkeletonBlock className="h-7 w-36 rounded-full" />
      </div>
      <div className="flex flex-col gap-1">
        <SkeletonBlock className="h-4 w-44" />
        <SkeletonBlock className="h-7 w-64 max-w-full" />
        <SkeletonBlock className="h-6 w-80 max-w-full" />
      </div>
      <SkeletonBlock className="mt-1 h-5 w-24" />
    </div>
  );
}

// A gray block that pulses, except when the user turned animations off.
function SkeletonBlock({ className }: { className: string }) {
  return (
    <div className={`animate-pulse rounded bg-line motion-reduce:animate-none ${className}`} />
  );
}
