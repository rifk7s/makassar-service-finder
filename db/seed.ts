import 'dotenv/config';
import { db } from './index';
import { channels, documents, offices, services } from './schema';
import { seedServices } from './seed-data';
import { validateServiceEntry } from '../lib/validate-service';

async function seed() {
  // Stop before touching the database if any entry is incomplete (PRD R3).
  for (const entry of seedServices) {
    const missing = validateServiceEntry(entry);
    if (missing.length > 0) {
      throw new Error(`Entry "${entry.slug}" is missing: ${missing.join(', ')}`);
    }
  }

  // Channels, documents and offices are removed by the cascade.
  await db.delete(services);

  for (const entry of seedServices) {
    const { channels: entryChannels, documents: entryDocuments, offices: entryOffices, ...service } = entry;

    const [inserted] = await db
      .insert(services)
      .values(service)
      .returning({ id: services.id });

    if (entryChannels.length > 0) {
      await db
        .insert(channels)
        .values(entryChannels.map((channel) => ({ ...channel, serviceId: inserted.id })));
    }

    if (entryDocuments.length > 0) {
      await db.insert(documents).values(
        entryDocuments.map((text, index) => ({
          serviceId: inserted.id,
          text,
          position: index + 1,
        })),
      );
    }

    if (entryOffices.length > 0) {
      await db
        .insert(offices)
        .values(entryOffices.map((office) => ({ ...office, serviceId: inserted.id })));
    }

    console.log(`Seeded ${entry.slug}`);
  }
}

seed()
  .then(() => console.log('Seed finished.'))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
