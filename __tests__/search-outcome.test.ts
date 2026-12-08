import { describe, expect, test } from 'vitest';
import { sampleServices } from '@/lib/sample-services';
import { getSearchOutcome } from '@/lib/search-outcome';

describe('getSearchOutcome', () => {
  test('"paspor" finds no matching service', () => {
    expect(getSearchOutcome(sampleServices, 'paspor').matchFound).toBe(false);
  });

  test('when nothing matches, all 4 services are offered instead', () => {
    const outcome = getSearchOutcome(sampleServices, 'paspor');

    expect(outcome.matchFound).toBe(false);
    if (!outcome.matchFound) {
      expect(outcome.allServices.map((service) => service.slug).sort()).toEqual([
        'akta-kelahiran',
        'daftar-sekolah',
        'ktp-elektronik',
        'pengaduan',
      ]);
    }
  });

  test('a matching search returns the matches, not the full list', () => {
    const outcome = getSearchOutcome(sampleServices, 'ktp');

    expect(outcome.matchFound).toBe(true);
    if (outcome.matchFound) {
      expect(outcome.matches.map((service) => service.slug)).toEqual(['ktp-elektronik']);
    }
  });
});
