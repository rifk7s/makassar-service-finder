import { describe, expect, test } from 'vitest';
import { seedServices } from '@/db/seed-data';
import { toServiceDetail, type ServiceWithChannelRow } from '@/lib/service-detail';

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

describe('toServiceDetail', () => {
  test('MKS-7 acceptance: pengaduan names Lontara+ and SP4N-LAPOR, each with a description and an https link', () => {
    const pengaduan = toServiceDetail(joinedRowsFor('pengaduan'));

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
    expect(toServiceDetail(joinedRowsFor('ktp-elektronik'))).toMatchObject({
      slug: 'ktp-elektronik',
      name: 'KTP Elektronik (KTP baru)',
      agency: 'Dukcapil Kota Makassar',
      mode: 'in_person',
    });
  });

  test('a service without channels has an empty channel list', () => {
    const [row] = joinedRowsFor('pengaduan');
    const rowWithoutChannel = { ...row, channelName: null, channelDescription: null, channelUrl: null };

    expect(toServiceDetail([rowWithoutChannel])?.channels).toEqual([]);
  });

  test('an unknown slug returns nothing', () => {
    expect(toServiceDetail(joinedRowsFor('xyz'))).toBeNull();
  });

  test('MKS-9 acceptance: daftar sekolah needs an account and links to the SPMB site', () => {
    const daftarSekolah = toServiceDetail(joinedRowsFor('daftar-sekolah'));

    expect(daftarSekolah?.needsAccount).toBe(true);
    expect(daftarSekolah?.accountNote.trim()).not.toBe('');

    const accountSiteUrl = new URL(daftarSekolah?.channels[0]?.url ?? '');
    expect(accountSiteUrl.protocol).toBe('https:');
    expect(accountSiteUrl.hostname).toBe('spmb.makassarkota.go.id');
  });

  test('ktp-elektronik does not need an account', () => {
    expect(toServiceDetail(joinedRowsFor('ktp-elektronik'))?.needsAccount).toBe(false);
  });
});
