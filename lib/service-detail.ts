import type { ServiceMode } from '@/lib/validate-service';

export type ServiceChannel = {
  name: string;
  description: string;
  url: string;
};

export type ServiceDetail = {
  slug: string;
  name: string;
  agency: string;
  summary: string;
  mode: ServiceMode;
  needsAccount: boolean;
  accountNote: string;
  channels: ServiceChannel[];
};

// One row per channel of the service. The channel fields are null when the
// service has no channels, because the channels table is left-joined.
export type ServiceWithChannelRow = {
  slug: string;
  name: string;
  agency: string;
  summary: string;
  mode: string;
  needsAccount: boolean;
  accountNote: string;
  channelName: string | null;
  channelDescription: string | null;
  channelUrl: string | null;
};

// Turns the joined rows of one service into the data the service page shows.
// No rows means no service has the requested slug.
export function toServiceDetail(rows: ServiceWithChannelRow[]): ServiceDetail | null {
  const [firstRow] = rows;
  if (!firstRow) {
    return null;
  }

  const serviceChannels: ServiceChannel[] = [];
  for (const row of rows) {
    if (row.channelName && row.channelDescription && row.channelUrl) {
      serviceChannels.push({
        name: row.channelName,
        description: row.channelDescription,
        url: row.channelUrl,
      });
    }
  }

  return {
    slug: firstRow.slug,
    name: firstRow.name,
    agency: firstRow.agency,
    summary: firstRow.summary,
    // Entries are checked by validateServiceEntry() before seeding.
    mode: firstRow.mode as ServiceMode,
    needsAccount: firstRow.needsAccount,
    accountNote: firstRow.accountNote,
    channels: serviceChannels,
  };
}
