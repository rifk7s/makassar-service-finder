import { boolean, date, integer, pgTable, serial, text } from 'drizzle-orm/pg-core';

export const services = pgTable('services', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  agency: text('agency').notNull(),
  summary: text('summary').notNull(),
  searchWords: text('search_words').array().notNull(),
  // 'online' | 'in_person' | 'both'
  mode: text('mode').notNull(),
  modeNote: text('mode_note'),
  needsAccount: boolean('needs_account').notNull(),
  accountNote: text('account_note').notNull(),
  sourceUrl: text('source_url').notNull(),
  lastCheckedAt: date('last_checked_at').notNull(),
});

export const channels = pgTable('channels', {
  id: serial('id').primaryKey(),
  serviceId: integer('service_id')
    .notNull()
    .references(() => services.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  description: text('description').notNull(),
  url: text('url').notNull(),
});

export const documents = pgTable('documents', {
  id: serial('id').primaryKey(),
  serviceId: integer('service_id')
    .notNull()
    .references(() => services.id, { onDelete: 'cascade' }),
  text: text('text').notNull(),
  position: integer('position').notNull(),
});

export const offices = pgTable('offices', {
  id: serial('id').primaryKey(),
  serviceId: integer('service_id')
    .notNull()
    .references(() => services.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  address: text('address').notNull(),
  hours: text('hours').notNull(),
});
