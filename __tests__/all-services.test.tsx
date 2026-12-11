import { render, within } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { ServiceListItem } from '@/lib/services';
import { sortServicesByName } from '@/lib/sort-services';

// The pages read services from the database. Here they get 4 published
// services in a mixed order instead.
const getAllServices = vi.hoisted(() => vi.fn());
vi.mock('@/lib/services', () => ({ getAllServices }));

// The home search form uses the Next.js router, which is not part of this test.
vi.mock('@/components/search-form', () => ({ SearchForm: () => null }));

const { default: AllServicesPage } = await import('@/app/layanan/page');
const { default: HomePage } = await import('@/app/page');

function service(slug: string, name: string): ServiceListItem {
  return { slug, name, agency: 'Instansi', summary: 'Ringkasan', searchWords: [], mode: 'online' };
}

const publishedServices = [
  service('pengaduan', 'Pengaduan'),
  service('ktp-elektronik', 'KTP Elektronik (KTP baru)'),
  service('akta-kelahiran', 'Akta Kelahiran Anak'),
  service('daftar-sekolah', 'Daftar Sekolah (SD/SMP)'),
];

const alphabeticalSlugs = ['akta-kelahiran', 'daftar-sekolah', 'ktp-elektronik', 'pengaduan'];

beforeEach(() => {
  getAllServices.mockResolvedValue(publishedServices);
});

describe('sortServicesByName', () => {
  test('sorts the 4 services A to Z by name', () => {
    const sorted = sortServicesByName(publishedServices);

    expect(sorted.map((item) => item.slug)).toEqual(alphabeticalSlugs);
  });

  test('ignores upper and lower case', () => {
    const sorted = sortServicesByName([service('b', 'pengaduan'), service('a', 'KTP')]);

    expect(sorted.map((item) => item.name)).toEqual(['KTP', 'pengaduan']);
  });

  test('does not change the list it gets', () => {
    sortServicesByName(publishedServices);

    expect(publishedServices[0].slug).toBe('pengaduan');
  });
});

describe('"Semua layanan" page', () => {
  test('lists all 4 published services alphabetically', async () => {
    const { container } = render(await AllServicesPage());
    const page = within(container);

    page.getByRole('heading', { level: 1, name: 'Semua layanan' });
    expect(page.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual([
      'Akta Kelahiran Anak',
      'Daftar Sekolah (SD/SMP)',
      'KTP Elektronik (KTP baru)',
      'Pengaduan',
    ]);
    page.getByText('4 layanan tersedia');
  });

  test('each card links to its service page', async () => {
    const { container } = render(await AllServicesPage());
    const hrefs = within(container)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'));

    expect(hrefs).toEqual(alphabeticalSlugs.map((slug) => `/layanan/${slug}`));
  });
});

describe('home page', () => {
  test('"Lihat semua" next to "Layanan populer" opens /layanan', async () => {
    const { container } = render(await HomePage());
    const link = within(container).getByRole('link', { name: 'Lihat semua' });

    expect(link.getAttribute('href')).toBe('/layanan');
  });
});
