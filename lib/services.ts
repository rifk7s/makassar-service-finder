import { cacheLife } from 'next/cache';
import { db } from '@/db';
import { services } from '@/db/schema';
import type { SearchableService } from '@/lib/search';
import type { ServiceMode } from '@/lib/validate-service';

export type ServiceListItem = SearchableService & {
  mode: ServiceMode;
};

// Only a handful of services exist, so we load them all and let
// searchServices() filter in code. The list rarely changes, so it is cached.
export async function getAllServices(): Promise<ServiceListItem[]> {
  'use cache';
  cacheLife('hours');

  const rows = await db
    .select({
      slug: services.slug,
      name: services.name,
      agency: services.agency,
      summary: services.summary,
      searchWords: services.searchWords,
      mode: services.mode,
    })
    .from(services);

  return rows.map((row) => ({
    ...row,
    // Entries are checked by validateServiceEntry() before seeding.
    mode: row.mode as ServiceMode,
  }));
}
