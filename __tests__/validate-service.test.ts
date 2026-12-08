import { describe, expect, it } from 'vitest';
import { validateServiceEntry, type ServiceEntry } from '@/lib/validate-service';

const validEntry: ServiceEntry = {
  slug: 'ktp-elektronik',
  name: 'KTP Elektronik (KTP baru)',
  agency: 'Dukcapil Kota Makassar',
  summary: 'Perekaman wajib datang langsung ke kantor',
  searchWords: ['ktp', 'e-ktp'],
  mode: 'in_person',
  modeNote: null,
  needsAccount: false,
  accountNote: 'Tidak perlu akun untuk datang ke kantor',
  sourceUrl: 'https://setkab.go.id/?p=145140',
  lastCheckedAt: '2026-12-08',
  channels: [],
  documents: ['Kartu Keluarga (KK)'],
  offices: [],
};

describe('validateServiceEntry', () => {
  it('returns no missing fields for a valid entry', () => {
    expect(validateServiceEntry(validEntry)).toEqual([]);
  });

  it('names sourceUrl when it is empty', () => {
    expect(validateServiceEntry({ ...validEntry, sourceUrl: '' })).toEqual([
      'sourceUrl',
    ]);
  });

  it('names lastCheckedAt when it is empty', () => {
    expect(validateServiceEntry({ ...validEntry, lastCheckedAt: '' })).toEqual([
      'lastCheckedAt',
    ]);
  });
});
