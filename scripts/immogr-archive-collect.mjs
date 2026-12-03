// Scheduled and rollout-triggered worker; persistence stays on GitHub main.
import { runArchiveCollectionCycle } from '../server/immogr/archive-collector.ts';

const result = await runArchiveCollectionCycle();
console.log('[ImmoGRScheduledCollector]', JSON.stringify(result));
if (result.status === 'blocked' || result.status === 'error') {
  throw new Error('ImmoGR source collection did not run: ' + JSON.stringify(result));
}
