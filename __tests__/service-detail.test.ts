import { describe, expect, test } from 'vitest';
import { seedServices } from '@/db/seed-data';
import {
  googleMapsSearchUrl,
  toServiceDetail,
  type ServiceOffice,
  type ServiceWithChannelRow,
} from '@/lib/service-detail';

// Builds the rows that the left-joined query in getServiceBySlug() returns,
// using the seed data as the database content.
function joinedRowsFor(slug: string): ServiceWithChannelRow[] {
  const service = seedServices.find((entry) => entry.slug === slug);
  if (!service) {
    return [];
  }

  const serviceFields = {
    slug: service.slug,
    name: service.name,
    agency: service.agency,
    summary: service.summary,
    mode: service.mode,
    modeNote: service.modeNote,
    needsAccount: service.needsAccount,
    accountNote: service.accountNote,
  };

  if (service.channels.length === 0) {
    return [{ ...serviceFields, channelName: null, channelDescription: null, channelUrl: null }];
  }

  return service.channels.map((channel) => ({
    ...serviceFields,
    channelName: channel.name,
    channelDescription: channel.description,
    channelUrl: channel.url,
  }));
}

// Builds the rows that the offices query in getServiceBySlug() returns.
function officeRowsFor(slug: string): ServiceOffice[] {
  return seedServices.find((entry) => entry.slug === slug)?.offices ?? [];
}

function detailFor(slug: string) {
  return toServiceDetail(joinedRowsFor(slug), officeRowsFor(slug));
}

describe('toServiceDetail', () => {
  test('MKS-7 acceptance: pengaduan names Lontara+ and SP4N-LAPOR, each with a description and an https link', () => {
    const pengaduan = detailFor('pengaduan');

    expect(pengaduan?.channels.map((channel) => channel.name)).toEqual([
      'Lontara+ – Aduan Masyarakat',
      'SP4N-LAPOR!',
    ]);

    for (const channel of pengaduan?.channels ?? []) {
      expect(channel.description.trim()).not.toBe('');
      expect(channel.url).toMatch(/^https:\/\//);
    }
  });

  test('keeps the service fields the page shows', () => {
    expect(detailFor('ktp-elektronik')).toMatchObject({
      slug: 'ktp-elektronik',
      name: 'KTP Elektronik (KTP baru)',
      agency: 'Dukcapil Kota Makassar',
      mode: 'in_person',
    });
  });

  test('a service without channels has an empty channel list', () => {
    const [row] = joinedRowsFor('pengaduan');
    const rowWithoutChannel = { ...row, channelName: null, channelDescription: null, channelUrl: null };

    expect(toServiceDetail([rowWithoutChannel], [])?.channels).toEqual([]);
  });

  test('an unknown slug returns nothing', () => {
    expect(detailFor('xyz')).toBeNull();
  });

  test('MKS-9 acceptance: daftar sekolah needs an account and links to the SPMB site', () => {
    const daftarSekolah = detailFor('daftar-sekolah');

    expect(daftarSekolah?.needsAccount).toBe(true);
    expect(daftarSekolah?.accountNote.trim()).not.toBe('');

    const accountSiteUrl = new URL(daftarSekolah?.channels[0]?.url ?? '');
    expect(accountSiteUrl.protocol).toBe('https:');
    expect(accountSiteUrl.hostname).toBe('spmb.makassarkota.go.id');
  });

  test('ktp-elektronik does not need an account', () => {
    expect(detailFor('ktp-elektronik')?.needsAccount).toBe(false);
  });

  test('MKS-10 acceptance: ktp-elektronik has the Dukcapil office with its own address and hours', () => {
    expect(detailFor('ktp-elektronik')?.offices).toEqual([
      {
        name: 'Dinas Kependudukan dan Pencatatan Sipil Kota Makassar',
        address: 'Jl. Teduh Bersinar, Gn. Sari, Kec. Rappocini, Kota Makassar 90221',
        hours: 'Senin–Jumat 08.00–14.00 WITA, akhir pekan 08.00–12.00 WITA',
      },
    ]);
  });

  test('ktp-elektronik keeps its mode note, akta-kelahiran has none', () => {
    expect(detailFor('ktp-elektronik')?.modeNote).toBe(
      'Perekaman foto, sidik jari, dan iris mata harus dilakukan sendiri, tidak bisa diwakilkan.',
    );
    expect(detailFor('akta-kelahiran')?.modeNote).toBeNull();
  });

  test('akta-kelahiran is online only and has no office', () => {
    expect(detailFor('akta-kelahiran')?.offices).toEqual([]);
  });
});

describe('googleMapsSearchUrl', () => {
  test('searches Google Maps for the office name and address', () => {
    const url = new URL(
      googleMapsSearchUrl({ name: 'Kantor A', address: 'Jl. Contoh 1, Makassar' }),
    );

    expect(url.origin + url.pathname).toBe('https://www.google.com/maps/search/');
    expect(url.searchParams.get('api')).toBe('1');
    expect(url.searchParams.get('query')).toBe('Kantor A, Jl. Contoh 1, Makassar');
  });
});
