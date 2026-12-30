// Quantities are nonnegative integers. A retry keeps its workspace and event ID.
export function billableUnits(events) {
  const seen = new Map(); // workspace -> Set of event IDs
  let total = 0;
  for (const event of events) {
    let ids = seen.get(event.workspace);
    if (!ids) seen.set(event.workspace, (ids = new Set()));
    if (ids.has(event.id)) continue;
    ids.add(event.id);
    total += event.units;
  }
  return total;
}
