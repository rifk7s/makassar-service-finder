export type ServiceMode = 'online' | 'in_person' | 'both';

export type ServiceEntry = {
  slug: string;
  name: string;
  agency: string;
  summary: string;
  searchWords: string[];
  mode: ServiceMode;
  modeNote: string | null;
  needsAccount: boolean;
  accountNote: string;
  sourceUrl: string;
  lastCheckedAt: string;
  channels: { name: string; description: string; url: string }[];
  documents: string[];
  offices: { name: string; address: string; hours: string }[];
};

const requiredTextFields = [
  'slug',
  'name',
  'agency',
  'summary',
  'mode',
  'accountNote',
  'sourceUrl',
  'lastCheckedAt',
] as const;

// PRD R3: an entry without a source link or last-checked date is rejected,
// and the missing field is named.
export function validateServiceEntry(entry: Partial<ServiceEntry>): string[] {
  const missing: string[] = [];

  for (const field of requiredTextFields) {
    const value = entry[field];
    if (typeof value !== 'string' || value.trim() === '') {
      missing.push(field);
    }
  }

  if (!entry.searchWords || entry.searchWords.length === 0) {
    missing.push('searchWords');
  }

  if (typeof entry.needsAccount !== 'boolean') {
    missing.push('needsAccount');
  }

  return missing;
}
