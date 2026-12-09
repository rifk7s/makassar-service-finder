import { searchServices, type SearchableService } from '@/lib/search';

export type SearchOutcome<T> =
  | { matchFound: true; matches: T[] }
  | { matchFound: false; allServices: T[] };

// What the search page shows. When nothing matches, the citizen gets every
// published service, sorted by name, to pick from instead.
export function getSearchOutcome<T extends SearchableService>(
  services: T[],
  query: string,
): SearchOutcome<T> {
  const matches = searchServices(services, query);
  if (matches.length > 0) {
    return { matchFound: true, matches };
  }

  const allServices = [...services].sort((a, b) => a.name.localeCompare(b.name));
  return { matchFound: false, allServices };
}
