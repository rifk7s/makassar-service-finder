import { eq } from 'drizzle-orm';
import { cacheLife } from 'next/cache';
import { db } from '@/db';
import { services } from '@/db/schema';

export type ServiceSource = {
  sourceUrl: string;
  // YYYY-MM-DD
  lastCheckedAt: string;
};

// The official source of a service's information and when the team last checked it.
// Returns null when no service has this slug. The data rarely changes, so it is cached.
export async function getServiceSource(slug: string): Promise<ServiceSource | null> {
  'use cache';
  cacheLife('hours');

  const [row] = await db
    .select({ sourceUrl: services.sourceUrl, lastCheckedAt: services.lastCheckedAt })
    .from(services)
    .where(eq(services.slug, slug));

  return row ?? null;
}
