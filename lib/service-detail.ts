import type { ServiceMode } from '@/lib/validate-service';

export type ServiceChannel = {
  name: string;
  description: string;
  url: string;
};

// An office a citizen visits in person, with that office's own opening hours.
export type ServiceOffice = {
  name: string;
  address: string;
  hours: string;
};

export type ServiceDetail = {
  slug: string;
  name: string;
  agency: string;
  summary: string;
  mode: ServiceMode;
  // Extra note about the mode, for example why the citizen must come in person.
  modeNote: string | null;
  needsAccount: boolean;
  accountNote: string;
  channels: ServiceChannel[];
  // Empty for online-only services.
  offices: ServiceOffice[];
};

// One row per channel of the service. The channel fields are null when the
// service has no channels, because the channels table is left-joined.
export type ServiceWithChannelRow = {
  slug: string;
  name: string;
  agency: string;
  summary: string;
  mode: string;
  modeNote: string | null;
  needsAccount: boolean;
  accountNote: string;
  channelName: string | null;
  channelDescription: string | null;
  channelUrl: string | null;
};

// Turns the joined rows of one service, and its office rows, into the data the
// service page shows. No rows means no service has the requested slug.
export function toServiceDetail(
  rows: ServiceWithChannelRow[],
  officeRows: ServiceOffice[],
): ServiceDetail | null {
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
    modeNote: firstRow.modeNote,
    needsAccount: firstRow.needsAccount,
    accountNote: firstRow.accountNote,
    channels: serviceChannels,
    offices: officeRows.map((office) => ({
      name: office.name,
      address: office.address,
      hours: office.hours,
    })),
  };
}

// A Google Maps search link for the office, in the same format the Dukcapil
// contact page uses (google.com/maps/search/?api=1&query=...).
export function googleMapsSearchUrl(office: Pick<ServiceOffice, 'name' | 'address'>): string {
  const query = `${office.name}, ${office.address}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
