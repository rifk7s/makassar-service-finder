import { asc, eq } from 'drizzle-orm';
import { cacheLife } from 'next/cache';
import { db } from '@/db';
import { documents, services } from '@/db/schema';

// The documents a citizen must prepare, in the order the team entered them.
// The data rarely changes, so it is cached.
export async function getServiceDocuments(slug: string): Promise<string[]> {
  'use cache';
  cacheLife('hours');

  const rows = await db
    .select({ text: documents.text })
    .from(documents)
    .innerJoin(services, eq(documents.serviceId, services.id))
    .where(eq(services.slug, slug))
    .orderBy(asc(documents.position));

  return rows.map((row) => row.text);
}
