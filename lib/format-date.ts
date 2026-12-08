const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

// Formats a date from the database ("2026-12-07") as a short Indonesian date ("7 Des 2026").
// Anything that is not a valid YYYY-MM-DD date is returned unchanged.
export function formatIndonesianDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) {
    return isoDate;
  }

  const [, year, month, day] = match;
  const monthName = SHORT_MONTHS[Number(month) - 1];
  if (!monthName) {
    return isoDate;
  }

  return `${Number(day)} ${monthName} ${year}`;
}
