import { describe, expect, test } from 'vitest';
import { searchServices, type SearchableService } from '@/lib/search';

// NFR1 release check for MKS-29: search stays fast with 50 entries.
// The entries are fake and exist only inside this test.

const ENTRY_COUNT = 50;
const QUERIES_PER_KIND = 80;
const P95_LIMIT_MS = 1000;

function makeFakeServices(count: number): SearchableService[] {
  return Array.from({ length: count }, (_, index) => {
    const number = index + 1;
    return {
      slug: `layanan-uji-${number}`,
      name: `Layanan Uji ${number}`,
      agency: `Instansi Uji ${number}`,
      summary: `Ringkasan layanan uji ${number}`,
      searchWords: [`kata utama ${number}`, `varian satu ${number}`, `varian dua ${number}`],
    };
  });
}

function makeQueries(services: SearchableService[]): string[] {
  const exactWords: string[] = [];
  const partialWords: string[] = [];
  const noMatchWords: string[] = [];

  for (let index = 0; index < QUERIES_PER_KIND; index++) {
    const service = services[index % services.length];
    const word = service.searchWords[index % service.searchWords.length];
    exactWords.push(word);
    partialWords.push(word.slice(0, Math.max(3, Math.floor(word.length / 2))));
    noMatchWords.push(`paspor ${index}`);
  }

  return [...exactWords, ...partialWords, ...noMatchWords];
}

function percentile(sortedValues: number[], fraction: number): number {
  const position = Math.ceil(fraction * sortedValues.length) - 1;
  return sortedValues[Math.max(0, position)];
}

describe('search performance with 50 entries', () => {
  test('95% of searches finish in under 1 second', () => {
    const services = makeFakeServices(ENTRY_COUNT);
    const queries = makeQueries(services);
    expect(queries.length).toBeGreaterThanOrEqual(200);

    const durationsMs = queries.map((query) => {
      const start = performance.now();
      searchServices(services, query);
      return performance.now() - start;
    });

    const sortedDurations = [...durationsMs].sort((a, b) => a - b);
    const p95Ms = percentile(sortedDurations, 0.95);
    const maxMs = sortedDurations[sortedDurations.length - 1];

    console.log(
      `NFR1 search with ${ENTRY_COUNT} entries and ${queries.length} queries, p95 ${p95Ms.toFixed(3)} ms, max ${maxMs.toFixed(3)} ms`,
    );

    expect(p95Ms).toBeLessThan(P95_LIMIT_MS);
  });

  test('the query mix includes exact, partial and no-match searches', () => {
    const services = makeFakeServices(ENTRY_COUNT);

    expect(searchServices(services, 'kata utama 1')[0]?.slug).toBe('layanan-uji-1');
    expect(searchServices(services, 'varian').length).toBe(ENTRY_COUNT);
    expect(searchServices(services, 'paspor 0')).toEqual([]);
  });
});
