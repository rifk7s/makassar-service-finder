// Returns a new list sorted A to Z by service name, the way an Indonesian
// reader expects (case and accents do not change the order).
export function sortServicesByName<Service extends { name: string }>(
  services: readonly Service[],
): Service[] {
  return [...services].sort((first, second) =>
    first.name.localeCompare(second.name, 'id', { sensitivity: 'base' }),
  );
}
