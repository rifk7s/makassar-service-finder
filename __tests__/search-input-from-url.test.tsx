import { render, within } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';

// The search words come from the URL: /cari?q=...
let currentSearch = '';
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(currentSearch),
}));

const { SearchInputFromUrl } = await import('@/components/search-input-from-url');

afterEach(() => {
  currentSearch = '';
});

describe('SearchInputFromUrl', () => {
  test('shows the search words from the URL while the results load', () => {
    currentSearch = 'q=sigma';
    const { container } = render(<SearchInputFromUrl />);

    expect(within(container).getByRole('searchbox').getAttribute('value')).toBe('sigma');
  });

  test('is empty when the URL has no search words', () => {
    const { container } = render(<SearchInputFromUrl />);

    expect((within(container).getByRole('searchbox') as HTMLInputElement).value).toBe('');
  });
});
