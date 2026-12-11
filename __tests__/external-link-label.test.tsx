import { render } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { ExternalLinkLabel } from '@/components/external-link-label';

function nowrapPartOf(text: string) {
  const { container } = render(<ExternalLinkLabel text={text} />);
  return { container, nowrap: container.querySelector('span.whitespace-nowrap') };
}

describe('ExternalLinkLabel', () => {
  test('keeps the last word and the icon together on one line', () => {
    const { container, nowrap } = nowrapPartOf('Urus akun di Layanan online Dukcapil Kota Makassar');

    expect(container.textContent).toBe('Urus akun di Layanan online Dukcapil Kota Makassar');
    expect(nowrap?.textContent).toBe('Makassar');
    expect(nowrap?.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
  });

  test('a one-word label is kept whole with the icon', () => {
    const { nowrap } = nowrapPartOf('SP4N-LAPOR!');

    expect(nowrap?.textContent).toBe('SP4N-LAPOR!');
    expect(nowrap?.querySelector('svg')).not.toBeNull();
  });

  test('extra spaces around the text are ignored', () => {
    const { container, nowrap } = nowrapPartOf('  Buka SP4N-LAPOR!  ');

    expect(container.textContent).toBe('Buka SP4N-LAPOR!');
    expect(nowrap?.textContent).toBe('SP4N-LAPOR!');
  });
});
