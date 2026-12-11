import { render, within } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { OfficeSection } from '@/components/office-section';
import { seedServices } from '@/db/seed-data';

function officesFor(slug: string) {
  return seedServices.find((entry) => entry.slug === slug)?.offices ?? [];
}

describe('OfficeSection', () => {
  test('MKS-10 acceptance: the KTP page shows the Dukcapil office address and its own hours', () => {
    const { container } = render(<OfficeSection offices={officesFor('ktp-elektronik')} />);
    const section = within(container);

    section.getByRole('heading', { name: 'Kantor dan jam layanan' });
    section.getByText('Dinas Kependudukan dan Pencatatan Sipil Kota Makassar');
    section.getByText('Senin–Jumat 08.00–14.00 WITA, akhir pekan 08.00–12.00 WITA');

    const addressLink = section.getByRole('link', { name: /Jl\. Teduh Bersinar/ });
    expect(addressLink.getAttribute('href')).toMatch(/^https:\/\/www\.google\.com\/maps\/search\//);
    expect(addressLink.getAttribute('target')).toBe('_blank');
    expect(addressLink.getAttribute('rel')).toBe('noopener noreferrer');
  });

  test('akta-kelahiran has no office, so nothing is rendered', () => {
    const { container } = render(<OfficeSection offices={officesFor('akta-kelahiran')} />);

    expect(container.innerHTML).toBe('');
  });
});
