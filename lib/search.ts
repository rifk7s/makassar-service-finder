export type SearchableService = {
  name: string;
  slug: string;
};

export function searchServices<T extends SearchableService>(
  services: T[],
  query: string,
): T[] {
  const needle = query.toLowerCase();

  return services.filter(
    (service) =>
      service.name.toLowerCase().includes(needle) ||
      service.slug.toLowerCase().includes(needle),
  );
}
