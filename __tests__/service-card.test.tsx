import { render, within } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { ServiceCard } from '@/components/service-card';
import { ServiceIcon } from '@/components/service-icon';
import type { ServiceListItem } from '@/lib/services';

const ktp: ServiceListItem = {
  slug: 'ktp-elektronik',
  name: 'KTP Elektronik (KTP baru)',
  agency: 'Dukcapil Kota Makassar',
  summary: 'Perekaman wajib datang langsung ke kantor',
  searchWords: ['ktp'],
  mode: 'in_person',
};

describe('ServiceCard', () => {
  test('the whole card is one link to the service page, with no link inside it', () => {
    const { container } = render(<ServiceCard service={ktp} variant="detailed" />);
    const links = within(container).getAllByRole('link');

    expect(links).toHaveLength(1);
    expect(links[0].getAttribute('href')).toBe('/layanan/ktp-elektronik');
    expect(links[0].textContent).toContain('Lihat syarat');
  });

  test('search results show the agency and the "Datang langsung" badge', () => {
    const { container } = render(<ServiceCard service={ktp} variant="detailed" />);
    const card = within(container);

    card.getByText('Dukcapil Kota Makassar');
    card.getByText('Datang langsung');
  });

  test('the home card shows name and summary only', () => {
    const { container } = render(<ServiceCard service={ktp} variant="compact" />);
    const card = within(container);

    card.getByRole('heading', { name: 'KTP Elektronik (KTP baru)' });
    expect(card.queryByText('Dukcapil Kota Makassar')).toBeNull();
    expect(card.queryByText('Datang langsung')).toBeNull();
  });

  test('the title is an h3, or an h2 when the page asks for it, with the same style', () => {
    const asH3 = render(<ServiceCard service={ktp} variant="detailed" />).container;
    const asH2 = render(<ServiceCard service={ktp} variant="detailed" headingLevel="h2" />).container;
    const h3 = within(asH3).getByRole('heading', { level: 3, name: 'KTP Elektronik (KTP baru)' });
    const h2 = within(asH2).getByRole('heading', { level: 2, name: 'KTP Elektronik (KTP baru)' });

    expect(h2.className).toBe(h3.className);
  });
});

describe('ServiceIcon', () => {
  test('a published service gets its icon', () => {
    const { container } = render(<ServiceIcon slug="ktp-elektronik" />);

    expect(container.querySelector('svg')).not.toBeNull();
  });

  test('a slug without an icon renders nothing', () => {
    const { container } = render(<ServiceIcon slug="layanan-baru" />);

    expect(container.innerHTML).toBe('');
  });
});
