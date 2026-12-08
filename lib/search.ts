export type SearchableService = {
  slug: string;
  name: string;
  agency: string;
  summary: string;
  searchWords: string[];
};

const EXACT_MATCH = 0;
const PARTIAL_MATCH = 1;

function normalize(text: string): string {
  return text.trim().replace(/\s+/g, ' ').toLowerCase();
}

function matchRank(service: SearchableService, query: string): number | null {
  const candidates = [service.name, ...service.searchWords].map(normalize);

  if (candidates.some((candidate) => candidate === query)) {
    return EXACT_MATCH;
  }
  if (candidates.some((candidate) => candidate.includes(query))) {
    return PARTIAL_MATCH;
  }
  return null;
}

export function searchServices<T extends SearchableService>(
  services: T[],
  query: string,
): T[] {
  const normalizedQuery = normalize(query);
  if (normalizedQuery === '') {
    return [];
  }

  return services
    .map((service) => ({ service, rank: matchRank(service, normalizedQuery) }))
    .filter((result): result is { service: T; rank: number } => result.rank !== null)
    .sort((a, b) => a.rank - b.rank || a.service.name.localeCompare(b.service.name))
    .map((result) => result.service);
}
