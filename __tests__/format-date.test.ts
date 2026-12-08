import { describe, expect, test } from 'vitest';
import { formatIndonesianDate } from '@/lib/format-date';

describe('formatIndonesianDate', () => {
  test('formats "2026-12-07" as "7 Des 2026"', () => {
    expect(formatIndonesianDate('2026-12-07')).toBe('7 Des 2026');
  });

  test('uses the Indonesian short month name', () => {
    expect(formatIndonesianDate('2026-08-17')).toBe('17 Agu 2026');
  });

  test('returns anything that is not a YYYY-MM-DD date unchanged', () => {
    expect(formatIndonesianDate('kemarin')).toBe('kemarin');
  });
});
