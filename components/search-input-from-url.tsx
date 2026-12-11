'use client';

import { useSearchParams } from 'next/navigation';
import { SearchInput } from '@/components/search-input';

// Used only in the loading state of /cari. The static shell does not know the
// search words, so this reads them from the URL in the browser. Then the box
// keeps showing what the citizen typed while the results load.
// It must be rendered inside <Suspense> (useSearchParams in a prerendered route).
export function SearchInputFromUrl() {
  const query = useSearchParams().get('q') ?? '';
  // The key resets the field when the search words in the URL change.
  return <SearchInput key={query} defaultQuery={query} />;
}
