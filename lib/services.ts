import { asc, eq } from 'drizzle-orm';
import { cacheLife } from 'next/cache';
import { db } from '@/db';
import { channels, offices, services } from '@/db/schema';
import type { SearchableService } from '@/lib/search';
import { toServiceDetail, type ServiceDetail } from '@/lib/service-detail';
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

// Returns null when no service has this slug. The data rarely changes, so it is cached.
export async function getServiceBySlug(slug: string): Promise<ServiceDetail | null> {
  'use cache';
  cacheLife('hours');

  const [rows, officeRows] = await Promise.all([
    db
      .select({
        slug: services.slug,
        name: services.name,
        agency: services.agency,
        summary: services.summary,
        mode: services.mode,
        modeNote: services.modeNote,
        needsAccount: services.needsAccount,
        accountNote: services.accountNote,
        channelName: channels.name,
        channelDescription: channels.description,
        channelUrl: channels.url,
      })
      .from(services)
      .leftJoin(channels, eq(channels.serviceId, services.id))
      .where(eq(services.slug, slug))
      .orderBy(asc(channels.id)),
    // A separate query, so offices do not multiply the channel rows above.
    db
      .select({
        name: offices.name,
        address: offices.address,
        hours: offices.hours,
      })
      .from(offices)
      .innerJoin(services, eq(offices.serviceId, services.id))
      .where(eq(services.slug, slug))
      .orderBy(asc(offices.id)),
  ]);

  return toServiceDetail(rows, officeRows);
}
