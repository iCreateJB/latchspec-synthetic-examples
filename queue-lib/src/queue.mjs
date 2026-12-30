// Input is in arrival order.
export function nextJob(jobs, now) {
  return [...jobs].sort((a, b) => b.priority - a.priority)
    .find(job => job.readyAt <= now) ?? null;
}
