// Quantities are nonnegative integers. A retry keeps its workspace and event ID.
export function billableUnits(events) {
  const seen = new Set();
  let total = 0;
  for (const event of events) {
    if (seen.has(event.id)) continue;
    seen.add(event.id);
    total += event.units;
  }
  return total;
}
