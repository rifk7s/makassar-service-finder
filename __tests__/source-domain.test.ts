import { describe, expect, test } from 'vitest';
import { seedServices } from '@/db/seed-data';
import { sourceDomain } from '@/lib/source-domain';

describe('sourceDomain', () => {
  test('keeps only the domain of a long URL', () => {
    expect(sourceDomain('https://dukcapil.makassarkota.go.id/layanan/akta-kelahiran')).toBe(
      'dukcapil.makassarkota.go.id',
    );
  });

  test('drops the query string and "www."', () => {
    expect(sourceDomain('https://setkab.go.id/?p=145140')).toBe('setkab.go.id');
    expect(sourceDomain('https://www.lapor.go.id/faq')).toBe('lapor.go.id');
  });

  test('a value that is not a URL is shown as it is', () => {
    expect(sourceDomain('situs resmi')).toBe('situs resmi');
  });

  test('every seeded source gives a domain without "https://" or a path', () => {
    for (const service of seedServices) {
      expect(sourceDomain(service.sourceUrl)).toMatch(/^[a-z0-9.-]+\.[a-z]+$/);
    }
  });
});
