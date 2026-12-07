import { describe, expect, it } from 'vitest';
import { searchServices } from '@/lib/search';

const services = [
  { name: 'KTP', slug: 'ktp' },
  { name: 'Akta Kelahiran', slug: 'akta-kelahiran' },
  { name: 'Pengaduan', slug: 'pengaduan' },
  { name: 'Daftar Sekolah SD/SMP', slug: 'daftar-sekolah' },
];

describe('searchServices', () => {
  it('returns services whose name or slug contains the query', () => {
    expect(searchServices(services, 'akta')).toEqual([
      { name: 'Akta Kelahiran', slug: 'akta-kelahiran' },
    ]);
  });

  it('returns an empty array when nothing matches', () => {
    expect(searchServices(services, 'paspor')).toEqual([]);
  });

  it('matches regardless of letter case', () => {
    expect(searchServices(services, 'PENGADUAN')).toEqual([
      { name: 'Pengaduan', slug: 'pengaduan' },
    ]);
  });
});
