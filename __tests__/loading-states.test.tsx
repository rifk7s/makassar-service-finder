import { act, fireEvent, render, within } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { SearchResultsSkeleton } from '@/components/search-results-skeleton';
import { SearchSubmitButton } from '@/components/search-submit-button';

describe('SearchSubmitButton', () => {
  test('says "Cari" and can be pressed while nothing is loading', () => {
    const { container } = render(
      <form>
        <SearchSubmitButton spinner={<span data-testid="spinner" />} />
      </form>,
    );
    const button = within(container).getByRole('button');

    expect(button.textContent).toBe('Cari');
    expect(button.hasAttribute('disabled')).toBe(false);
    expect(within(container).queryByTestId('spinner')).toBeNull();
  });

  test('while the search is waiting it is disabled, shows the spinner and says "Mencari"', async () => {
    // A form action that never finishes keeps the form in the pending state.
    const neverFinishes = () => new Promise<void>(() => {});
    const { container } = render(
      <form action={neverFinishes}>
        <SearchSubmitButton spinner={<span data-testid="spinner" />} />
      </form>,
    );
    const page = within(container);

    await act(async () => {
      fireEvent.click(page.getByRole('button'));
    });

    const button = page.getByRole('button');
    expect(button.textContent).toBe('Mencari');
    expect(button.hasAttribute('disabled')).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(page.getByTestId('spinner')).toBeTruthy();
    expect(page.getByRole('status').textContent).toBe('Sedang mencari layanan');
  });
});

describe('SearchResultsSkeleton', () => {
  test('has a status text for screen readers and hides the gray blocks', () => {
    const { container } = render(<SearchResultsSkeleton />);
    const skeleton = within(container);

    expect(skeleton.getByRole('status').textContent).toBe('Memuat hasil pencarian');
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  test('shows one card only, so it does not promise a number of results', () => {
    const { container } = render(<SearchResultsSkeleton />);

    expect(container.querySelectorAll('.rounded-xl')).toHaveLength(1);
  });

  test('the pulse stops when the user turned animations off', () => {
    const { container } = render(<SearchResultsSkeleton />);
    const blocks = container.querySelectorAll('.animate-pulse');

    expect(blocks.length).toBeGreaterThan(0);
    for (const block of blocks) {
      expect(block.className).toContain('motion-reduce:animate-none');
    }
  });
});
