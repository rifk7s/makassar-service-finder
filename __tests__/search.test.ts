import { describe, expect, test } from 'vitest';
import { searchServices } from '@/lib/search';
import { sampleServices } from '@/lib/sample-services';

function firstResultName(query: string): string | undefined {
  return searchServices(sampleServices, query)[0]?.name;
}

describe('searchServices', () => {
  test('MKS-6 acceptance: "E-KTP" returns KTP Elektronik first', () => {
    expect(firstResultName('E-KTP')).toBe('KTP Elektronik');
  });

  test.each([
    ['ktp', 'KTP Elektronik'],
    ['e-ktp', 'KTP Elektronik'],
    ['kartu tanda penduduk', 'KTP Elektronik'],
    ['akta kelahiran', 'Akta Kelahiran'],
    ['akta lahir', 'Akta Kelahiran'],
    ['akte kelahiran', 'Akta Kelahiran'],
    ['pengaduan', 'Pengaduan'],
    ['lapor', 'Pengaduan'],
    ['aduan', 'Pengaduan'],
    ['daftar sekolah', 'Daftar Sekolah (SD/SMP)'],
    ['spmb', 'Daftar Sekolah (SD/SMP)'],
    ['ppdb', 'Daftar Sekolah (SD/SMP)'],
  ])('"%s" returns %s first', (query, expectedName) => {
    expect(firstResultName(query)).toBe(expectedName);
  });

  test('mixed case input with extra spaces still matches', () => {
    expect(firstResultName('  Kartu  TANDA Penduduk ')).toBe('KTP Elektronik');
  });

  test('blank query returns an empty array', () => {
    expect(searchServices(sampleServices, '   ')).toEqual([]);
  });

  test('"paspor" returns an empty array', () => {
    expect(searchServices(sampleServices, 'paspor')).toEqual([]);
  });
});
