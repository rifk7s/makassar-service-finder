// SAMPLE DATA FOR TESTS ONLY.
// Replace with the real seed data once the database schema lands in MKS-28.
// Agencies and summaries here are placeholders, not verified service information.

import type { SearchableService } from './search';

export const sampleServices: SearchableService[] = [
  {
    slug: 'ktp-elektronik',
    name: 'KTP Elektronik',
    agency: 'Disdukcapil Kota Makassar',
    summary: 'Sample summary for the electronic ID card service.',
    searchWords: ['ktp', 'e-ktp', 'kartu tanda penduduk'],
  },
  {
    slug: 'akta-kelahiran',
    name: 'Akta Kelahiran',
    agency: 'Disdukcapil Kota Makassar',
    summary: 'Sample summary for the birth certificate service.',
    searchWords: ['akta kelahiran', 'akta lahir', 'akte kelahiran'],
  },
  {
    slug: 'pengaduan',
    name: 'Pengaduan',
    agency: 'Pemerintah Kota Makassar',
    summary: 'Sample summary for the public complaint service.',
    searchWords: ['pengaduan', 'lapor', 'aduan'],
  },
  {
    slug: 'daftar-sekolah',
    name: 'Daftar Sekolah (SD/SMP)',
    agency: 'Dinas Pendidikan Kota Makassar',
    summary: 'Sample summary for primary and junior high school enrolment.',
    searchWords: ['daftar sekolah', 'spmb', 'ppdb'],
  },
];
