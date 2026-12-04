// Scheduled and rollout-triggered worker; persistence stays on GitHub main.
import { runArchiveScheduledCycle } from '../server/immogr/archive-collector.ts';

const result = await runArchiveScheduledCycle();
console.log('[ImmoGRScheduledCollector]', JSON.stringify(result));
if (result.status === 'blocked' || result.status === 'rate_limited' || result.status === 'skipped' || result.status === 'error') {
  throw new Error('ImmoGR source collection did not run: ' + JSON.stringify(result));
}
