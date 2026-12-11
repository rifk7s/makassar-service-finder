// Shown while the search results stream in. It has the same shape as the real
// result list (count line, then wide result cards), so nothing jumps when the
// results arrive. The gray blocks are hidden from screen readers. The status
// text says what is loading.
export function SearchResultsSkeleton({ cardCount = 2 }: { cardCount?: number }) {
  return (
    <div className="flex flex-col gap-4">
      <p role="status" className="sr-only">
        Memuat hasil pencarian
      </p>
      <div aria-hidden="true" className="flex flex-col gap-4">
        <SkeletonBlock className="h-6 w-40" />
        <ul className="grid grid-cols-1 gap-3 md:gap-4">
          {Array.from({ length: cardCount }, (_, index) => (
            <li key={index}>
              <ResultCardSkeleton />
            </li>
          ))}
        </ul>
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
      <div className="flex flex-col gap-2">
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
